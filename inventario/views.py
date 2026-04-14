from django.shortcuts import render

# Create your views here.
from rest_framework import viewsets
from .models import Categoria, Producto, Movimiento
from .serializers import (
    CategoriaSerializer,
    ProductoSerializer,
    MovimientoSerializer
)


class CategoriaViewSet(viewsets.ModelViewSet):
    queryset = Categoria.objects.all()
    serializer_class = CategoriaSerializer


class ProductoViewSet(viewsets.ModelViewSet):
    queryset = Producto.objects.all()
    serializer_class = ProductoSerializer


class MovimientoViewSet(viewsets.ModelViewSet):
    queryset = Movimiento.objects.all()
    serializer_class = MovimientoSerializer