import { useState, useEffect, useContext } from 'react';
import { Plus, Eye, Clock, CheckCircle2, XCircle, Search, ChevronDown, FileText } from 'lucide-react';
import Layout from '../components/Layout';
import { UserContext } from '../context/UserContext';

const UsuarioDashboard = () => {
  const { user } = useContext(UserContext);
  const [pedidos, setPedidos] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('todos');
  const [formPedido, setFormPedido] = useState({
    producto: '',
    cantidad: '',
    prioridad: 'media',
    observaciones: ''
  });

  // Mock data - reemplazar con API real
  useEffect(() => {
    const mockPedidos = [
      {
        id: 1,
        codigo: 'PED-2024-001',
        producto: 'Alcohol etílico',
        cantidad: 5,
        solicitante: user?.username || 'Usuario Actual',
        departamento: 'Laboratorio General',
        estado: 'pendiente',
        prioridad: 'alta',
        fecha_solicitud: '2024-04-10',
        fecha_respuesta: null,
        observaciones: ''
      },
      {
        id: 2,
        codigo: 'PED-2024-002',
        producto: 'Ácido clorhídrico',
        cantidad: 2,
        solicitante: user?.username || 'Usuario Actual',
        departamento: 'Laboratorio General',
        estado: 'aprobado',
        prioridad: 'media',
        fecha_solicitud: '2024-04-08',
        fecha_respuesta: '2024-04-09',
        observaciones: 'Aprobado y entregado'
      }
    ];
    setPedidos(mockPedidos);
  }, [user]);

  const handleGuardarPedido = () => {
    if (!formPedido.producto || !formPedido.cantidad) {
      alert('Por favor completa todos los campos');
      return;
    }

    const nuevoPedido = {
      id: Math.max(...pedidos.map(p => p.id), 0) + 1,
      codigo: `PED-2024-${String(Math.max(...pedidos.map(p => p.id), 0) + 1).padStart(3, '0')}`,
      producto: formPedido.producto,
      cantidad: parseInt(formPedido.cantidad),
      solicitante: user?.username || 'Usuario Actual',
      departamento: 'Laboratorio General',
      estado: 'pendiente',
      prioridad: formPedido.prioridad,
      fecha_solicitud: new Date().toISOString().split('T')[0],
      fecha_respuesta: null,
      observaciones: formPedido.observaciones
    };

    setPedidos([...pedidos, nuevoPedido]);
    setFormPedido({
      producto: '',
      cantidad: '',
      prioridad: 'media',
      observaciones: ''
    });
    setShowModal(false);
    alert('✅ Pedido creado exitosamente. Un administrador revisará tu solicitud.');
  };

  const filteredPedidos = pedidos.filter(pedido => {
    const matchesSearch = pedido.producto.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pedido.codigo.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'todos' || pedido.estado === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: pedidos.length,
    pendientes: pedidos.filter(p => p.estado === 'pendiente').length,
    aprobados: pedidos.filter(p => p.estado === 'aprobado').length,
    rechazados: pedidos.filter(p => p.estado === 'rechazado').length
  };

  const getEstadoBadge = (estado) => {
    const styles = {
      pendiente: 'bg-blue-100 text-blue-700 border border-blue-300',
      aprobado: 'bg-emerald-100 text-emerald-700 border border-emerald-300',
      rechazado: 'bg-rose-100 text-rose-700 border border-rose-300'
    };

    const icons = {
      pendiente: '⏳',
      aprobado: '✅',
      rechazado: '❌'
    };

    const labels = {
      pendiente: 'Pendiente',
      aprobado: 'Aprobado',
      rechazado: 'Rechazado'
    };

    return (
      <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${styles[estado]}`}>
        {icons[estado]}
        {labels[estado]}
      </span>
    );
  };

  return (
    <Layout>
      <div>
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-3">
            <div className="p-3 bg-gradient-to-br from-cyan-100 to-blue-50 rounded-xl text-3xl shadow-sm">
              📋
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Mis Pedidos</h1>
              <p className="text-slate-500 text-sm mt-1">Solicita reactivos y productos que necesites</p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {/* Total Pedidos */}
          <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-[0_8px_32px_rgba(34,197,94,0.08)] border border-white/15 p-6 hover:border-cyan-500/40 hover:shadow-xl hover:shadow-cyan-500/20 hover:transform hover:scale-[1.02] transition-all duration-300 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-cyan-500/0 group-hover:from-cyan-500/5 group-hover:to-transparent transition-all duration-300 pointer-events-none"></div>
            <div className="flex items-center justify-between relative z-10">
              <div>
                <p className="text-xs md:text-sm font-semibold text-cyan-600 mb-2 uppercase tracking-wide">Total Pedidos</p>
                <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">{stats.total}</p>
              </div>
              <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-blue-500/10 rounded-xl">
                <FileText className="w-6 h-6 text-cyan-500" />
              </div>
            </div>
            <p className="text-xs text-slate-400 mt-3">Registrados</p>
          </div>

          {/* Pendientes */}
          <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-[0_8px_32px_rgba(34,197,94,0.08)] border border-white/15 p-6 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/20 hover:transform hover:scale-[1.02] transition-all duration-300 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-blue-500/0 group-hover:from-blue-500/5 group-hover:to-transparent transition-all duration-300 pointer-events-none"></div>
            <div className="flex items-center justify-between relative z-10">
              <div>
                <p className="text-xs md:text-sm font-semibold text-blue-600 mb-2 uppercase tracking-wide">Pendientes</p>
                <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">{stats.pendientes}</p>
              </div>
              <div className="p-3 bg-gradient-to-br from-blue-500/20 to-blue-500/10 rounded-xl">
                <Clock className="w-6 h-6 text-blue-500" />
              </div>
            </div>
            <p className="text-xs text-slate-400 mt-3">Por revisar</p>
          </div>

          {/* Aprobados */}
          <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-[0_8px_32px_rgba(34,197,94,0.08)] border border-white/15 p-6 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-500/20 hover:transform hover:scale-[1.02] transition-all duration-300 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 to-emerald-500/0 group-hover:from-emerald-500/5 group-hover:to-transparent transition-all duration-300 pointer-events-none"></div>
            <div className="flex items-center justify-between relative z-10">
              <div>
                <p className="text-xs md:text-sm font-semibold text-emerald-600 mb-2 uppercase tracking-wide">Aprobados</p>
                <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-400 to-teal-600 bg-clip-text text-transparent">{stats.aprobados}</p>
              </div>
              <div className="p-3 bg-gradient-to-br from-emerald-500/20 to-teal-500/10 rounded-xl">
                <CheckCircle2 className="w-6 h-6 text-emerald-500" />
              </div>
            </div>
            <p className="text-xs text-slate-400 mt-3">Aceptados</p>
          </div>

          {/* Rechazados */}
          <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-[0_8px_32px_rgba(34,197,94,0.08)] border border-white/15 p-6 hover:border-rose-500/40 hover:shadow-xl hover:shadow-rose-500/20 hover:transform hover:scale-[1.02] transition-all duration-300 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-rose-500/0 to-rose-500/0 group-hover:from-rose-500/5 group-hover:to-transparent transition-all duration-300 pointer-events-none"></div>
            <div className="flex items-center justify-between relative z-10">
              <div>
                <p className="text-xs md:text-sm font-semibold text-rose-600 mb-2 uppercase tracking-wide">Rechazados</p>
                <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-rose-400 to-red-600 bg-clip-text text-transparent">{stats.rechazados}</p>
              </div>
              <div className="p-3 bg-gradient-to-br from-rose-500/20 to-red-500/10 rounded-xl">
                <XCircle className="w-6 h-6 text-rose-500" />
              </div>
            </div>
            <p className="text-xs text-slate-400 mt-3">Denegados</p>
          </div>
        </div>

        {/* Actions Bar */}
        <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-[0_8px_32px_rgba(34,197,94,0.08)] border border-white/15 p-5 md:p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6">
            <div className="flex-1 max-w-sm">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Buscar pedido..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/50 backdrop-blur-sm border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-transparent text-sm transition-all hover:bg-white/60"
                />
              </div>
            </div>

            <div className="relative w-full sm:w-48">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="appearance-none bg-white/50 backdrop-blur-sm border border-white/20 rounded-lg px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 cursor-pointer text-sm w-full transition-all hover:bg-white/60"
              >
                <option value="todos">Todos los estados</option>
                <option value="pendiente">Pendiente</option>
                <option value="aprobado">Aprobado</option>
                <option value="rechazado">Rechazado</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>

            <button
              onClick={() => setShowModal(true)}
              className="flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white rounded-lg transition-all font-semibold shadow-lg shadow-cyan-500/40 hover:shadow-xl hover:shadow-cyan-500/60 hover:transform hover:-translate-y-0.5 text-sm whitespace-nowrap border border-cyan-400/50"
            >
              <Plus className="w-5 h-5" />
              <span>Nuevo Pedido</span>
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-lg shadow-cyan-500/10 border border-white/15 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-cyan-500/15 via-blue-500/10 to-blue-500/15 backdrop-blur-md border-b border-cyan-500/30">
                <tr>
                  <th className="text-left py-4 px-5 font-bold text-xs uppercase tracking-wider text-cyan-700">Código</th>
                  <th className="text-left py-4 px-5 font-bold text-xs uppercase tracking-wider text-cyan-700">Producto</th>
                  <th className="text-center py-4 px-5 font-bold text-xs uppercase tracking-wider text-cyan-700">Cantidad</th>
                  <th className="text-center py-4 px-5 font-bold text-xs uppercase tracking-wider text-cyan-700">Prioridad</th>
                  <th className="text-left py-4 px-5 font-bold text-xs uppercase tracking-wider text-cyan-700">Solicitud</th>
                  <th className="text-center py-4 px-5 font-bold text-xs uppercase tracking-wider text-cyan-700">Estado</th>
                  <th className="text-center py-4 px-5 font-bold text-xs uppercase tracking-wider text-cyan-700">Ver</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cyan-500/10">
                {filteredPedidos.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="py-16 text-center">
                      <div className="flex flex-col items-center justify-center gap-3">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-200/30 to-blue-200/20 flex items-center justify-center text-3xl">
                          📋
                        </div>
                        <div>
                          <p className="font-semibold text-slate-700 text-sm">No hay pedidos</p>
                          <p className="text-xs text-slate-500 mt-1">Crea tu primer pedido para solicitar reactivos</p>
                        </div>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredPedidos.map((pedido) => (
                    <tr key={pedido.id} className="group hover:bg-cyan-500/5 transition-all duration-200 border-b border-cyan-500/10 hover:border-cyan-500/30 last:border-b-0">
                      <td className="py-5 px-5">
                        <p className="font-bold text-slate-900 text-sm">{pedido.codigo}</p>
                      </td>
                      <td className="py-5 px-5">
                        <p className="font-semibold text-slate-700 text-sm">{pedido.producto}</p>
                      </td>
                      <td className="py-5 px-5 text-center">
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg font-bold text-sm bg-blue-100 text-blue-700">
                          {pedido.cantidad}
                        </span>
                      </td>
                      <td className="py-5 px-5 text-center">
                        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold border ${pedido.prioridad === 'alta' ? 'bg-rose-100 text-rose-700 border-rose-300' : pedido.prioridad === 'media' ? 'bg-amber-100 text-amber-700 border-amber-300' : 'bg-emerald-100 text-emerald-700 border-emerald-300'}`}>
                          {pedido.prioridad}
                        </span>
                      </td>
                      <td className="py-5 px-5 text-sm text-slate-600">{pedido.fecha_solicitud}</td>
                      <td className="py-5 px-5 text-center">{getEstadoBadge(pedido.estado)}</td>
                      <td className="py-5 px-5 text-center">
                        <button
                          title="Ver detalles"
                          className="p-2 text-cyan-600 hover:bg-cyan-50 rounded-lg transition-colors hover:text-cyan-700"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal para crear pedido */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xl flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-gradient-to-br from-white/95 to-white/90 backdrop-blur-2xl rounded-2xl shadow-2xl shadow-cyan-500/20 max-w-lg w-full max-h-[90vh] overflow-y-auto animate-in zoom-in duration-300 border border-white/20">
            <div className="p-6 md:p-8 border-b border-cyan-500/20 bg-gradient-to-r from-cyan-50/50 to-blue-50/50 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg text-white shadow-lg shadow-cyan-500/40">
                  <Plus className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                    Nuevo Pedido
                  </h2>
                  <p className="text-xs md:text-sm text-slate-500 mt-0.5">Solicita los reactivos que necesitas</p>
                </div>
              </div>
            </div>
            <div className="p-6 md:p-8 space-y-5">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2.5 uppercase tracking-wide">Producto</label>
                <select
                  value={formPedido.producto}
                  onChange={(e) => setFormPedido({ ...formPedido, producto: e.target.value })}
                  className="w-full border border-slate-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-sm transition-all bg-slate-50 hover:bg-white"
                >
                  <option value="">Selecciona un producto</option>
                  <option value="Alcohol etílico">Alcohol etílico</option>
                  <option value="Ácido clorhídrico">Ácido clorhídrico</option>
                  <option value="Guantes nitrilo">Guantes nitrilo</option>
                  <option value="Metanol">Metanol</option>
                  <option value="Pipetas 10ml">Pipetas 10ml</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2.5 uppercase tracking-wide">Cantidad</label>
                  <input
                    type="number"
                    value={formPedido.cantidad}
                    onChange={(e) => setFormPedido({ ...formPedido, cantidad: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-sm transition-all bg-slate-50 hover:bg-white"
                    placeholder="0"
                    min="1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2.5 uppercase tracking-wide">Prioridad</label>
                  <select
                    value={formPedido.prioridad}
                    onChange={(e) => setFormPedido({ ...formPedido, prioridad: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-sm transition-all bg-slate-50 hover:bg-white"
                  >
                    <option value="baja">Baja</option>
                    <option value="media">Media</option>
                    <option value="alta">Alta</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2.5 uppercase tracking-wide">Observaciones</label>
                <textarea
                  value={formPedido.observaciones}
                  onChange={(e) => setFormPedido({ ...formPedido, observaciones: e.target.value })}
                  className="w-full border border-slate-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-sm transition-all bg-slate-50 hover:bg-white resize-none"
                  placeholder="Detalles adicionales (opcional)"
                  rows="3"
                />
              </div>
            </div>
            <div className="p-6 md:p-8 border-t border-slate-100 bg-slate-50 rounded-b-2xl flex gap-3 justify-end">
              <button
                onClick={() => {
                  setShowModal(false);
                  setFormPedido({
                    producto: '',
                    cantidad: '',
                    prioridad: 'media',
                    observaciones: ''
                  });
                }}
                className="px-6 py-3 text-slate-700 hover:bg-slate-200 rounded-lg transition-all font-semibold text-sm hover:text-slate-900"
              >
                Cancelar
              </button>
              <button
                onClick={handleGuardarPedido}
                className="px-6 py-3 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg transition-all font-semibold shadow-md hover:shadow-lg text-sm"
              >
                Crear Pedido
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default UsuarioDashboard;
