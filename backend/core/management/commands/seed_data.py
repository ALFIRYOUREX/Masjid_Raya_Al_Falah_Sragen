from django.core.management.base import BaseCommand
from core.models import Profil

class Command(BaseCommand):
    help = "Membuat record profil awal; lengkapi konten terverifikasi melalui Django Admin."

    def handle(self, *args, **options):
        profile, created = Profil.objects.get_or_create(
            pk=1,
            defaults={
                "nama": "Masjid Raya Al Falah Sragen",
                "nama_singkat": "Al Falah Sragen",
            },
        )
        if created:
            self.stdout.write(self.style.SUCCESS(
                "Profil awal dibuat. Lengkapi data resmi, statistik, kontak, pengurus, program, berita, dan agenda melalui Admin."
            ))
        else:
            self.stdout.write("Profil sudah tersedia; tidak ada data yang ditimpa.")
