import io
from tempfile import TemporaryDirectory

from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import override_settings
from PIL import Image
from datetime import timedelta
from django.contrib.auth import get_user_model
from django.utils import timezone
from rest_framework.test import APITestCase
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken
from .models import Profil, Berita, PesanMasuk, Pengurus, Layanan, Agenda, TautanTerkait

class BackendApiTests(APITestCase):
    def setUp(self):
        self.staff = get_user_model().objects.create_user(
            username="admin-test", password="StrongPass123!", is_staff=True
        )
        self.nonstaff = get_user_model().objects.create_user(
            username="user-test", password="StrongPass123!", is_staff=False
        )
        Profil.objects.create(nama="Masjid Raya Al Falah Sragen")
        Pengurus.objects.create(nama="Pengurus Uji", jabatan="Takmir")
        Layanan.objects.create(nama="Program Uji")
        TautanTerkait.objects.create(nama="Muhammadiyah", url="https://muhammadiyah.or.id")
        self.published = Berita.objects.create(
            judul="Berita Terbit Uji", isi="Isi berita yang cukup panjang untuk validasi.",
            status="terbit", tanggal_terbit=timezone.now()-timedelta(hours=1)
        )
        self.draft = Berita.objects.create(judul="Berita Draf Uji", isi="Isi berita draf yang cukup panjang.", status="draf")
        self.future = Berita.objects.create(
            judul="Berita Masa Depan", isi="Isi berita masa depan yang cukup panjang.",
            status="terbit", tanggal_terbit=timezone.now()+timedelta(days=2)
        )

    def auth(self, user):
        token = str(RefreshToken.for_user(user).access_token)
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {token}")

    def test_public_endpoints_200(self):
        for url in ["/api/profil/", "/api/pengurus/", "/api/layanan/", "/api/berita/", "/api/agenda/", "/api/tautan/"]:
            self.assertEqual(self.client.get(url).status_code, status.HTTP_200_OK, url)

    def test_draft_and_future_hidden(self):
        response = self.client.get("/api/berita/")
        slugs = [row["slug"] for row in response.data["results"]]
        self.assertIn(self.published.slug, slugs)
        self.assertNotIn(self.draft.slug, slugs)
        self.assertNotIn(self.future.slug, slugs)
        self.assertEqual(self.client.get(f"/api/berita/{self.draft.slug}/").status_code, 404)
        self.assertEqual(self.client.get(f"/api/berita/{self.future.slug}/").status_code, 404)

    def test_valid_contact_created(self):
        response = self.client.post("/api/pesan/", {
            "nama": "Budi Uji", "email": "budi@example.com",
            "subjek": "Pertanyaan layanan", "pesan": "Mohon informasi jadwal kegiatan masjid."
        })
        self.assertEqual(response.status_code, 201)
        self.assertEqual(PesanMasuk.objects.count(), 1)

    def test_invalid_contact_400(self):
        response = self.client.post("/api/pesan/", {
            "nama": "A", "email": "bukan-email", "subjek": "Hi", "pesan": "Pendek"
        })
        self.assertEqual(response.status_code, 400)

    def test_manage_without_token_401(self):
        self.assertEqual(self.client.get("/api/kelola/berita/").status_code, 401)

    def test_staff_can_create_news(self):
        self.auth(self.staff)
        response = self.client.post("/api/kelola/berita/", {
            "judul": "Berita Admin", "isi": "Konten berita admin lebih dari dua puluh karakter.",
            "status": "draf", "tanggal_terbit": timezone.now().isoformat()
        }, format="multipart")
        self.assertEqual(response.status_code, 201)

    def test_nonstaff_forbidden(self):
        self.auth(self.nonstaff)
        self.assertEqual(self.client.get("/api/kelola/berita/").status_code, 403)

    def test_news_cover_and_lifecycle(self):
        self.auth(self.staff)
        with TemporaryDirectory() as folder, override_settings(MEDIA_ROOT=folder):
            buffer = io.BytesIO()
            Image.new("RGB", (8, 8), "green").save(buffer, format="PNG")
            data = buffer.getvalue()

            def cover(name, content=data):
                return SimpleUploadedFile(name, content, content_type="image/png")

            base = "/api/kelola/berita/"
            response = self.client.post(base, {
                "judul": "Kegiatan uji", "status": "terbit",
                "isi": "Isi berita untuk pengujian gambar.",
                "gambar_sampul": cover("awal.png"),
            }, format="multipart")
            self.assertEqual(response.status_code, 201)
            item = response.data
            detail = f"{base}{item['id']}/"
            public = f"/api/berita/{item['slug']}/"
            self.assertEqual(self.client.get(public).data["gambar_sampul"], item["gambar_sampul"])
            self.assertTrue(item["gambar_sampul"].startswith("http://testserver/media/"))
            result = self.client.patch(detail, {"judul": "Judul revisi"}, format="multipart")
            self.assertEqual(result.status_code, 200)
            self.assertEqual(result.data["gambar_sampul"], item["gambar_sampul"])
            too_large = cover("besar.png", data + bytes(4 * 1024 * 1024))
            invalid = self.client.patch(detail, {"gambar_sampul": too_large}, format="multipart")
            self.assertEqual(invalid.status_code, 400)
            self.assertIn("4 MiB", str(invalid.data["gambar_sampul"]))
            result = self.client.patch(detail, {"gambar_sampul": cover("baru.png")}, format="multipart")
            self.assertEqual(result.status_code, 200)
            self.assertNotEqual(result.data["gambar_sampul"], item["gambar_sampul"])
            self.assertEqual(self.client.delete(detail).status_code, 204)
            self.assertEqual(self.client.get(public).status_code, 404)

    def test_contact_reaches_staff_inbox(self):
        payload = {
            "nama": "Uji Kontak", "email": "uji@example.org",
            "subjek": "Jadwal", "pesan": "Apakah ada agenda untuk pekan depan?",
        }
        self.assertEqual(self.client.post("/api/pesan/", payload, format="json").status_code, 201)
        inbox = "/api/kelola/pesan/"
        self.assertEqual(self.client.get(inbox).status_code, 401)
        self.auth(self.staff)
        row = self.client.get(inbox).data[0]
        self.assertEqual(row["pesan"], payload["pesan"])
        self.assertFalse(row["sudah_dibaca"])
        detail = f"{inbox}{row['id']}/"
        self.assertEqual(self.client.patch(detail, {"pesan": "ubah"}, format="json").status_code, 400)
        self.assertEqual(self.client.patch(detail, {"sudah_dibaca": True}, format="json").status_code, 200)
        self.assertTrue(self.client.get(detail).data["sudah_dibaca"])
