from rest_framework import serializers
from .models import Empleado


class EmpleadoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Empleado
        fields = ['idEmpleado', 'nombre', 'departamento', 'sueldo']
        read_only_fields = ['idEmpleado']

    def validate_nombre(self, value):
        if not value or not value.strip():
            raise serializers.ValidationError('El nombre es obligatorio.')
        return value.strip()

    def validate_departamento(self, value):
        if not value or not value.strip():
            raise serializers.ValidationError('El departamento es obligatorio.')
        return value.strip()

    def validate_sueldo(self, value):
        if value is None or value <= 0:
            raise serializers.ValidationError('El sueldo debe ser mayor a 0.')
        return value
