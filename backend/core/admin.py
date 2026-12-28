
from django.contrib import admin
from .models import (
    Profil,
    Pengurus,
    Layanan,
    Berita,
    Agenda,
    PesanMasuk,
    TautanTerkait,
    Fasilitas,
    Galeri,
)


@admin.register(Profil)
class ProfilAdmin(admin.ModelAdmin):
    list_display = ("nama", "nama_singkat", "jenis", "diperbarui")
    search_fields = ("nama", "nama_singkat")

    def has_add_permission(self, request):
        return not Profil.objects.exists() and super().has_add_permission(request)

    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(Pengurus)
class PengurusAdmin(admin.ModelAdmin):
    list_display = ("nama", "jabatan", "periode", "urutan")
    search_fields = ("nama", "jabatan")
    list_filter = ("periode",)


@admin.register(Layanan)
class LayananAdmin(admin.ModelAdmin):
    list_display = ("nama", "kategori", "urutan", "unggulan")
    search_fields = ("nama", "ringkasan", "deskripsi")
    list_filter = ("kategori", "unggulan")
    prepopulated_fields = {"slug": ("nama",)}


@admin.register(Berita)
class BeritaAdmin(admin.ModelAdmin):
    list_display = ("judul", "status", "kategori", "tanggal_terbit")
    search_fields = ("judul", "isi")
    list_filter = ("status", "kategori")
    date_hierarchy = "tanggal_terbit"
    prepopulated_fields = {"slug": ("judul",)}


@admin.register(Agenda)
class AgendaAdmin(admin.ModelAdmin):
    list_display = ("nama_kegiatan", "waktu_mulai", "tempat")
    search_fields = ("nama_kegiatan", "tempat")
    list_filter = ("waktu_mulai",)


@admin.register(PesanMasuk)
class PesanMasukAdmin(admin.ModelAdmin):
    list_display = (
        "nama",
        "email",
        "subjek",
        "waktu_kirim",
        "sudah_dibaca",
    )

    search_fields = ("nama", "email", "subjek", "pesan")
    list_filter = ("sudah_dibaca", "waktu_kirim")

    readonly_fields = (
        "nama",
        "email",
        "subjek",
        "pesan",
        "waktu_kirim",
        "sudah_dibaca",
    )

    def has_add_permission(self, request):
        return False

    def has_change_permission(self, request, obj=None):
        return False

    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(TautanTerkait)
class TautanAdmin(admin.ModelAdmin):
    list_display = ("nama", "url", "urutan")
    search_fields = ("nama", "url")


# ============================================
# FASILITAS MASJID
# ============================================


@admin.register(Fasilitas)
class FasilitasAdmin(admin.ModelAdmin):
    list_display = (
        "nama",
        "kategori",
        "kapasitas",
        "ketersediaan",
        "urutan",
        "aktif",
    )

    list_filter = ("kategori", "aktif")
    search_fields = ("nama", "deskripsi", "keunggulan")
    list_editable = ("urutan", "aktif")
    prepopulated_fields = {"slug": ("nama",)}

    fieldsets = (
        ("Informasi Fasilitas", {
            "fields": (
                "nama",
                "slug",
                "kategori",
                "kapasitas",
                "ketersediaan",
                "deskripsi",
                "keunggulan",
            )
        }),
        ("Foto Fasilitas", {
            "fields": ("gambar",)
        }),
        ("Sumber Informasi", {
            "fields": ("sumber_label", "sumber_url")
        }),
        ("Pengaturan Publikasi", {
            "fields": ("urutan", "aktif")
        }),
    )


# ============================================
# GALERI DOKUMENTASI MASJID
# ============================================


@admin.register(Galeri)
class GaleriAdmin(admin.ModelAdmin):
    list_display = (
        "judul",
        "kategori",
        "tanggal",
        "urutan",
        "aktif",
    )

    list_filter = (
        "kategori",
        "aktif",
        "tanggal",
    )

    search_fields = (
        "judul",
        "deskripsi",
        "sumber_label",
    )

    list_editable = (
        "urutan",
        "aktif",
    )

    prepopulated_fields = {
        "slug": ("judul",),
    }

    ordering = (
        "urutan",
        "-tanggal",
        "-id",
    )

    list_per_page = 25

    fieldsets = (
        ("Informasi Dokumentasi", {
            "fields": (
                "judul",
                "slug",
                "kategori",
                "tanggal",
                "deskripsi",
            )
        }),
        ("Foto Dokumentasi", {
            "fields": ("gambar",)
        }),
        ("Sumber Informasi", {
            "fields": (
                "sumber_label",
                "sumber_url",
            )
        }),
        ("Pengaturan Publikasi", {
            "fields": (
                "urutan",
                "aktif",
            )
        }),
    )
