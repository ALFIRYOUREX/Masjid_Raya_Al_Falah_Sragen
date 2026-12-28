
from django.db import models
from django.utils import timezone
from django.utils.text import slugify
from django.core.exceptions import ValidationError


class Profil(models.Model):
    JENIS = [
        ("PRM", "PRM"),
        ("AUM_PENDIDIKAN", "AUM Pendidikan"),
        ("AUM_KESEHATAN", "AUM Kesehatan"),
        ("AUM_SOSIAL", "AUM Sosial"),
        ("AUM_EKONOMI", "AUM Ekonomi"),
        ("AUM_LAINNYA", "AUM Lainnya"),
    ]

    nama = models.CharField(max_length=200, default="Masjid Raya Al Falah Sragen")
    nama_singkat = models.CharField(max_length=120, blank=True)
    jenis = models.CharField(max_length=30, choices=JENIS, default="AUM_LAINNYA")
    organisasi_induk = models.CharField(max_length=200, blank=True)
    deskripsi_induk = models.TextField(blank=True)
    tagline = models.CharField(max_length=255, blank=True)
    slogan = models.CharField(max_length=255, blank=True)
    makna_slogan = models.TextField(blank=True)
    tentang = models.TextField(blank=True)
    sejarah = models.TextField(blank=True, help_text="Pisahkan paragraf dengan baris baru.")
    visi = models.TextField(blank=True)
    misi = models.TextField(blank=True, help_text="Satu misi per baris.")
    alamat = models.TextField(blank=True)
    kota = models.CharField(max_length=100, blank=True)
    kode_pos = models.CharField(max_length=10, blank=True)
    telepon = models.CharField(max_length=30, blank=True)
    email = models.EmailField(blank=True)
    jam_layanan = models.CharField(max_length=255, blank=True)
    gambar_utama = models.ImageField(upload_to="profil/", blank=True, null=True)
    kredit_foto = models.CharField(max_length=255, blank=True)
    peta_url = models.URLField(blank=True)
    peta_embed = models.URLField(blank=True)
    tahun_berdiri = models.CharField(max_length=10, blank=True)
    angka_penting = models.JSONField(
        default=list,
        blank=True,
        help_text="Maksimal tiga objek: label, nilai, detail.",
    )
    diperbarui = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Profil"
        verbose_name_plural = "Profil"

    def save(self, *args, **kwargs):
        if not self.pk and Profil.objects.exists():
            raise ValueError("Profil hanya boleh memiliki satu baris.")
        super().save(*args, **kwargs)

    def delete(self, *args, **kwargs):
        raise ValueError("Profil tidak boleh dihapus.")

    def __str__(self):
        return self.nama


class Pengurus(models.Model):
    nama = models.CharField(max_length=150)
    jabatan = models.CharField(max_length=150)
    periode = models.CharField(max_length=30, blank=True)
    foto = models.ImageField(upload_to="pengurus/", blank=True, null=True)
    bio = models.TextField(blank=True)
    bidang = models.CharField(max_length=120, blank=True)
    urutan = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["urutan", "nama"]

    def __str__(self):
        return f"{self.nama} - {self.jabatan}"


class Layanan(models.Model):
    nama = models.CharField(max_length=180)
    slug = models.SlugField(max_length=200, unique=True, blank=True)
    ringkasan = models.CharField(max_length=300, blank=True)
    deskripsi = models.TextField(blank=True)
    gambar = models.ImageField(upload_to="layanan/", blank=True, null=True)
    urutan = models.PositiveIntegerField(default=0)
    kategori = models.CharField(max_length=100, blank=True)
    jadwal = models.CharField(max_length=255, blank=True)
    lokasi = models.CharField(max_length=255, blank=True)
    sasaran = models.CharField(max_length=255, blank=True)
    unggulan = models.BooleanField(default=False)

    class Meta:
        ordering = ["urutan", "nama"]

    def save(self, *args, **kwargs):
        if not self.slug:
            base = slugify(self.nama) or "layanan"
            candidate, n = base, 2

            while Layanan.objects.filter(
                slug=candidate
            ).exclude(pk=self.pk).exists():
                candidate, n = f"{base}-{n}", n + 1

            self.slug = candidate

        super().save(*args, **kwargs)

    def __str__(self):
        return self.nama


class BeritaQuerySet(models.QuerySet):
    def terbit(self):
        now = timezone.now()
        return self.filter(
            status="terbit",
            tanggal_terbit__lte=now,
        )


class Berita(models.Model):
    STATUS = [
        ("draf", "Draf"),
        ("terbit", "Terbit"),
    ]

    judul = models.CharField(max_length=220)
    slug = models.SlugField(max_length=240, unique=True, blank=True)
    ringkasan = models.CharField(max_length=400, blank=True)
    isi = models.TextField()
    gambar_sampul = models.ImageField(
        upload_to="berita/",
        blank=True,
        null=True,
    )
    tanggal_terbit = models.DateTimeField(default=timezone.now)
    status = models.CharField(
        max_length=10,
        choices=STATUS,
        default="draf",
    )
    penulis = models.CharField(max_length=150, blank=True)
    kategori = models.CharField(max_length=100, blank=True)

    objects = BeritaQuerySet.as_manager()

    class Meta:
        ordering = ["-tanggal_terbit", "-id"]

    def save(self, *args, **kwargs):
        if not self.slug:
            base = slugify(self.judul) or "berita"
            candidate, n = base, 2

            while Berita.objects.filter(
                slug=candidate
            ).exclude(pk=self.pk).exists():
                candidate, n = f"{base}-{n}", n + 1

            self.slug = candidate

        super().save(*args, **kwargs)

    def __str__(self):
        return self.judul


