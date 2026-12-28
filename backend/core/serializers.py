
from rest_framework import serializers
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


class AbsoluteImageMixin:
    def absolute(self, field):
        request = self.context.get("request")
        value = getattr(self.instance, field, None) if self.instance else None

        if not value:
            return None

        try:
            url = value.url
        except ValueError:
            return None

        return request.build_absolute_uri(url) if request else url


class ProfilSerializer(serializers.ModelSerializer):
    gambar_utama = serializers.SerializerMethodField()

    class Meta:
        model = Profil
        fields = "__all__"

    def get_gambar_utama(self, obj):
        request = self.context.get("request")

        if not obj.gambar_utama:
            return None

        url = obj.gambar_utama.url
        return request.build_absolute_uri(url) if request else url

    def validate_angka_penting(self, value):
        if not isinstance(value, list) or len(value) > 3:
            raise serializers.ValidationError(
                "Masukkan maksimal tiga angka penting dalam bentuk daftar objek."
            )

        for item in value:
            if not isinstance(item, dict) or "label" not in item or "nilai" not in item:
                raise serializers.ValidationError(
                    "Setiap angka harus memiliki label dan nilai."
                )

        return value


class PengurusSerializer(serializers.ModelSerializer):
    foto = serializers.SerializerMethodField()

    class Meta:
        model = Pengurus
        fields = "__all__"

    def get_foto(self, obj):
        request = self.context.get("request")

        if not obj.foto:
            return None

        return (
            request.build_absolute_uri(obj.foto.url)
            if request else obj.foto.url
        )


class LayananSerializer(serializers.ModelSerializer):
    gambar = serializers.SerializerMethodField()

    class Meta:
        model = Layanan
        fields = "__all__"
        read_only_fields = ("slug",)

    def get_gambar(self, obj):
        request = self.context.get("request")

        if not obj.gambar:
            return None

        return (
            request.build_absolute_uri(obj.gambar.url)
            if request else obj.gambar.url
        )


class BeritaSerializer(serializers.ModelSerializer):
    gambar_sampul = serializers.ImageField(
        required=False,
        allow_null=True,
    )

    class Meta:
        model = Berita
        fields = "__all__"
        read_only_fields = ("slug",)

    def validate_gambar_sampul(self, value):
        if value and value.size > 4 * 1024 * 1024:
            raise serializers.ValidationError(
                "Ukuran gambar maksimal 4 MiB."
            )

        return value

    def validate_isi(self, value):
        if len(value.strip()) < 20:
            raise serializers.ValidationError(
                "Isi berita minimal 20 karakter."
            )

        return value


class AgendaSerializer(serializers.ModelSerializer):
    gambar = serializers.SerializerMethodField()

    class Meta:
        model = Agenda
        fields = "__all__"

    def get_gambar(self, obj):
        request = self.context.get("request")

        if not obj.gambar:
            return None

        return (
            request.build_absolute_uri(obj.gambar.url)
            if request else obj.gambar.url
        )


class PesanMasukSerializer(serializers.ModelSerializer):
    class Meta:
        model = PesanMasuk
        fields = "__all__"
        read_only_fields = ("id", "waktu_kirim", "sudah_dibaca")


class PesanCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = PesanMasuk
        fields = ("nama", "email", "subjek", "pesan")

    def validate_nama(self, value):
        if len(value.strip()) < 2:
            raise serializers.ValidationError(
                "Nama minimal 2 karakter."
            )

        return value.strip()

    def validate_subjek(self, value):
        if len(value.strip()) < 4:
            raise serializers.ValidationError(
                "Subjek minimal 4 karakter."
            )

        return value.strip()

    def validate_pesan(self, value):
        if len(value.strip()) < 20:
            raise serializers.ValidationError(
                "Isi pesan minimal 20 karakter."
            )

        return value.strip()


class PesanReadUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = PesanMasuk
        fields = ("sudah_dibaca",)

    def validate_sudah_dibaca(self, value):
        if value is not True:
            raise serializers.ValidationError(
                "Pesan hanya dapat ditandai sudah dibaca."
            )

        return value


class TautanSerializer(serializers.ModelSerializer):
    class Meta:
        model = TautanTerkait
        fields = "__all__"


# ============================================
# FASILITAS MASJID
# ============================================


class FasilitasSerializer(serializers.ModelSerializer):
    gambar = serializers.ImageField(read_only=True)

    class Meta:
        model = Fasilitas
        fields = (
            "id",
            "nama",
            "slug",
            "kategori",
            "kapasitas",
            "ketersediaan",
            "deskripsi",
            "keunggulan",
            "gambar",
            "sumber_label",
            "sumber_url",
            "urutan",
            "aktif",
        )


# ============================================
# GALERI DOKUMENTASI MASJID
# ============================================


class GaleriSerializer(serializers.ModelSerializer):
    gambar = serializers.ImageField(read_only=True)

    class Meta:
        model = Galeri
        fields = (
            "id",
            "judul",
            "slug",
            "deskripsi",
            "gambar",
            "kategori",
            "tanggal",
            "sumber_label",
            "sumber_url",
            "urutan",
            "aktif",
        )

        read_only_fields = fields
