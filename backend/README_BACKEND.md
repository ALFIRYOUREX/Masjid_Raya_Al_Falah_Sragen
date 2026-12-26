# Backend Masjid Raya Al Falah Sragen

Backend ini mengikuti kontrak `frontend/src/services/drf.ts` dan `frontend/src/services/api.ts`.

## Setup (Windows PowerShell)

```powershell
cd backend
uv sync
Copy-Item .env.example .env
uv run python manage.py makemigrations core
uv run python manage.py migrate
uv run python manage.py seed_data
uv run python manage.py createsuperuser
uv run python manage.py runserver 8000
```

Frontend `.env.local`:
```env
VITE_API_URL=http://localhost:8000
VITE_AUTH_SCHEME=Bearer
```
Restart Vite setelah mengubah env. Jangan menambahkan `/api` pada `VITE_API_URL`.

## URL
- Admin: http://localhost:8000/admin/
- API docs: http://localhost:8000/api/docs/
- Schema: http://localhost:8000/api/schema/
- API root: http://localhost:8000/api/

## Pengelolaan konten
Isi profil, pengurus, layanan, berita, agenda dan tautan melalui Django Admin. `seed_data` sengaja hanya membuat profil dasar, bukan mengarang sejarah, statistik, pengurus, atau jadwal yang belum diverifikasi. Lengkapi berdasarkan konfirmasi pengurus dan sumber resmi.

## Catatan integrasi
- Login menghasilkan `access` dan `refresh`; frontend membaca `access`.
- Header frontend: `Authorization: Bearer <access>`.
- Pesan kontak butuh nama minimal 2 karakter, subjek minimal 4 karakter, isi minimal 20 karakter.
- Upload gambar berita memakai multipart dan batas 4 MiB perlu diterapkan di frontend/server.
- Berita publik hanya status `terbit` dan tanggal tidak di masa depan.
- `GET /api/berita/` menghasilkan pagination DRF 6 item per halaman.
- Agenda mengembalikan array dan menerima `?waktu=akan-datang` / `?waktu=selesai`.
- Pesan hanya dapat diubah dengan PATCH `{"sudah_dibaca": true}`.
- Token disimpan frontend di `sessionStorage`; risiko XSS tetap ada. Token access berlaku 30 menit, setelah 401 frontend perlu login ulang sesuai implementasi saat ini.

## Environment produksi
Atur `DEBUG=False`, `SECRET_KEY` acak, `ALLOWED_HOSTS`, `CSRF_TRUSTED_ORIGINS`, `CORS_ALLOWED_ORIGINS` hanya origin frontend, dan `DATABASE_URL` PostgreSQL. Jangan commit `.env`.
