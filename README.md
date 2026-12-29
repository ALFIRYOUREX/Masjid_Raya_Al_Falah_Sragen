# Website Masjid Raya Al Falah Sragen

**Tugas 2 — Pemrograman Web berbasis Framework (TIF1336)**  
Program Studi Informatika · Universitas Muhammadiyah Surakarta  
Tenggat pengumpulan: 29 Desember 2026 (pekan ke-14)

![React](https://img.shields.io/badge/Frontend-React%20%2B%20Vite-149ECA)
![Django](https://img.shields.io/badge/Backend-Django%20%2B%20DRF-092E20)
![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL%2017-4169E1)
![Docker](https://img.shields.io/badge/Container-Docker%20Compose-2496ED)
![AWS](https://img.shields.io/badge/Deployment-AWS%20EC2-FF9900)

## 1. Identitas kelompok

| Nama mahasiswa | NIM | Peran |
| --- | --- | --- |
| **Alam Firmansyah** | **L200240212** | Frontend dan integrasi/deployment yang terdokumentasi dalam proyek |
| **Naufal Fajar Setiyadi** | **L200240214** | Backend dan deploymen aws yang terdokumentasi dalam proyek |

## 2. Objek PRM/AUM dan deskripsi proyek

| Atribut | Keterangan |
| --- | --- |
| Nama objek | Masjid Raya Al Falah Sragen |
| Jenis | AUM lainnya (kategori masjid; status kelembagaan perlu dikonfirmasi kepada pengurus) |
| Wilayah | Kabupaten Sragen, Jawa Tengah |
| Organisasi induk | Belum terkonfirmasi (nama masjid bukan keterangan organisasi induk; perlu identifikasi PCM/PDM atau pihak pembina yang tepat). |
| Tujuan | Menyediakan informasi masjid bagi jamaah dan masyarakat serta memudahkan pengurus mengelola konten tanpa mengubah kode. |

Website ini dikembangkan untuk Tugas 2 dengan arsitektur frontend dan backend terpisah. Frontend React mengambil data dari REST API Django. Pengurus dapat mengelola konten melalui Django Admin serta menggunakan dashboard pengurus untuk berita dan pesan masuk.

Website ini merupakan proyek tugas kuliah, bukan klaim sebagai website resmi organisasi. Penggunaan sebagai website resmi memerlukan persetujuan tertulis pengurus.

## 3. Tautan aplikasi dan repository

| Layanan | URL |
| --- | --- |
| Frontend production | https://masjidrayaalfalah.my.id/ |
| API production | https://masjidrayaalfalah.my.id/api/ |
| Swagger UI | https://masjidrayaalfalah.my.id/api/docs/ |
| OpenAPI schema | https://masjidrayaalfalah.my.id/api/schema/ |
| Django Admin | https://masjidrayaalfalah.my.id/admin/ |
| Login pengurus | https://masjidrayaalfalah.my.id/masuk |
| Dashboard pengurus | https://masjidrayaalfalah.my.id/kelola |
| Galeri | https://masjidrayaalfalah.my.id/galeri |
| Kelola Galeri | https://masjidrayaalfalah.my.id/admin/core/galeri/ |
| Repository | https://github.com/ALFIRYOUREX/Masjid_Raya_Al_Falah_Sragen |
| Branch deployment | `deploy/aws-production` |
| Slide presentasi (Canva) | [Lihat presentasi Tugas 2 — 11 slide](https://www.canva.com/design/DAHfET2msjE/L4AByGYw7sZ5Fx-TPN04fw/view) |

Frontend, API Galeri dan akses Django Admin telah diperiksa pada deployment 29 Desember 2026. Lakukan pemeriksaan ulang Swagger, dashboard pengurus dan alur kontak saat menyiapkan demo penilaian. URL di atas adalah alamat layanan yang digunakan proyek, bukan jaminan uptime.

**Akun demo staf:** username dan password dikirim terpisah kepada dosen melalui kanal pengumpulan yang sesuai. Kredensial tidak dicantumkan dalam README, source code, riwayat Git, maupun video. Gunakan akun staf khusus penilaian, bukan akun superuser production.

## 4. Sumber data, izin dan atribusi

### Proses pengumpulan data dan koordinasi

Tim telah melakukan kunjungan langsung ke Masjid Raya Al Falah Sragen untuk menyampaikan maksud pengembangan website sebagai tugas kuliah dan meminta izin. Menurut keterangan tim, pihak yang ditemui di lokasi memberikan izin untuk kegiatan tersebut. Namun, identitas, jabatan dan kewenangan pihak pemberi izin belum terkonfirmasi sebagai pengurus yang berwenang mewakili masjid.

Tim juga menyusun formulir pendataan untuk memperoleh informasi terbaru dari pihak masjid. Formulir dan permintaan informasi telah ditindaklanjuti beberapa kali, tetapi sampai penyusunan dokumentasi ini belum memperoleh tanggapan. Untuk melanjutkan pekerjaan, tim menggunakan informasi terbaru yang dapat ditemukan dari publikasi dan sumber terbuka, dengan mencatat sumbernya. Data yang tidak dapat dipastikan tidak boleh diisi dengan informasi rekaan.

Izin kunjungan atau pengembangan proyek tidak disamakan dengan izin tertulis penggunaan data nonpublik, seluruh foto, penggunaan nama/domain organisasi, atau persetujuan adopsi website resmi. Nama dan jabatan pemberi izin, tanggal, ruang lingkup serta bukti izin tertulis masih perlu dikonfirmasi. Lembar izin bertanda tangan, apabila tersedia, dikumpulkan melalui Google Classroom secara terpisah dan tidak diunggah ke GitHub.

### Tabel sumber data

Tanggal akses pada tabel berikut mengikuti catatan README sebelumnya di [repository proyek](https://github.com/ALFIRYOUREX/Masjid_Raya_Al_Falah_Sragen/blob/main/README.md) (25–26 Desember 2026). Ini adalah register sumber awal, bukan bukti bahwa seluruh record production menggunakan sumber yang sama atau bahwa seluruh tautan telah diperiksa ulang. Cocokkan setiap record yang dimasukkan melalui admin dengan sumber dan tanggal pengambilan aktualnya. Informasi yang belum terdokumentasi ditandai secara terbuka.

| Data | Sumber / tautan rujukan awal | Tanggal akses tercatat |
| --- | --- | --- |
| Identitas masjid, buka 24 jam, fasilitas tempat tidur, teh jahe dan Wi-Fi | [Instagram Masjid Raya Al Falah](https://www.instagram.com/masjidrayaalfalah_/) | 25 Desember 2026 |
| Kontak email | Alamat email yang disampaikan tim proyek; status kontak resmi perlu dikonfirmasi | 26 Desember 2026 |
| Sejarah, visi, misi, organisasi induk, statistik dan pengurus | Sumber per record belum terdokumentasi; memerlukan konfirmasi | Belum tersedia |
| Fasad dan bangunan | [Kompasiana](https://www.kompasiana.com/miftahalkhadadi1555/646d969b37cb2a75e17b97f2/masjid-raya-alfalah-memberdayakan-umat-dengan-melakukan-pengelolaan-umkm) | 25 Desember 2026 |
| Ruang salat dan fasilitas musafir | [Binti Sholikah / Republika](https://rejogja.republika.co.id/berita/rtf4rs291/terinspirasi-dari-jepang-400-jamaah-pemudik-transit-di-fasilitas-masjid-raya-alfalah) | 25 Desember 2026 |
| Bilik menginap pemudik | [Mohammad Ayudha / ANTARA melalui detikTravel](https://travel.detik.com/fototravel/d-6681830/asyik-masjid-di-sragen-sediakan-tempat-menginap-gratis-bagi-pemudik) | 25 Desember 2026 |
| Jamaah | [Solopos/Espos](https://solopos.espos.id/salat-tarawih-lebih-awal-ini-deretan-program-ramadan-di-masjid-al-falah-sragen-1880118) | 25 Desember 2026 |
| Menara dan area parkir | [Vivin Andriani, UIN Walisongo](https://eprints.walisongo.ac.id/id/eprint/21334/1/Skripsi_1801036041_Vivin_Andriani_compressed.pdf#page=84) | 25 Desember 2026 |
| Program dan poster kegiatan rutin | [Al Falah Event](https://www.instagram.com/alfalah.event/p/Daw5lMQxkTq/) | 25 Desember 2026 |
| Kajian malam | [Al Falah Event](https://www.instagram.com/alfalah.event/p/DeGjbq0Rc_g/) | 25 Desember 2026 |
| Kelas baca Al-Qur’an | [Al Falah Event](https://www.instagram.com/alfalah.event/p/DeYPBW-J_fL/) | 25 Desember 2026 |
| Bakti sosial | [AA Dental Care](https://www.instagram.com/aadentalcare.id/p/DgrffM6gVB0/) | 25 Desember 2026 |
| Pasukan Baik Ramadhan Fest | [Ramadhan Fest](https://www.instagram.com/ramadhanfest.id/p/Dg40tEik2gm/) | 25 Desember 2026 |
| Bazaar Durian | [Al Falah Event](https://www.instagram.com/alfalah.event/p/Dg_VDUHSNwK/) | 25 Desember 2026 |
| Al Fajr Run | [PDPM Sragen](https://www.instagram.com/pdpmsragen/p/DhHxJp0R4l6/) | 25 Desember 2026 |
| Papan nama masjid | [Instagram Masjid Raya Al Falah](https://www.instagram.com/masjidrayaalfalah_/reel/DgfabxtzKiP/) | 25 Desember 2026 |
| Berita dan agenda production | Sumber dan tanggal masing-masing record perlu dicocokkan dengan publikasi asli | Belum terkonfirmasi |
| Galeri dokumentasi | Belum diisi pada saat rilis 29 Desember 2026 | — |
| Tautan terkait | [PP Muhammadiyah](https://muhammadiyah.or.id/); URL resmi induk perlu dikonfirmasi. Belum diisi pada saat rilis. | Belum diverifikasi |
| Logo Muhammadiyah | [Wikimedia Commons — Muhammadiyah.svg](https://commons.wikimedia.org/wiki/File:Muhammadiyah.svg), rujukan dosen; cocokkan dengan aset aktual | Belum diverifikasi |

Tanggal akses bukan tanggal kegiatan. Kredit foto harus mengikuti pemilik hak atau fotografer asli. Keberadaan foto di internet tidak otomatis memberikan izin publikasi ulang. Jangan menerbitkan data pribadi atau foto yang mensyaratkan izin khusus sebelum izin diperoleh.

**Atribusi logo sesuai ketentuan tugas:** Logo Muhammadiyah: K. H. Siradj Dahlan, vektor oleh Hibensis, via Wikimedia Commons, lisensi CC BY-SA 4.0. Logo digunakan tanpa modifikasi; pastikan aset aktual dan atribusi footer sesuai. Foto pihak ketiga harus diberi kredit dan digunakan sesuai izin/hak penggunaannya. Jangan tampilkan identitas penerima manfaat, foto anak yang dapat dikenali tanpa izin tertulis, NIK, nomor pribadi, atau data pasien.

**Keterangan footer yang wajib dipertahankan:** “Website ini dibuat untuk tugas kuliah Pemrograman Web berbasis Framework, bukan website resmi Masjid Raya Al Falah Sragen.” Perubahan status menjadi website resmi hanya dilakukan dengan persetujuan tertulis. Periksa keterangan dan atribusi pada footer production sebelum pengumpulan.

## 5. Implementasi A — Backend Django dan REST API

### Model dan fungsi

| Model | Fungsi |
| --- | --- |
| Profil | Identitas, sejarah, visi-misi, statistik, gambar dan informasi kontak. |
| Pengurus | Nama, jabatan, periode, foto dan urutan tampil. |
| Layanan | Program/layanan, slug unik, deskripsi, gambar dan urutan. |
| Berita | Judul, slug, isi, sampul, tanggal terbit dan status draf/terbit. |
| Agenda | Waktu, tempat dan keterangan kegiatan. |
| PesanMasuk | Pesan kontak, waktu kirim dan status sudah dibaca. |
| TautanTerkait | Nama, URL dan urutan tautan. |
| Fasilitas | Fitur tambahan untuk informasi fasilitas, gambar dan status publikasi. |
| Galeri | Fitur tambahan untuk dokumentasi foto, kategori, tanggal, sumber dan status publikasi. |

### Endpoint API

Endpoint publik menggunakan JSON, tidak memerlukan login (kecuali pengelolaan konten). URL di bawah relatif terhadap domain production.

| Method dan URL | Fungsi |
| --- | --- |
| `GET /api/profil/` | Profil tunggal; 404 jika belum diisi. |
| `GET /api/pengurus/` | Daftar pengurus sesuai urutan. |
| `GET /api/layanan/` | Daftar layanan. |
| `GET /api/layanan/<slug>/` | Detail layanan. |
| `GET /api/berita/?page=1&search=...` | Berita terbit dengan pagination dan pencarian. |
| `GET /api/berita/<slug>/` | Detail berita; draf dan berita masa depan tidak dipublikasikan. |
| `GET /api/agenda/?waktu=akan-datang` | Agenda mendatang. |
| `GET /api/agenda/?waktu=selesai` | Agenda yang sudah berlangsung. |
| `GET /api/tautan/` | Tautan terkait. |
| `POST /api/pesan/` | Kirim pesan; validasi field dan throttling 5/jam. |
| `GET /api/fasilitas/` dan `GET /api/fasilitas/<slug>/` | Daftar dan detail fasilitas aktif. |
| `GET /api/galeri/` dan `GET /api/galeri/<slug>/` | Daftar dan detail foto aktif. |
| `POST /api/auth/token/` | Login JWT. |
| `POST /api/auth/token/refresh/` | Endpoint refresh JWT yang perlu dikonfirmasi saat uji Swagger. |
| `GET, POST /api/kelola/berita/` | Daftar dan tambah berita, khusus staf. |
| `GET, PUT, PATCH, DELETE /api/kelola/berita/<id>/` | Detail dan CRUD berita khusus staf. |
| `GET /api/kelola/pesan/` | Daftar pesan, khusus staf. |
| `PATCH /api/kelola/pesan/<id>/` | Hanya mengubah field `sudah_dibaca`. |
| `GET /api/schema/`, `GET /api/docs/` | Dokumentasi OpenAPI dan Swagger UI. |

Implementasi DRF mencakup serializer model, ViewSet dan DefaultRouter, pencarian berita pada judul dan isi, filter waktu agenda, QuerySet `Berita.objects.terbit()`, slug otomatis berita/layanan, permission khusus `IsStaffUser`, serta pembatasan pengiriman kontak. Gambar dikirim melalui URL media. Endpoint Galeri publik bersifat read-only (`POST` ditolak 405).

### Pengelolaan Galeri

Buka `/admin/core/galeri/add/`, isi judul, slug, deskripsi, foto (maksimal 4 MiB), kategori Bangunan/Fasilitas/Kegiatan/Pengurus, tanggal bila diketahui, sumber dan urutan. Centang `aktif` hanya jika siap dipublikasikan. Dokumentasi nonaktif tidak muncul di API publik. URL file media yang sudah diketahui bukan akses privat; jangan unggah media rahasia. Versi saat ini mendukung foto, bukan unggahan video.

## 6. Implementasi B — Frontend dan autentikasi

| Halaman | Fungsi |
| --- | --- |
| `/` | Beranda dan ringkasan informasi masjid. |
| `/profil` | Profil, sejarah, visi-misi dan pengurus. |
| `/layanan`, `/layanan/:slug` | Daftar dan detail layanan. |
| `/berita`, `/berita/:slug` | Daftar berita, pencarian, pagination dan detail. |
| `/agenda` | Agenda mendatang dan yang sudah terlaksana. |
| `/kontak` | Formulir kontak terintegrasi API dengan validasi field. |
| `/fasilitas`, `/galeri` | Fitur tambahan informasi fasilitas dan dokumentasi foto. |
| `/masuk`, `/kelola` | Login dan dashboard berita/pesan untuk staf. |
| URL atau slug tidak ditemukan | Halaman 404 aplikasi. |

Frontend menggunakan React Router, layout bersama, dan integrasi REST API melalui `frontend/src/services/`. Fitur loading, error, pencarian, validasi formulir, halaman 404 dan responsivitas perlu diperagakan pada video demo. Galeri memiliki filter kategori dan pratinjau foto (lightbox).

### Penyimpanan token dan risiko keamanan (B2)

- Django menggunakan Simple JWT. Frontend mengirim token melalui header `Authorization: Bearer <access_token>`.
- Berdasarkan implementasi `frontend/src/services/api.ts`, sesi login disimpan dalam `sessionStorage` dengan key `alfalah_auth_session_v2`. Sesi berisi access token, identitas tampilan, origin API, mode dan waktu login. Frontend memeriksa kesesuaian origin dan mode sesi saat membacanya.
- `sessionStorage` bertahan saat refresh tab, tetapi biasanya hilang ketika sesi tab ditutup. Logout menghapus sesi. Penyimpanan ini **tidak melindungi token dari XSS**; skrip berbahaya pada origin yang sama dapat membacanya. HTTPS, penghindaran injeksi HTML/script, pembatasan dependensi dan logout pada perangkat bersama tetap diperlukan.
- Konfigurasi Simple JWT yang diperiksa menetapkan access token 30 menit dan refresh token 1 hari. Login frontend yang diperiksa hanya menyimpan access token; refresh otomatis tidak terkonfirmasi. Ketika access token kedaluwarsa, API terlindungi menolak request dengan HTTP 401. Pengguna perlu logout/masuk kembali untuk mendapatkan token baru. Perilaku UI ketika token kedaluwarsa perlu diuji.
- Autentikasi frontend berbeda dengan sesi cookie Django Admin. Endpoint pengelolaan berita dan pesan menggunakan permission staf di backend, bukan hanya proteksi halaman frontend.

## 7. Arsitektur, teknologi dan struktur repo

```mermaid
flowchart LR
    B[Browser jamaah / pengurus] -->|HTTPS| H["Nginx host<br/>masjidrayaalfalah.my.id"]
    subgraph AWS["AWS EC2 - Amazon Linux 2023"]
        H -->|127.0.0.1:3000| W["web: Nginx + React/Vite"]
        W -->|/api/ dan /admin/| A["api: Django + DRF + Gunicorn"]
        A --> D[("db: PostgreSQL 17<br/>postgres_data")]
        A --> M[("Media: named volume<br/>backend_media")]
        A --> S[("backend_static")]
        W -->|/media/| M
        W -->|/static/| S
    end
```

Browser mengambil frontend dan REST API dari domain HTTPS yang sama; Nginx meneruskan `/api/` serta `/admin/` ke backend. Database dan backend berada pada jaringan internal Docker. **Media production menggunakan filesystem pada named volume Docker, bukan object storage S3/Cloudinary.** Volume yang sama dipertahankan saat container diganti. Diagram menunjukkan arsitektur aktual, bukan arsitektur cloud yang belum diimplementasikan.

| Komponen | Teknologi / platform | Alasan pemilihan |
| --- | --- | --- |
| Frontend | Vite, React, React Router, TypeScript | SPA dengan build statis dan integrasi API terpisah. |
| Backend | Python 3.12, Django 6.x, DRF, Simple JWT, Gunicorn | REST API, admin bawaan, autentikasi dan permission. |
| Dependensi backend | uv, `pyproject.toml`, `uv.lock` | Instalasi dengan versi dependensi terkunci. |
| CORS & dokumentasi | django-cors-headers, drf-spectacular | Pembatasan origin dan dokumentasi OpenAPI. |
| Database lokal | SQLite | Pengembangan lokal tanpa database server. |
| Database production | PostgreSQL 17 pada Docker di EC2 | Data relasional persisten, dapat dibackup. |
| Container | Docker Compose | Menjalankan database, API dan frontend sebagai tiga service. |
| Hosting | AWS EC2, Amazon Linux 2023 | Kontrol server, konfigurasi proxy, deployment terpusat dan kesempatan bonus AWS. |
| Reverse proxy/TLS | Nginx, Let's Encrypt, Certbot | HTTPS di domain sendiri dan routing same-origin. |
| Media | Named volume Docker pada EC2 | Mempertahankan unggahan saat redeploy; backup dapat disalin ke luar EC2. |

Ketentuan dosen menyebut DRF minimal 3.17 dan Node.js LTS. Cocokkan versi aktual dengan lockfile sebelum penilaian (`uv run python -m pip show djangorestframework` jika pip tersedia, atau `uv run python -c "import rest_framework; print(rest_framework.VERSION)"`; `node --version`).

```text
Masjid_Raya_Al_Falah_Sragen/
├── backend/
│   ├── config/
│   ├── core/                    # models, admin, serializers, views, tests
│   │   └── migrations/
│   ├── manage.py
│   ├── pyproject.toml
│   ├── uv.lock
│   ├── .env.example
│   └── Dockerfile
├── frontend/
│   ├── public/
│   ├── src/                     # halaman, komponen, service API
│   ├── tests/
│   ├── package.json
│   ├── package-lock.json        # pastikan lockfile frontend ter-commit
│   ├── .env.example
│   ├── nginx.conf
│   └── Dockerfile
├── compose.yaml
└── README.md
```

## 8. Cara menjalankan di laptop (uv dan npm)

Prasyarat: Git, Python 3.12 atau lebih baru, uv, Node.js LTS dan npm. Gunakan database lokal terpisah dari production.

```powershell
git clone https://github.com/ALFIRYOUREX/Masjid_Raya_Al_Falah_Sragen.git
cd Masjid_Raya_Al_Falah_Sragen
```

### Terminal 1 — Backend

```powershell
cd backend
uv sync --locked
$env:SECRET_KEY = (uv run python -c "import secrets; print(secrets.token_urlsafe(48))")
$env:DEBUG = "True"
$env:ALLOWED_HOSTS = "localhost,127.0.0.1"
$env:CSRF_TRUSTED_ORIGINS = "http://localhost:8000,http://127.0.0.1:8000"
$env:CORS_ALLOWED_ORIGINS = "http://localhost:3000,http://127.0.0.1:3000"
$env:DATABASE_URL = ""
uv run python manage.py migrate
uv run python manage.py check
uv run python manage.py createsuperuser
uv run python manage.py runserver 127.0.0.1:8000
```

Buat superuser hanya pada database lokal baru. Gunakan `seed_data` apabila command tersebut memang tersedia dan isinya data riil yang sudah diperiksa (`uv run python manage.py seed_data`). Ketersediaan serta kelengkapan seed belum terverifikasi; jangan menjalankan seed pada database production yang sudah berisi data. Jika belum tersedia, isi minimal Profil melalui admin lokal agar endpoint profil merespons 200.

### Terminal 2 — Frontend

Dari root repo, buka terminal lain:

```powershell
cd frontend
npm ci
$env:VITE_API_URL = "http://127.0.0.1:8000"
$env:VITE_AUTH_SCHEME = "Bearer"
npm run dev
```

| Layanan | URL lokal |
| --- | --- |
| Frontend | http://localhost:3000/ |
| API | http://127.0.0.1:8000/api/ |
| Swagger | http://127.0.0.1:8000/api/docs/ |
| Admin | http://127.0.0.1:8000/admin/ |

Biarkan dua server tetap berjalan. Tanpa `VITE_API_URL`, mode pengembangan frontend dapat memakai data lokal/demo; jangan gunakan mode itu sebagai bukti integrasi REST API.

## 9. Implementasi C — Docker Compose

Gunakan checkout bersih branch `main` untuk percobaan lokal. Install Docker dan Docker Compose v2. Siapkan `.env` di root dengan `POSTGRES_PASSWORD` acak dan `backend/.env` berdasarkan `backend/.env.example` dengan `SECRET_KEY` acak. Jangan memakai rahasia production.

Contoh konfigurasi lokal (ganti nilai placeholder dengan nilai acak):

```dotenv
# .env (root)
POSTGRES_PASSWORD=GANTI_DENGAN_PASSWORD_ACAK_HEKSADESIMAL
```

```dotenv
# backend/.env
SECRET_KEY=GANTI_DENGAN_SECRET_KEY_ACAK
DEBUG=False
ALLOWED_HOSTS=localhost,127.0.0.1
CSRF_TRUSTED_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
CORS_ALLOWED_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
DATABASE_URL=
DB_SSL_REQUIRE=False
```

Compose mengisi `DATABASE_URL` backend dari service PostgreSQL. Setelah konfigurasi tersedia, dari root repo jalankan:

```bash
docker compose up --build -d
docker compose ps
docker compose logs --tail=30 api
# Untuk database baru saja:
docker compose exec api python manage.py createsuperuser
# Jika management command seed_data tersedia dan telah diperiksa:
# docker compose exec api python manage.py seed_data
```

Website: `http://localhost:3000/`; API melalui proxy frontend: `http://localhost:3000/api/`; admin: `http://localhost:3000/admin/`; Swagger: `http://localhost:3000/api/docs/`. Port backend 8000 pada konfigurasi aktual tidak dipublikasikan secara langsung. Ini berbeda dari contoh akses port 8000 pada ketentuan tugas.

| Service | Penyimpanan / fungsi |
| --- | --- |
| `db` | PostgreSQL 17, healthcheck, `postgres_data`. |
| `api` | Django, migrate/collectstatic saat startup, Gunicorn, `backend_media` dan `backend_static`. |
| `web` | Build React dengan Nginx, proxy API/admin, SPA fallback dan penyajian file. |

Uji `docker compose down` lalu `docker compose up -d` hanya di lingkungan demo lokal; data harus tetap ada pada named volume. **Jangan memakai `down -v`**, karena dapat menghapus data dan gambar. Uji clone bersih, instalasi satu perintah tanpa persiapan env, ketersediaan `seed_data` serta non-root backend container belum terkonfirmasi sepenuhnya.

## 10. Implementasi D — Deployment, domain dan environment

### Domain dan DNS

| Atribut | Keterangan |
| --- | --- |
| Domain | `masjidrayaalfalah.my.id` |
| Registrar | Rumahweb |
| HTTPS | Let's Encrypt, dikelola Certbot |
| Platform | AWS EC2 (frontend, backend dan database) |
| Lokasi region | Asia Pacific (Jakarta), `ap-southeast-3` |
| Kepemilikan domain dan masa berlaku | [KONFIRMASI PEMILIK, IZIN PENGGUNAAN NAMA ORGANISASI DAN TANGGAL KEDALUWARSA DARI DASHBOARD REGISTRAR] |

Record DNS berdasarkan konfigurasi deployment yang dikerjakan:

| Nama/host | Tipe | Nilai/target | TTL |
| --- | --- | --- | --- |
| `@` | A | `15.232.174.232` (Elastic IP EC2) | [ISI TTL DARI DASHBOARD] |
| `www` | CNAME | `masjidrayaalfalah.my.id.` | [ISI TTL DARI DASHBOARD] |

Konfirmasikan record dan masa berlaku di dashboard Rumahweb sebelum pengumpulan. Domain utama dipakai langsung, bukan subdomain proyek pada domain portofolio. API berada pada path `/api/` di domain yang sama, bukan subdomain API terpisah. Oleh karena itu bonus API subdomain tidak diklaim. Izin tertulis penggunaan nama/domain organisasi harus dikonfirmasi; kepemilikan domain resmi organisasi tidak diklaim.

### Environment variable

Gunakan `backend/.env.example` dan `frontend/.env.example` sebagai referensi; jangan commit `.env` aktual.

| Variabel | Lokasi | Penggunaan |
| --- | --- | --- |
| `SECRET_KEY` | Backend | Kunci Django acak; rahasia. |
| `DEBUG` | Backend | `True` lokal; `False` production. |
| `ALLOWED_HOSTS` | Backend | Host yang diizinkan, dipisah koma. |
| `CSRF_TRUSTED_ORIGINS` | Backend | Origin tepercaya; HTTPS pada production. |
| `CORS_ALLOWED_ORIGINS` | Backend | Origin frontend yang diizinkan; tidak semua origin. |
| `DATABASE_URL` | Backend | Kosong untuk SQLite; PostgreSQL pada Docker/production. |
| `DB_SSL_REQUIRE` | Backend | Opsi TLS koneksi database sesuai lingkungan. |
| `HTTPS_ENABLED` | Backend AWS | Mengaktifkan konfigurasi secure cookie dan proxy SSL header. |
| `POSTGRES_PASSWORD` | Root Compose | Password database; rahasia. |
| `VITE_API_URL` | Frontend | URL backend lokal; kosong saat build same-origin production. |
| `VITE_AUTH_SCHEME` | Frontend | `Bearer` untuk JWT. |

Variabel Vite dimasukkan saat build. Perubahan nilainya membutuhkan build ulang frontend. Jangan masukkan rahasia ke variabel `VITE_*` karena dapat dibaca dari bundle browser. Backend membaca environment proses; Docker memuat `backend/.env` lewat `env_file`.

### Operasional AWS

Konfigurasi AWS menggunakan branch `deploy/aws-production` dengan `DEBUG=False`, HTTPS, origin terbatas dan port frontend host yang hanya bind ke `127.0.0.1:3000`. API dan PostgreSQL tidak diekspos langsung ke internet. Gunakan budget alert pada AWS dan pantau biaya; status budget alert belum dikonfirmasi.

Prosedur pembaruan production: backup database/media, verifikasi checksum dan salinan off-site, simpan titik rollback kode/image, integrasikan main yang sudah diperiksa, build API dan web, tinjau rencana migration, jalankan migration, ganti container API dan web secara bertahap, lalu uji website dan data lama. Jangan menghapus named volume.

```bash
# Di root repo AWS setelah backup dan peninjauan kode:
docker compose build api
docker compose build web
docker compose run --rm --no-deps --entrypoint python api manage.py check
docker compose run --rm --no-deps --entrypoint python api manage.py migrate --plan
# Hanya setelah rencana migration disetujui:
docker compose run --rm --no-deps --entrypoint python api manage.py migrate --noinput
docker compose up -d --no-deps --no-build api
# Setelah API sehat:
docker compose up -d --no-deps --no-build web
```

Backup production terjadwal pukul 02.00 WIB melalui `masjid-backup.timer` dan `masjid-backup.service`. Backup berupa `database.dump` dan `media.tar.gz` disimpan dengan akses terbatas dan disalin ke penyimpanan di luar EC2. Uji restore penuh terbaru masih perlu dilakukan. Jangan commit backup, private key, token maupun password.

## 11. Hasil pengujian dan evaluasi terhadap ketentuan dosen

### Perintah pengujian

```bash
# Backend, dari folder backend
uv run python manage.py check
uv run python manage.py test core
uv run python manage.py makemigrations --check --dry-run
```

```bash
# Frontend, dari folder frontend
npm run lint
npm test
npm run build
```

### Hasil tercatat pada 29 Desember 2026

| Pengujian | Hasil |
| --- | --- |
| Backend test suite yang tersedia | 15 test lulus |
| Frontend test suite yang tersedia | 21 test lulus |
| TypeScript lint dan Vite build | Berhasil |
| Migration `core.0003_galeri` | Berhasil pada SQLite dan PostgreSQL production |
| Uji Galeri lokal | Upload, tampil, aktif/nonaktif, GET 200, POST 405 berhasil |
| API Galeri production | GET 200, `[]` saat belum ada foto aktif |
| Halaman Galeri dan formulir admin production | Berhasil dibuka |
| Persistensi data lama | Jumlah 23 record core dan 1 akun pengguna sama sebelum/sesudah redeploy |
| Persistensi media lama | Perbandingan dengan arsip backup tidak menemukan perbedaan (`tar -dzf`, exit 0) |
| Backup | SHA256 salinan AWS dan laptop identik |
| Riwayat rilis | PR #4, merge main pada saat rilis `21b1ec3`, AWS `7c67a6e` |

Test suite lama bukan automated test khusus Galeri. Pengujian upload Galeri production, Swagger, dashboard pengurus, kontak, serta demo clean clone perlu dikonfirmasi ulang sesuai checklist dosen. Jangan mencantumkan hasil pengujian yang belum dilakukan sebagai lulus.

### Kesesuaian rubrik dan keterbatasan

| Bagian dosen | Implementasi / catatan |
| --- | --- |
| A — Backend (30) | Model, API, admin, JWT, permission, throttling dan test tersedia. Kelengkapan data riil, sumber per record, `seed_data`, versi dependensi dan seluruh tes A4 perlu diperiksa. |
| B — Frontend (25) | Vite + React, halaman publik, dashboard dan penyimpanan sesi. Uji ulang pagination, error per field, login staf, CRUD berita bergambar, pesan dan 404 pada production. |
| C — Docker (10) | Tiga service Docker Compose dan volume persisten berfungsi pada EC2. Uji clone bersih dari awal, non-root Dockerfile, lockfile dan seed belum terkonfirmasi seluruhnya. |
| D — Deployment (20) | Domain HTTPS aktif pada saat deployment. PostgreSQL berjalan di EC2, bukan Supabase/Neon; media memakai named volume, **bukan object storage** sebagaimana ketentuan D. Frontend/API memakai domain yang sama dan API belum memiliki subdomain tersendiri. Konfirmasi penerimaan alternatif AWS kepada dosen. |
| E — Dokumentasi dan presentasi (15) | README mengikuti struktur pengumpulan; identitas kedua mahasiswa dan tautan slide Canva sudah dicantumkan. Lengkapi sumber, izin, kontribusi, video, dan data DNS yang masih belum lengkap. |

Penggunaan akun AWS sendiri untuk backend/database dan frontend berpotensi memenuhi bonus +5 dan +2, tetapi penilaian akhir merupakan kewenangan dosen. Tidak mengklaim bonus CI/CD, subdomain API, penggunaan website oleh pengurus maupun domain resmi tanpa bukti yang sesuai. Ketentuan object storage, database layanan terkelola, dan subdomain proyek tidak boleh ditulis seolah-olah sudah dipenuhi.

## 12. Kode yang dipakai ulang dan kontribusi anggota

**Repository rujukan Tugas 1 yang disampaikan oleh tim:** [ALFIRYOUREX/Masjid_Raya_Al_Falah_Sragen](https://github.com/ALFIRYOUREX/Masjid_Raya_Al_Falah_Sragen). URL tersebut juga merupakan repository proyek saat ini. Branch/commit versi Tugas 1 dan daftar file atau bagian kode yang benar-benar dipakai ulang belum dikonfirmasi. Karena itu, dokumentasi ini belum mengklaim model, admin, seed atau komponen tertentu sebagai hasil penggunaan ulang Tugas 1. Lengkapi dengan ref dan path aktual apabila memang ada kode yang dipakai ulang.

| Anggota | Kontribusi aktual | Bukti commit / PR |
| --- | --- | --- |
| Alam Firmansyah | Frontend (tercatat pada README sebelumnya); integrasi fitur dan deployment AWS berdasarkan riwayat pengerjaan yang dilaporkan | [Riwayat repository](https://github.com/ALFIRYOUREX/Masjid_Raya_Al_Falah_Sragen/commits/main/) · [PR #3](https://github.com/ALFIRYOUREX/Masjid_Raya_Al_Falah_Sragen/pull/3) · [PR #4](https://github.com/ALFIRYOUREX/Masjid_Raya_Al_Falah_Sragen/pull/4) — cocokkan atribusi commit aktual |
| Naufal Fajar Setiyadi (L200240214) | Belum dikonfirmasi | Belum dicantumkan; lengkapi berdasarkan commit dari akun anggota |

Kelompok terdiri dari dua anggota sesuai informasi tim. Setiap anggota harus melakukan commit dari akunnya sendiri dan dapat menjelaskan implementasi saat presentasi. Jangan mengatribusikan pekerjaan kepada anggota tanpa bukti yang sesuai.

Riwayat pengembangan dapat dilihat pada GitHub, termasuk PR #3 (Fasilitas) dan PR #4 (Galeri). Branch `main` berisi implementasi proyek, sedangkan `deploy/aws-production` memuat konfigurasi deployment yang digunakan di server.

## 13. Pengumpulan dan demonstrasi

| Luaran | Tautan / status |
| --- | --- |
| Repository GitHub | https://github.com/ALFIRYOUREX/Masjid_Raya_Al_Falah_Sragen |
| Website production | https://masjidrayaalfalah.my.id/ |
| Video demo 5–10 menit | Belum tersedia; video belum direkam atau tautannya belum disampaikan. |
| Slide presentasi (Canva) | [Presentasi Tugas 2 — Masjid Raya Al Falah Sragen (11 slide)](https://www.canva.com/design/DAHfET2msjE/L4AByGYw7sZ5Fx-TPN04fw/view) |
| Slide presentasi PDF | Ekspor seluruh slide dari Canva ke PDF dan kumpulkan melalui Google Classroom sesuai ketentuan dosen. |
| Akun demo staf | Dikirim terpisah kepada dosen, tidak di-commit. |
| Lembar izin pengurus | Kunjungan dan permintaan izin telah dilakukan; bukti izin tertulis dan kewenangan pemberi izin belum terkonfirmasi. Kumpulkan terpisah jika tersedia. |

Video demo mencakup seluruh halaman publik dan tampilan HP, Swagger dan contoh request, login dashboard serta tambah berita bergambar dan lihat hasil di beranda, pengiriman kontak valid/tidak valid dan penandaan dibaca, Docker dari clone bersih, DNS dan environment variable dengan rahasia disamarkan.

Presentasi wajib pada pekan ke-14 (29 Desember 2026): 5 menit presentasi dan 5 menit tanya jawab. Jelaskan objek, pengumpulan dan izin data, arsitektur, alasan platform, demo live dan kendala. Pastikan domain tetap aktif selama penilaian.

## Referensi teknis

- Django REST Framework — https://www.django-rest-framework.org/
- drf-spectacular — https://drf-spectacular.readthedocs.io/
- Simple JWT — https://django-rest-framework-simplejwt.readthedocs.io/
- uv — https://docs.astral.sh/uv/
- Vite — https://vite.dev/guide/
- React Router — https://reactrouter.com/
- Docker Compose — https://docs.docker.com/compose/
- AWS EC2 — https://docs.aws.amazon.com/ec2/

---

*Dokumentasi proyek TIF1336. Informasi yang ditandai `[ISI ...]` atau `[KONFIRMASI ...]` harus dilengkapi berdasarkan bukti aktual sebelum pengumpulan. Tidak ada kredensial, data pribadi pengurus, ataupun data dummy yang disertakan dalam README ini.*
