
from rest_framework.routers import DefaultRouter
from django.urls import path, include

from .views import (
    ProfilView,
    PengurusViewSet,
    LayananViewSet,
    BeritaPublikViewSet,
    AgendaViewSet,
    TautanViewSet,
    PesanCreateView,
    KelolaBeritaViewSet,
    KelolaPesanViewSet,
    FasilitasViewSet,
    GaleriViewSet,
)


router = DefaultRouter()

router.register(
    "pengurus",
    PengurusViewSet,
    basename="pengurus",
)

router.register(
    "layanan",
    LayananViewSet,
    basename="layanan",
)

router.register(
    "berita",
    BeritaPublikViewSet,
    basename="berita",
)

router.register(
    "agenda",
    AgendaViewSet,
    basename="agenda",
)

router.register(
    "tautan",
    TautanViewSet,
    basename="tautan",
)

router.register(
    "kelola/berita",
    KelolaBeritaViewSet,
    basename="kelola-berita",
)

router.register(
    "kelola/pesan",
    KelolaPesanViewSet,
    basename="kelola-pesan",
)

router.register(
    "fasilitas",
    FasilitasViewSet,
    basename="fasilitas",
)

router.register(
    "galeri",
    GaleriViewSet,
    basename="galeri",
)


urlpatterns = [
    path(
        "profil/",
        ProfilView.as_view(),
        name="profil",
    ),
    path(
        "pesan/",
        PesanCreateView.as_view(),
        name="pesan",
    ),
    path(
        "",
        include(router.urls),
    ),
]
