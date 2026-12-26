# Masjid Raya Al Falah Sragen

Proyek kuliah Pemrograman Web berbasis Framework (TIF1336), Informatika UMS. [Ketentuan tugas](https://github.com/tif1336/2026-tugas2-membangun-website-prm-aum-dengan-drf).

Frontend Vite + React, React Router, TypeScript dan Tailwind berada di [frontend](frontend/). Repositori ini belum berisi layanan Django. Kontrak di bawah perlu disamakan dengan serializer dan Swagger tim backend.

## Menjalankan frontend

Gunakan Node.js 24 LTS dan npm. Dari root repositori jalankan perintah berikut.

```sh
cd frontend
npm ci
npm run dev
```

Buka [localhost port 3000](http://localhost:3000). Tanpa konfigurasi API, situs berjalan dalam mode simulasi. Formulir kontak menjelaskan bahwa pesan hanya disimpan di browser. Konten contoh, berita, dan pesan disimpan hanya di browser ini. Jangan gunakan data pribadi asli. Untuk menghubungkan Django, salin .env.example menjadi .env.local di folder frontend dan mulai ulang Vite. Di PowerShell gunakan perintah berikut.

```powershell
Copy-Item .env.example .env.local
npm run dev
```

| Variabel build | Nilai |
|---|---|
| VITE_API_URL | Origin Django, misalnya http://localhost:8000 tanpa akhiran /api. Kosong untuk simulasi. |
| VITE_AUTH_SCHEME | Bearer untuk Simple JWT atau Token untuk DRF TokenAuthentication |

Variabel VITE_* dapat dibaca pengunjung. Jangan memasukkan rahasia. Saat API aktif, kegagalan koneksi menampilkan pesan dan tombol coba lagi. Data contoh tidak digunakan sebagai pengganti respons API.

## Tema tampilan

Tema awal mengikuti pengaturan perangkat. Tombol bulan atau matahari di bilah navigasi mengganti tema di seluruh halaman. Browser menyimpan pilihan di `localStorage` dengan kunci `alfalah-theme` jika penyimpanan diizinkan.

## Pemeriksaan

```sh
npm run lint
npm test
npm run build
npm run preview
```

Dari root, jalankan `docker compose up --build web` untuk menyajikan hasil build dengan nginx di port 3000. Secara default browser menghubungi localhost port 8000. Untuk simulasi Docker, isi VITE_API_URL dengan nilai kosong di .env root. Dockerfile memakai Node 24 saat build, lalu menyalin dist ke nginx dengan fallback SPA. Compose saat ini hanya menjalankan web. Tim backend masih perlu menambahkan db PostgreSQL 17, api, healthcheck, migrasi, volume untuk media dan data, serta dependensi web terhadap api. Perintah uv dan seed belum dapat diuji.

## Alur data dan login

```mermaid
flowchart TD
  Browser --> Web["Vite + React di Vercel atau nginx"]
  Web --> API["Django REST Framework"]
  API --> DB["PostgreSQL"]
  API --> Media["Penyimpanan gambar permanen"]
```

Browser mengirim permintaan langsung ke API. Izinkan origin frontend di CORS Django beserta header Authorization dan Content-Type. Token akses disimpan di sessionStorage sesuai origin API dan dipakai di tab tersebut setelah refresh. Skrip berbahaya melalui XSS dapat membacanya. Hindari HTML mentah, gunakan HTTPS, batasi masa berlaku dan jangan simpan kata sandi di repo. Keluar atau respons 401 dari endpoint pengelolaan menghapus sesi dan mengarahkan ke /masuk. Pengurus harus login ulang. Respons 403 menampilkan penolakan akses. Backend wajib memeriksa hak staf pada setiap permintaan. Akun staf penilaian harus diberikan secara terpisah.

## Kontrak DRF untuk tim backend

Semua rute di bawah berada di bawah /api/. Pemetaan ada di [drf.ts](frontend/src/services/drf.ts) dan [api.ts](frontend/src/services/api.ts). Daftar menerima array atau pagination DRF, kecuali berita publik yang memerlukan count dan results. Setiap objek daftar memakai id. URL media boleh absolut atau relatif terhadap origin API.

| Endpoint | Data yang dibaca atau dikirim |
|---|---|
| GET profil/ | nama, nama_singkat, jenis, organisasi_induk, tagline, tentang, sejarah, visi, misi dipisahkan baris baru, alamat, telepon, email, jam_layanan, gambar_utama, angka_penting berupa tiga objek label dan nilai. Opsional kredit_foto, peta_url dan peta_embed. |
| GET pengurus/ | nama, jabatan, periode, foto, urutan |
| GET layanan/ dan layanan/{slug}/ | nama, slug, ringkasan, deskripsi, gambar, urutan |
| GET berita/ dan berita/{slug}/ | judul, slug, ringkasan, isi, gambar_sampul, tanggal_terbit, status. Urutkan terbaru, enam per halaman. Parameter URL web q diteruskan sebagai search. Draf dan berita masa depan wajib disembunyikan server. |
| GET agenda/ | Filter waktu=akan-datang atau selesai. nama_kegiatan, waktu_mulai ISO dengan zona waktu, tempat, keterangan |
| GET tautan/ | nama, url, urutan |
| POST pesan/ | nama, email, subjek, pesan. Sukses 201, validasi 400 berupa daftar pesan per field. |
| POST auth/token/ | username dan password. Terima access atau token. |
| GET dan POST kelola/berita/ | Semua berita termasuk draf. FormData berisi judul, ringkasan, isi, tanggal_terbit, status draf atau terbit, gambar_sampul maksimal 4 MiB. |
| PATCH dan DELETE kelola/berita/{id}/ | PATCH multipart. Gambar lama dipertahankan jika tidak diganti. |
| GET kelola/pesan/ dan PATCH kelola/pesan/{id}/ | nama, email, subjek, pesan, waktu_kirim, sudah_dibaca. PATCH hanya mengirim sudah_dibaca bernilai true. |

## Publikasi dan data riil

Jika Root Directory Vercel berada di root repositori, `vercel.json` menjalankan instalasi dan build di `frontend` serta menyajikan `frontend/dist`. Untuk proyek yang memakai Root Directory `frontend`, konfigurasi `frontend/vercel.json` menghasilkan `dist`. Atur VITE_API_URL ke origin HTTPS Django, lalu build ulang. Versi demo di Vercel menggunakan data simulasi. Aktifkan layanan produksi dengan data riil setelah konten, izin, API dan domain siap. Uji refresh /berita/{slug}, kirim pesan, cek inbox, unggah berita, dan periksa kembali dari browser lain.

| Informasi kelompok | Status |
|---|---|
| Frontend | Alam Firmansyah, L200240212 |
| Backend dan kontribusi anggota kedua | Belum dikonfirmasi |
| Objek | Masjid Raya Al Falah Sragen, Kabupaten Sragen. Jenis AUM dan induk organisasi perlu konfirmasi pengurus. |
| Penggunaan ulang kode Tugas 1 | Belum dikonfirmasi |
| URL produksi FE, API, /api/docs/ serta registrar | Belum dikonfirmasi |

| Record DNS | Host | Target |
|---|---|---|
| CNAME subdomain frontend | Belum tersedia | Ikuti target dari platform setelah domain dipilih |

## Sumber konten dan dokumentasi

| Data | Sumber | Tanggal akses |
|---|---|---|
| Logo, masjid buka 24 jam, tempat tidur, teh jahe gratis, dan Wi-Fi | [@masjidrayaalfalah_](https://www.instagram.com/masjidrayaalfalah_/) | 25 Desember 2026 |
| WhatsApp admin | Nomor dari mahasiswa setelah koordinasi dengan admin masjid | 25 Desember 2026 |
| Email resmi masjid | [masjidrayaalfalahsragen@gmail.com](mailto:masjidrayaalfalahsragen@gmail.com), disampaikan oleh tim proyek | 26 Desember 2026 |
| Fasad · Kompasiana | [Publikasi sumber](https://www.kompasiana.com/miftahalkhadadi1555/646d969b37cb2a75e17b97f2/masjid-raya-alfalah-memberdayakan-umat-dengan-melakukan-pengelolaan-umkm) | 25 Desember 2026 |
| Ruang salat · Binti Sholikah/Republika | [Publikasi sumber](https://rejogja.republika.co.id/berita/rtf4rs291/terinspirasi-dari-jepang-400-jamaah-pemudik-transit-di-fasilitas-masjid-raya-alfalah) | 25 Desember 2026 |
| Jamaah · Solopos/Espos | [Publikasi sumber](https://solopos.espos.id/salat-tarawih-lebih-awal-ini-deretan-program-ramadan-di-masjid-al-falah-sragen-1880118) | 25 Desember 2026 |
| Bilik musafir · Mohammad Ayudha/ANTARA via detikTravel | [Publikasi sumber](https://travel.detik.com/fototravel/d-6681830/asyik-masjid-di-sragen-sediakan-tempat-menginap-gratis-bagi-pemudik) | 25 Desember 2026 |
| Menara dan area parkir · Vivin Andriani, UIN Walisongo | [Publikasi sumber](https://eprints.walisongo.ac.id/id/eprint/21334/1/Skripsi_1801036041_Vivin_Andriani_compressed.pdf#page=84) | 25 Desember 2026 |
| Profil, statistik, pengurus dan informasi kontak lainnya | Belum diverifikasi. Konfirmasi ke sekretariat. | Belum tersedia |
| Poster, layanan makan, kegiatan Al-Qur’an dan jadwal mingguan | [@alfalah.event bersama akun masjid](https://www.instagram.com/alfalah.event/p/Daw5lMQxkTq/) | 25 Desember 2026 |
| Kajian malam | [@alfalah.event](https://www.instagram.com/alfalah.event/p/DeGjbq0Rc_g/) | 25 Desember 2026 |
| Kelas baca Al-Qur’an dewasa dan lansia angkatan 7 | [@alfalah.event](https://www.instagram.com/alfalah.event/p/DeYPBW-J_fL/) | 25 Desember 2026 |
| Bakti sosial bersama AA Dental Care, 13 Desember | [@aadentalcare.id bersama akun masjid](https://www.instagram.com/aadentalcare.id/p/DgrffM6gVB0/) | 25 Desember 2026 |
| Pasukan Baik Ramadhan Fest 1448 H | [@ramadhanfest.id](https://www.instagram.com/ramadhanfest.id/p/Dg40tEik2gm/) | 25 Desember 2026 |
| Bazaar Durian Al-Falah, 19–20 Desember | [@alfalah.event](https://www.instagram.com/alfalah.event/p/Dg_VDUHSNwK/) | 25 Desember 2026 |
| Al Fajr Run 5K, 26 Desember | [@pdpmsragen](https://www.instagram.com/pdpmsragen/p/DhHxJp0R4l6/) | 25 Desember 2026 |
| Papan nama masjid, potongan sampul video | [@masjidrayaalfalah_](https://www.instagram.com/masjidrayaalfalah_/reel/DgfabxtzKiP/) | 25 Desember 2026 |

Tim proyek merangkum unggahan untuk [data awal frontend](frontend/src/data/initialData.ts). Tanggal berita mengikuti waktu publikasi unggahan dalam WIB. Kalender menampilkan tanggal acara. Label “Perkiraan” menunjukkan tanggal yang dihitung dari poster mingguan. Konfirmasikan jadwal tersebut melalui [akun kegiatan](https://www.instagram.com/alfalah.event/). Agenda lalu berisi jadwal yang sudah lewat tanpa menyimpulkan acara benar-benar terlaksana.

Konten ini diperbarui secara manual. Saat VITE_API_URL diisi, frontend membaca data dari API. Tim backend dapat merujuk tabel ini untuk menyiapkan data awal dan mencantumkan sumber. Dalam mode lokal, browser menyimpan perubahan baru dengan kunci alfalah_sragen_site_data_v3. Saat pertama kali membaca versi lama, situs mengganti entri contoh pada bagian yang diperbarui dan mempertahankan entri tambahan, pesan, profil, statistik, dan pengurus. Salinan lama tetap tersimpan sampai pengguna mereset data.

Jangan menerbitkan data contoh sebagai fakta. Cantumkan kredit foto dan tanggal sumber saat konten riil diterima. Lembar izin bertanda tangan dikumpulkan lewat Classroom dan tidak dimasukkan ke GitHub.


Sampul berita dan agenda di [folder poster](frontend/public/alfalah/poster/) berasal dari poster Instagram pada tabel sumber. Setiap kegiatan rutin memakai potongan jadwal yang sesuai. Halaman berita dan layanan Pasukan Baik menampilkan poster Ramadhan Fest 1448 H secara utuh. Beberapa sampul lain hanya menampilkan bagian poster agar nomor pribadi, rekening, dan foto anak tidak ikut tampil. Ikon cangkir dan Wi-Fi menandai layanan yang disebut dalam bio masjid. Galeri mencantumkan kredit setiap gambar. Foto bilik dipotong untuk menghindari wajah. Logo menggunakan gambar profil Instagram masjid. Pada 25 Desember 2026, Alam Firmansyah mengonfirmasi izin penggunaan foto dan logo untuk proyek ini serta menyetujui publikasi demo di Vercel. Situs ini merupakan tugas kuliah. Simpan bukti izin terpisah dari repositori.
