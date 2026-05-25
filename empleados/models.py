from django.db import models
from django.core.validators import MinValueValidator


class Empleado(models.Model):
    idEmpleado = models.AutoField(primary_key=True, db_column='idEmpleado')
    nombre = models.CharField(max_length=150)
    departamento = models.CharField(max_length=150)
    sueldo = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        validators=[MinValueValidator(0.01)],
    )

    class Meta:
        db_table = 'empleado'
        ordering = ['idEmpleado']
        verbose_name = 'Empleado'
        verbose_name_plural = 'Empleados'

    def __str__(self):
        return f'{self.idEmpleado} - {self.nombre} ({self.departamento})'
