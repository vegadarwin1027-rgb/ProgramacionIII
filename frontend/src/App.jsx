import React, { useEffect, useState } from 'react';
import './index.css';

const API_BASE = 'http://localhost:8000/api/empleados/';

function App() {
  const [empleados, setEmpleados] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ nombre: '', departamento: '', sueldo: '' });
  const [editingId, setEditingId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [alert, setAlert] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  // Traer empleados al montar el componente
  useEffect(() => {
    fetchEmpleados();
  }, []);

  // Limpiar alerta después de 4 segundos
  useEffect(() => {
    if (alert) {
      const timer = setTimeout(() => setAlert(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [alert]);

  // Obtener todos los empleados
  async function fetchEmpleados() {
    setLoading(true);
    try {
      const res = await fetch(API_BASE);
      if (!res.ok) throw new Error('Error al obtener empleados');
      const data = await res.json();
      setEmpleados(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setAlert({ type: 'error', message: 'Error al cargar los empleados' });
    } finally {
      setLoading(false);
    }
  }

  // Guardar o actualizar empleado
  async function handleSubmit(e) {
    e.preventDefault();

    // Validaciones
    if (!form.nombre.trim()) {
      setAlert({ type: 'error', message: 'El nombre es obligatorio' });
      return;
    }
    if (!form.departamento.trim()) {
      setAlert({ type: 'error', message: 'El departamento es obligatorio' });
      return;
    }
    if (!form.sueldo || parseFloat(form.sueldo) <= 0) {
      setAlert({ type: 'error', message: 'El sueldo debe ser mayor a 0' });
      return;
    }

    try {
      const payload = {
        nombre: form.nombre.trim(),
        departamento: form.departamento.trim(),
        sueldo: parseFloat(form.sueldo),
      };

      let url = API_BASE;
      let method = 'POST';

      if (editingId) {
        url = `${API_BASE}${editingId}/`;
        method = 'PUT';
      }

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(JSON.stringify(error));
      }

      const message = editingId ? 'Empleado actualizado' : 'Empleado creado';
      setAlert({ type: 'success', message });
      setForm({ nombre: '', departamento: '', sueldo: '' });
      setEditingId(null);
      setShowModal(false);
      fetchEmpleados();
    } catch (err) {
      console.error(err);
      setAlert({ type: 'error', message: 'Error al guardar empleado' });
    }
  }

  // Editar empleado
  function handleEdit(empleado) {
    setForm({
      nombre: empleado.nombre,
      departamento: empleado.departamento,
      sueldo: empleado.sueldo,
    });
    setEditingId(empleado.idEmpleado);
    setShowModal(true);
  }

  // Preparar para eliminar
  function handleDeleteConfirm(id) {
    setDeleteConfirm(id);
  }

  // Eliminar empleado
  async function handleDelete(id) {
    try {
      const res = await fetch(`${API_BASE}${id}/`, {
        method: 'DELETE',
      });

      if (!res.ok) throw new Error('Error al eliminar');

      setAlert({ type: 'success', message: 'Empleado eliminado' });
      setDeleteConfirm(null);
      fetchEmpleados();
    } catch (err) {
      console.error(err);
      setAlert({ type: 'error', message: 'Error al eliminar empleado' });
    }
  }

  // Nuevo empleado
  function handleNewEmployee() {
    setForm({ nombre: '', departamento: '', sueldo: '' });
    setEditingId(null);
    setShowModal(true);
  }

  // Cerrar modal
  function handleCloseModal() {
    setShowModal(false);
    setForm({ nombre: '', departamento: '', sueldo: '' });
    setEditingId(null);
  }

  const totalEmpleados = empleados.length;
  const totalSalarios = empleados.reduce((sum, e) => sum + parseFloat(e.sueldo || 0), 0);
  const promediSalarios = totalEmpleados > 0 ? totalSalarios / totalEmpleados : 0;

  return (
    <div className="app-container">
      {/* Header */}
      <div className="header">
        <h1>👥 Gestión de Empleados</h1>
        <p>Sistema de Recursos Humanos - Crear, Actualizar, Leer y Eliminar Empleados</p>
      </div>

      {/* Alertas */}
      {alert && (
        <div className={`alert alert-${alert.type}`}>
          <span>{alert.type === 'success' ? '✓' : alert.type === 'error' ? '✕' : 'ℹ'}</span>
          <span>{alert.message}</span>
        </div>
      )}

      {/* Estadísticas */}
      <div className="stats-bar">
        <div className="stat-card">
          <div className="stat-value">{totalEmpleados}</div>
          <div className="stat-label">Total de Empleados</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">${totalSalarios.toFixed(2)}</div>
          <div className="stat-label">Total en Salarios</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">${promediSalarios.toFixed(2)}</div>
          <div className="stat-label">Promedio de Salario</div>
        </div>
      </div>

      {/* Formulario */}
      {!showModal && (
        <div className="form-section">
          <h2>➕ Nuevo Empleado</h2>
          <div className="button-group">
            <button className="btn-primary" onClick={handleNewEmployee}>
              ➕ Crear Nuevo Empleado
            </button>
          </div>
        </div>
      )}

      {/* Modal de Formulario */}
      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{editingId ? '✏️ Editar Empleado' : '➕ Nuevo Empleado'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-grid modal-content">
                <div className="form-group">
                  <label htmlFor="nombre">Nombre *</label>
                  <input
                    id="nombre"
                    type="text"
                    placeholder="Ej: Juan Pérez"
                    value={form.nombre}
                    onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="departamento">Departamento *</label>
                  <input
                    id="departamento"
                    type="text"
                    placeholder="Ej: Ventas"
                    value={form.departamento}
                    onChange={(e) => setForm({ ...form, departamento: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="sueldo">Sueldo ($) *</label>
                  <input
                    id="sueldo"
                    type="number"
                    placeholder="Ej: 2500.50"
                    step="0.01"
                    min="0"
                    value={form.sueldo}
                    onChange={(e) => setForm({ ...form, sueldo: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={handleCloseModal}>
                  ✕ Cancelar
                </button>
                <button type="submit" className="btn-primary">
                  ✓ {editingId ? 'Actualizar' : 'Guardar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal de Confirmación de Eliminación */}
      {deleteConfirm && (
        <div className="modal-overlay" onClick={() => setDeleteConfirm(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>⚠️ Confirmar Eliminación</h2>
            <div className="modal-content">
              <p style={{ marginBottom: '20px', color: '#6b7280' }}>
                ¿Estás seguro de que deseas eliminar este empleado? Esta acción no se puede deshacer.
              </p>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setDeleteConfirm(null)}>
                ✕ Cancelar
              </button>
              <button className="btn-danger" onClick={() => handleDelete(deleteConfirm)}>
                🗑️ Eliminar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tabla de Empleados */}
      <div className="table-section">
        <h2>📋 Lista de Empleados</h2>

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>Cargando empleados...</p>
          </div>
        ) : empleados.length === 0 ? (
          <div className="empty-state">
            <h3>📭 No hay empleados registrados</h3>
            <p>Crea el primer empleado para comenzar</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Departamento</th>
                  <th>Sueldo</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {empleados.map((emp) => (
                  <tr key={emp.idEmpleado}>
                    <td>
                      <strong>#{emp.idEmpleado}</strong>
                    </td>
                    <td>{emp.nombre}</td>
                    <td>{emp.departamento}</td>
                    <td>
                      <strong>${parseFloat(emp.sueldo).toFixed(2)}</strong>
                    </td>
                    <td>
                      <div className="table-actions">
                        <button
                          className="btn-warning"
                          onClick={() => handleEdit(emp)}
                          title="Editar empleado"
                        >
                          ✏️ Editar
                        </button>
                        <button
                          className="btn-danger"
                          onClick={() => handleDeleteConfirm(emp.idEmpleado)}
                          title="Eliminar empleado"
                        >
                          🗑️ Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