class Agenda(models.Model):
    nama_kegiatan = models.CharField(max_length=200)
    waktu_mulai = models.DateTimeField()
    tempat = models.CharField(max_length=255, blank=True)
    keterangan = models.TextField(blank=True)
    jenis = models.CharField(max_length=100, blank=True)
    pemateri = models.CharField(max_length=150, blank=True)
    gambar = models.ImageField(
        upload_to="agenda/",
        blank=True,
        null=True,
    )

    class Meta:
        ordering = ["waktu_mulai"]

    def __str__(self):
        return self.nama_kegiatan


class PesanMasuk(models.Model):
    nama = models.CharField(max_length=120)
    email = models.EmailField()
    subjek = models.CharField(max_length=180)
    pesan = models.TextField()
    waktu_kirim = models.DateTimeField(auto_now_add=True)
    sudah_dibaca = models.BooleanField(default=False)

    class Meta:
        ordering = ["-waktu_kirim"]
        verbose_name = "Pesan masuk"
        verbose_name_plural = "Pesan masuk"

    def __str__(self):
        return f"{self.subjek} - {self.nama}"


class TautanTerkait(models.Model):
    nama = models.CharField(max_length=120)
    url = models.URLField()
    urutan = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["urutan", "nama"]

    def __str__(self):
        return self.nama


class Fasilitas(models.Model):
    KATEGORI = [
        ("Ruang Salat", "Ruang Salat"),
        ("Tempat Wudu", "Tempat Wudu"),
        ("Toilet", "Toilet"),
        ("Area Parkir", "Area Parkir"),
        ("Ruang Istirahat", "Ruang Istirahat"),
        ("Ramah Anak", "Ramah Anak"),
        ("Lainnya", "Lainnya"),
    ]

    nama = models.CharField(max_length=180)

    slug = models.SlugField(
        max_length=200,
        unique=True,
    )

    kategori = models.CharField(
        max_length=30,
        choices=KATEGORI,
        default="Lainnya",
    )

    kapasitas = models.CharField(max_length=150, blank=True)
    ketersediaan = models.CharField(max_length=255, blank=True)
    deskripsi = models.TextField(blank=True)

    keunggulan = models.TextField(
        blank=True,
        help_text="Masukkan satu keunggulan pada setiap baris.",
    )

    gambar = models.ImageField(
        upload_to="fasilitas/",
        blank=True,
        null=True,
    )

    sumber_label = models.CharField(max_length=255, blank=True)
    sumber_url = models.URLField(max_length=500, blank=True)

    urutan = models.PositiveIntegerField(default=0)
    aktif = models.BooleanField(default=True)

    class Meta:
        ordering = ["urutan", "nama", "id"]
        verbose_name = "Fasilitas"
        verbose_name_plural = "Fasilitas"

    def __str__(self):
        return self.nama


# ============================================
# GALERI DOKUMENTASI MASJID
# ============================================


def validate_galeri_image_size(value):
    if value.size > 4 * 1024 * 1024:
        raise ValidationError("Ukuran gambar maksimal 4 MiB.")


class Galeri(models.Model):
    judul = models.CharField(max_length=180)

    slug = models.SlugField(
        max_length=200,
        unique=True,
    )

    deskripsi = models.TextField(blank=True)

    gambar = models.ImageField(
        upload_to="galeri/",
        validators=[validate_galeri_image_size],
        help_text="Unggah foto dokumentasi asli, maksimal 4 MiB.",
    )

    KATEGORI = [
        ("Bangunan", "Bangunan"),
        ("Fasilitas", "Fasilitas"),
        ("Kegiatan", "Kegiatan"),
        ("Pengurus", "Pengurus"),
    ]

    kategori = models.CharField(
        max_length=50,
        choices=KATEGORI,
        default="Kegiatan",
    )

    tanggal = models.DateField(
        blank=True,
        null=True,
        help_text="Tanggal dokumentasi. Kosongkan jika tidak diketahui.",
    )

    sumber_label = models.CharField(
        max_length=255,
        blank=True,
        help_text="Nama fotografer atau sumber dokumentasi.",
    )

    sumber_url = models.URLField(
        max_length=500,
        blank=True,
        help_text="Tautan sumber asli dokumentasi.",
    )

    urutan = models.PositiveIntegerField(default=0)

    aktif = models.BooleanField(default=False)

    class Meta:
        ordering = ["urutan", "-tanggal", "-id"]
        verbose_name = "Galeri"
        verbose_name_plural = "Galeri"

    def __str__(self):
        return self.judul
