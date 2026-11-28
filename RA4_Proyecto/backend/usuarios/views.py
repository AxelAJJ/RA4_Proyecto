from rest_framework import viewsets

from .models import Usuario
from .serializers import UsuarioSerializer


class UsuarioViewSet(viewsets.ModelViewSet):
    """Listar, registrar, consultar y eliminar usuarios."""

    queryset = Usuario.objects.all()
    serializer_class = UsuarioSerializer
