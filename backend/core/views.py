
from django.utils import timezone
from rest_framework import viewsets, generics, filters, status, mixins
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser
from drf_spectacular.utils import extend_schema, OpenApiParameter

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

from .serializers import (
    ProfilSerializer,
    PengurusSerializer,
    LayananSerializer,
    BeritaSerializer,
    AgendaSerializer,
    PesanCreateSerializer,
    PesanMasukSerializer,
    PesanReadUpdateSerializer,
    TautanSerializer,
    FasilitasSerializer,
    GaleriSerializer,
)

from .permissions import IsStaffUser
from .pagination import BeritaPagination
from .throttles import ContactRateThrottle


class ProfilView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        obj = Profil.objects.first()

        if not obj:
            return Response(
                {"detail": "Profil belum diisi melalui Django Admin."},
                status=404,
            )

        return Response(
            ProfilSerializer(
                obj,
                context={"request": request},
            ).data
        )


class PengurusViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Pengurus.objects.all()
    serializer_class = PengurusSerializer
    permission_classes = [AllowAny]


class LayananViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Layanan.objects.all()
    serializer_class = LayananSerializer
    permission_classes = [AllowAny]
    lookup_field = "slug"


class BeritaPublikViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = BeritaSerializer
    lookup_field = "slug"
    pagination_class = BeritaPagination
    permission_classes = [AllowAny]
    filter_backends = [filters.SearchFilter]
    search_fields = ["judul", "isi"]

    def get_queryset(self):
        return Berita.objects.terbit()


@extend_schema(
    parameters=[
        OpenApiParameter(
            name="waktu",
            description="Filter agenda: akan-datang atau selesai",
            required=False,
            type=str,
            enum=["akan-datang", "selesai"],
        )
    ]
)
class AgendaViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Agenda.objects.all()
    serializer_class = AgendaSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        qs = Agenda.objects.all()
        waktu = self.request.query_params.get("waktu")
        now = timezone.now()

        if waktu == "akan-datang":
            return qs.filter(
                waktu_mulai__gte=now
            ).order_by("waktu_mulai")

        if waktu == "selesai":
            return qs.filter(
                waktu_mulai__lt=now
            ).order_by("-waktu_mulai")

        return qs.order_by("waktu_mulai")


class TautanViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = TautanTerkait.objects.all()
    serializer_class = TautanSerializer
    permission_classes = [AllowAny]


class PesanCreateView(generics.CreateAPIView):
    serializer_class = PesanCreateSerializer
    permission_classes = [AllowAny]
    throttle_classes = [ContactRateThrottle]
    queryset = PesanMasuk.objects.all()


class KelolaBeritaViewSet(viewsets.ModelViewSet):
    queryset = Berita.objects.all().order_by(
        "-tanggal_terbit",
        "-id",
    )

    serializer_class = BeritaSerializer
    permission_classes = [IsStaffUser]

    parser_classes = [
        MultiPartParser,
        FormParser,
        JSONParser,
    ]

    lookup_field = "pk"


class KelolaPesanViewSet(
    mixins.ListModelMixin,
    mixins.RetrieveModelMixin,
    mixins.UpdateModelMixin,
    viewsets.GenericViewSet,
):
    http_method_names = [
        "get",
        "patch",
        "head",
        "options",
    ]

    queryset = PesanMasuk.objects.all()
    serializer_class = PesanMasukSerializer
    permission_classes = [IsStaffUser]

    def get_serializer_class(self):
        if self.action in ("partial_update", "update"):
            return PesanReadUpdateSerializer

        return PesanMasukSerializer

    def update(self, request, *args, **kwargs):
        if set(request.data.keys()) != {"sudah_dibaca"}:
            return Response(
                {
                    "detail": "Endpoint ini hanya menerima field sudah_dibaca."
                },
                status=400,
            )

        return super().update(request, *args, **kwargs)

    def partial_update(self, request, *args, **kwargs):
        if set(request.data.keys()) != {"sudah_dibaca"}:
            return Response(
                {
                    "detail": "Endpoint ini hanya menerima field sudah_dibaca."
                },
                status=400,
            )

        return super().partial_update(
            request,
            *args,
            **kwargs,
        )


# ============================================
# FASILITAS MASJID
# ============================================


class FasilitasViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Fasilitas.objects.filter(aktif=True)
    serializer_class = FasilitasSerializer
    permission_classes = [AllowAny]
    lookup_field = "slug"


# ============================================
# GALERI DOKUMENTASI MASJID
# ============================================


class GaleriViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Galeri.objects.filter(
        aktif=True
    ).order_by(
        "urutan",
        "-tanggal",
        "-id",
    )

    serializer_class = GaleriSerializer
    permission_classes = [AllowAny]
    lookup_field = "slug"
