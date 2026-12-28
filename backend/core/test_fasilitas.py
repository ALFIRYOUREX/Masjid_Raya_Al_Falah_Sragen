
from django.test import TestCase
from rest_framework.test import APIClient
from .models import Fasilitas


class FasilitasAPITest(TestCase):
    def setUp(self):
        self.client = APIClient()

        Fasilitas.objects.create(
            nama="Ruang Salat Utama",
            slug="fasilitas-salat",
            kategori="Ruang Salat",
            urutan=1,
            aktif=True,
        )

        Fasilitas.objects.create(
            nama="Area Parkir",
            slug="fasilitas-parkir",
            kategori="Area Parkir",
            urutan=2,
            aktif=True,
        )

        Fasilitas.objects.create(
            nama="Fasilitas Nonaktif",
            slug="fasilitas-nonaktif",
            aktif=False,
        )

    def test_list_fasilitas(self):
        response = self.client.get("/api/fasilitas/")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.data), 2)

    def test_urutan_fasilitas(self):
        response = self.client.get("/api/fasilitas/")

        self.assertEqual(
            response.data[0]["slug"],
            "fasilitas-salat",
        )
        self.assertEqual(
            response.data[1]["slug"],
            "fasilitas-parkir",
        )

    def test_detail_fasilitas(self):
        response = self.client.get(
            "/api/fasilitas/fasilitas-salat/"
        )

        self.assertEqual(response.status_code, 200)

    def test_fasilitas_nonaktif(self):
        response = self.client.get(
            "/api/fasilitas/fasilitas-nonaktif/"
        )

        self.assertEqual(response.status_code, 404)

    def test_pengunjung_tidak_bisa_menambah(self):
        response = self.client.post(
            "/api/fasilitas/",
            {"nama": "Fasilitas Baru"},
            format="json",
        )

        self.assertEqual(response.status_code, 405)

    def test_pengunjung_tidak_bisa_menghapus(self):
        response = self.client.delete(
            "/api/fasilitas/fasilitas-salat/"
        )

        self.assertEqual(response.status_code, 405)

        self.assertTrue(
            Fasilitas.objects.filter(
                slug="fasilitas-salat"
            ).exists()
        )
