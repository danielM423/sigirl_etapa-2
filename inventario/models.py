from django.db import models

# Create your models here.
from django.db import models
from datetime import date

# 📁 Categoría de productos
class Categoria(models.Model):
    nombre = models.CharField(max_length=100)

    def __str__(self):
        return self.nombre


# 🧪 Producto (reactivo, insumo o equipo)
class Producto(models.Model):
    TIPOS = [
        ('reactivo', 'Reactivo'),
        ('insumo', 'Insumo'),
        ('equipo', 'Equipo'),
    ]

    nombre = models.CharField(max_length=150)
    tipo = models.CharField(max_length=20, choices=TIPOS)
    categoria = models.ForeignKey(Categoria, on_delete=models.CASCADE)
    cantidad = models.IntegerField()
    minimo = models.IntegerField()
    ubicacion = models.CharField(max_length=100, blank=True, null=True)
    fecha_vencimiento = models.DateField(blank=True, null=True)

    def __str__(self):
        return self.nombre

    # 🔔 ALERTA: bajo stock
    def bajo_stock(self):
        return self.cantidad <= self.minimo

    # ⏳ ALERTA: por vencer (7 días)
    def por_vencer(self):
        if self.fecha_vencimiento:
            return (self.fecha_vencimiento - date.today()).days <= 7
        return False


# 📊 Movimientos (entrada/salida)
class Movimiento(models.Model):
    TIPOS = [
        ('entrada', 'Entrada'),
        ('salida', 'Salida'),
    ]

    producto = models.ForeignKey(Producto, on_delete=models.CASCADE)
    tipo = models.CharField(max_length=10, choices=TIPOS)
    cantidad = models.IntegerField()
    fecha = models.DateTimeField(auto_now_add=True)
    observacion = models.TextField(blank=True, null=True)

    def __str__(self):
        return f"{self.tipo} - {self.producto.nombre}"