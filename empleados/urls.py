from django.urls import path
from .views import EmpleadoListCreateAPIView, EmpleadoDetailAPIView

urlpatterns = [
    path('empleados/', EmpleadoListCreateAPIView.as_view(), name='empleado-list-create'),
    path('empleados/<int:idEmpleado>/', EmpleadoDetailAPIView.as_view(), name='empleado-detail'),
]
