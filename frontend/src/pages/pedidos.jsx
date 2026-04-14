import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';

const Pedidos = () => {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('todos');
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const mockData = [
      { 
        id: 1, 
        codigo: 'PED-2024-001',
        producto: 'Alcohol etílico', 
        cantidad: 10, 
        solicitante: 'Dr. García',
        departamento: 'Laboratorio A',
        estado: 'pendiente',
        prioridad: 'alta',
        fecha_solicitud: '2024-04-14',
        fecha_entrega: null,
        observaciones: 'Urgente para experimento de mañana'
      },
      { 
        id: 2, 
        codigo: 'PED-2024-002',
        producto: 'Guantes nitrilo', 
        cantidad: 5, 
        solicitante: 'Dra. López',
        departamento: 'Laboratorio B',
        estado: 'aprobado',
        prioridad: 'media',
        fecha_solicitud: '2024-04-13',
        fecha_entrega: '2024-04-15',
        observaciones: ''
      },
      { 
        id: 3, 
        codigo: 'PED-2024-003',
        producto: 'Metanol', 
        cantidad: 2, 
        solicitante: 'Ing. Martínez',
        departamento: 'Química Orgánica',
        estado: 'entregado',
        prioridad: 'baja',
        fecha_solicitud: '2024-04-10',
        fecha_entrega: '2024-04-12',
        observaciones: ''
      },
      { 
        id: 4, 
        codigo: 'PED-2024-004',
        producto: 'Ácido sulfúrico', 
        cantidad: 1, 
        solicitante: 'Dr. Hernández',
        departamento: 'Laboratorio A',
        estado: 'rechazado',
        prioridad: 'alta',
        fecha_solicitud: '2024-04-14',
        fecha_entrega: null,
        observaciones: 'Stock insuficiente'
      },
    ];
    setPedidos(mockData);
    setLoading(false);
  }, []);

  const getEstadoBadge = (estado) => {
    const styles = {
      pendiente: 'bg-amber-100 text-amber-700 border-amber-200',
      aprobado: 'bg-blue-100 text-blue-700 border-blue-200',
      entregado: 'bg-emerald-100 text-emerald-700 border-emerald-200',
      rechazado: 'bg-rose-100 text-rose-700 border-rose-200'
    };

    const icons = {
      pendiente: '⏳',
      aprobado: '✅',
      entregado: '📦',
      rechazado: '❌'
    };

    const labels = {
      pendiente: 'Pendiente',
      aprobado: 'Aprobado',
      entregado: 'Entregado',
      rechazado: 'Rechazado'
    };

    return (
      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${styles[estado]}`}>
        {icons[estado]}
        {labels[estado]}
      </span>
    );
  };

  const getPrioridadBadge = (prioridad) => {
    const styles = {
      alta: 'bg-rose-100 text-rose-700',
      media: 'bg-amber-100 text-amber-700',
      baja: 'bg-slate-100 text-slate-600'
    };

    return (
      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${styles[prioridad]}`}>
        {prioridad.charAt(0).toUpperCase() + prioridad.slice(1)}
      </span>
    );
  };

  const filteredPedidos = pedidos.filter(pedido => {
    const matchesSearch = pedido.producto.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pedido.solicitante.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pedido.codigo.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'todos' || pedido.estado === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: pedidos.length,
    pendientes: pedidos.filter(p => p.estado === 'pendiente').length,
    aprobados: pedidos.filter(p => p.estado === 'aprobado').length,
    entregados: pedidos.filter(p => p.estado === 'entregado').length
  };

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />
      
      <main className="flex-1 overflow-auto">
        <div className="p-8 max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-violet-100 rounded-lg text-2xl">
                🛒
              </div>
              <h1 className="text-3xl font-bold text-slate-800">Gestión de Pedidos</h1>
            </div>
            <p className="text-slate-500 ml-14">Administra las solicitudes de materiales y reactivos</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 border-l-4 border-l-violet-500">
              <p className="text-sm font-medium text-slate-500 mb-1">Total Pedidos</p>
              <p className="text-2xl font-bold text-slate-800">{stats.total}</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 border-l-4 border-l-amber-500">
              <p className="text-sm font-medium text-slate-500 mb-1">Pendientes</p>
              <p className="text-2xl font-bold text-amber-600">{stats.pendientes}</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 border-l-4 border-l-blue-500">
              <p className="text-sm font-medium text-slate-500 mb-1">Aprobados</p>
              <p className="text-2xl font-bold text-blue-600">{stats.aprobados}</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 border-l-4 border-l-emerald-500">
              <p className="text-sm font-medium text-slate-500 mb-1">Entregados</p>
              <p className="text-2xl font-bold text-emerald-600">{stats.entregados}</p>
            </div>
          </div>

          {/* Actions Bar */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 mb-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex flex-col md:flex-row gap-3 flex-1">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Buscar por código, producto o solicitante..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                  />
                </div>
                
                <div className="relative">
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="appearance-none bg-white border border-slate-200 rounded-lg px-4 py-2.5 pr-10 focus:outline-none focus:ring-2 focus:ring-violet-500 cursor-pointer"
                  >
                    <option value="todos">Todos los estados</option>
                    <option value="pendiente">Pendientes</option>
                    <option value="aprobado">Aprobados</option>
                    <option value="entregado">Entregados</option>
                    <option value="rechazado">Rechazados</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>

              <button 
                onClick={() => setShowModal(true)}
                className="flex items-center gap-2 px-4 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-lg transition-colors font-medium shadow-sm"
              >
                <Plus className="w-4 h-4" />
                Nuevo Pedido
              </button>
            </div>
          </div>

          {/* Pedidos Table */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-800 text-white">
                  <tr>
                    <th className="text-left py-4 px-6 font-semibold text-sm">Código</th>
                    <th className="text-left py-4 px-6 font-semibold text-sm">Producto</th>
                    <th className="text-center py-4 px-6 font-semibold text-sm">Cantidad</th>
                    <th className="text-left py-4 px-6 font-semibold text-sm">Solicitante</th>
                    <th className="text-center py-4 px-6 font-semibold text-sm">Prioridad</th>
                    <th className="text-center py-4 px-6 font-semibold text-sm">Estado</th>
                    <th className="text-center py-4 px-6 font-semibold text-sm">Fecha</th>
                    <th className="text-center py-4 px-6 font-semibold text-sm">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {loading ? (
                    <tr>
                      <td colSpan="8" className="py-12 text-center text-slate-500">
                        <div className="flex justify-center items-center gap-2">
                          <div className="w-2 h-2 bg-violet-600 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-violet-600 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                          <div className="w-2 h-2 bg-violet-600 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                        </div>
                      </td>
                    </tr>
                  ) : filteredPedidos.length === 0 ? (
                    <tr>
                      <td colSpan="8" className="py-12 text-center text-slate-500">
                        <ShoppingCart className="w-12 h-12 mx-auto mb-3 text-slate-300" />
                        <p>No se encontraron pedidos</p>
                      </td>
                    </tr>
                  ) : (
                    filteredPedidos.map((pedido) => (
                      <tr key={pedido.id} className="hover:bg-slate-50 transition-colors">
                        <td className="py-4 px-6">
                          <span className="font-mono text-sm font-medium text-slate-600 bg-slate-100 px-2 py-1 rounded">
                            {pedido.codigo}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <p className="font-semibold text-slate-800">{pedido.producto}</p>
                          <p className="text-xs text-slate-400">{pedido.departamento}</p>
                        </td>
                        <td className="py-4 px-6 text-center font-semibold text-slate-700">{pedido.cantidad}</td>
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-violet-100 flex items-center justify-center">
                              <User className="w-4 h-4 text-violet-600" />
                            </div>
                            <span className="text-sm text-slate-700">{pedido.solicitante}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-center">{getPrioridadBadge(pedido.prioridad)}</td>
                        <td className="py-4 px-6 text-center">{getEstadoBadge(pedido.estado)}</td>
                        <td className="py-4 px-6 text-center">
                          <div className="flex flex-col items-center text-xs text-slate-500">
                            <span>Solicitud:</span>
                            <span className="font-medium text-slate-700">{pedido.fecha_solicitud}</span>
                            {pedido.fecha_entrega && (
                              <>
                                <span className="mt-1">Entrega:</span>
                                <span className="font-medium text-emerald-600">{pedido.fecha_entrega}</span>
                              </>
                            )}
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center justify-center gap-2">
                            <button className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors" title="Ver detalles">
                              <Eye className="w-4 h-4" />
                            </button>
                            {pedido.estado === 'pendiente' && (
                              <>
                                <button className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors" title="Aprobar">
                                  <CheckCircle2 className="w-4 h-4" />
                                </button>
                                <button className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors" title="Rechazar">
                                  <XCircle className="w-4 h-4" />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>

      {/* Modal Nuevo Pedido */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full">
            <div className="p-6 border-b border-slate-100">
              <h2 className="text-xl font-bold text-slate-800">Nuevo Pedido</h2>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Producto</label>
                <select className="w-full border border-slate-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-violet-500">
                  <option>Seleccionar producto...</option>
                  <option>Alcohol etílico</option>
                  <option>Ácido clorhídrico</option>
                  <option>Guantes nitrilo</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Cantidad</label>
                  <input type="number" className="w-full border border-slate-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-violet-500" placeholder="0" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Prioridad</label>
                  <select className="w-full border border-slate-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-violet-500">
                    <option value="baja">Baja</option>
                    <option value="media">Media</option>
                    <option value="alta">Alta</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Observaciones</label>
                <textarea className="w-full border border-slate-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-violet-500 h-24 resize-none" placeholder="Detalles adicionales..."></textarea>
              </div>
            </div>
            <div className="p-6 border-t border-slate-100 flex gap-3 justify-end">
              <button 
                onClick={() => setShowModal(false)}
                className="px-4 py-2.5 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors font-medium"
              >
                Cancelar
              </button>
              <button 
                onClick={() => setShowModal(false)}
                className="px-4 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-lg transition-colors font-medium"
              >
                Crear pedido
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Pedidos;