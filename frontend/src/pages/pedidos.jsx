import { useState, useEffect } from 'react';
import { Search, ChevronDown, Plus, User, Eye, CheckCircle2, XCircle, ShoppingCart, Clock, AlertCircle } from 'lucide-react';
import Layout from '../components/Layout';

const Pedidos = () => {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('todos');
  const [showModal, setShowModal] = useState(false);
  
  // Formulario para nuevo pedido
  const [formPedido, setFormPedido] = useState({
    producto: '',
    cantidad: '',
    prioridad: 'media',
    observaciones: ''
  });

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
      pendiente: 'bg-amber-100 text-amber-700 border border-amber-300',
      aprobado: 'bg-blue-100 text-blue-700 border border-blue-300',
      entregado: 'bg-emerald-100 text-emerald-700 border border-emerald-300',
      rechazado: 'bg-rose-100 text-rose-700 border border-rose-300'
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
      <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${styles[estado]}`}>
        {icons[estado]}
        {labels[estado]}
      </span>
    );
  };

  const getPrioridadBadge = (prioridad) => {
    const styles = {
      alta: 'bg-rose-100 text-rose-700 border border-rose-300',
      media: 'bg-amber-100 text-amber-700 border border-amber-300',
      baja: 'bg-slate-100 text-slate-700 border border-slate-300'
    };

    const icons = {
      alta: '🔴',
      media: '🟡',
      baja: '🟢'
    };

    return (
      <span className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-bold ${styles[prioridad]}`}>
        {icons[prioridad]}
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

  // 🎯 FUNCIONES PARA MANEJAR PEDIDOS
  const handleGuardarPedido = () => {
    if (!formPedido.producto || !formPedido.cantidad) {
      alert('Por favor completa todos los campos');
      return;
    }

    // Crear nuevo pedido
    const nuevoPedido = {
      id: Math.max(...pedidos.map(p => p.id), 0) + 1,
      codigo: `PED-2024-${String(Math.max(...pedidos.map(p => p.id), 0) + 1).padStart(3, '0')}`,
      producto: formPedido.producto,
      cantidad: parseInt(formPedido.cantidad),
      solicitante: 'Usuario Actual',
      departamento: 'Laboratorio General',
      estado: 'pendiente',
      prioridad: formPedido.prioridad,
      fecha_solicitud: new Date().toISOString().split('T')[0],
      fecha_entrega: null,
      observaciones: formPedido.observaciones
    };

    setPedidos([...pedidos, nuevoPedido]);
    
    // Limpiar formulario y cerrar modal
    setFormPedido({
      producto: '',
      cantidad: '',
      prioridad: 'media',
      observaciones: ''
    });
    setShowModal(false);
    alert('✅ Pedido creado exitosamente');
  };

  const handleAprobarPedido = (id) => {
    setPedidos(pedidos.map(p => 
      p.id === id ? { ...p, estado: 'aprobado', fecha_entrega: new Date().toISOString().split('T')[0] } : p
    ));
    alert('✅ Pedido aprobado');
  };

  const handleRechazarPedido = (id) => {
    const motivo = prompt('¿Cuál es el motivo del rechazo?');
    if (motivo !== null) {
      setPedidos(pedidos.map(p => 
        p.id === id ? { ...p, estado: 'rechazado', observaciones: motivo } : p
      ));
      alert('❌ Pedido rechazado');
    }
  };

  const stats = {
    total: pedidos.length,
    pendientes: pedidos.filter(p => p.estado === 'pendiente').length,
    aprobados: pedidos.filter(p => p.estado === 'aprobado').length,
    entregados: pedidos.filter(p => p.estado === 'entregado').length
  };

  return (
    <Layout>
      <div>
          {/* Header */}
          <div className="mb-10">
            <div className="flex items-center gap-4 mb-3">
              <div className="p-3 bg-gradient-to-br from-violet-100 to-violet-50 rounded-xl text-3xl shadow-sm">
                🛒
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Gestión de Pedidos</h1>
                <p className="text-slate-500 text-sm mt-1">Administra las solicitudes de materiales y reactivos de laboratorio</p>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {/* Total Pedidos */}
            <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-[0_8px_32px_rgba(34,197,94,0.08)] border border-white/15 p-6 hover:border-teal-500/40 hover:shadow-xl hover:shadow-teal-500/20 hover:transform hover:scale-[1.02] transition-all duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500/0 to-teal-500/0 group-hover:from-teal-500/5 group-hover:to-transparent transition-all duration-300 pointer-events-none"></div>
              <div className="flex items-center justify-between relative z-10">
                <div>
                  <p className="text-xs md:text-sm font-semibold text-teal-600 mb-2 uppercase tracking-wide">Total Pedidos</p>
                  <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-teal-400 to-cyan-600 bg-clip-text text-transparent">{stats.total}</p>
                </div>
                <div className="p-3 bg-gradient-to-br from-teal-500/20 to-cyan-500/10 rounded-xl">
                  <ShoppingCart className="w-6 h-6 text-teal-500" />
                </div>
              </div>
              <p className="text-xs text-slate-400 mt-3">En el sistema</p>
            </div>
            {/* Pendientes */}
            <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-[0_8px_32px_rgba(34,197,94,0.08)] border border-white/15 p-6 hover:border-amber-500/40 hover:shadow-xl hover:shadow-amber-500/20 hover:transform hover:scale-[1.02] transition-all duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/0 to-amber-500/0 group-hover:from-amber-500/5 group-hover:to-transparent transition-all duration-300 pointer-events-none"></div>
              <div className="flex items-center justify-between relative z-10">
                <div>
                  <p className="text-xs md:text-sm font-semibold text-amber-600 mb-2 uppercase tracking-wide">Pendientes</p>
                  <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-amber-400 to-orange-600 bg-clip-text text-transparent">{stats.pendientes}</p>
                </div>
                <div className="p-3 bg-gradient-to-br from-amber-500/20 to-orange-500/10 rounded-xl">
                  <Clock className="w-6 h-6 text-amber-500" />
                </div>
              </div>
              <p className="text-xs text-slate-400 mt-3">Esperando aprobación</p>
            </div>
            {/* Aprobados */}
            <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-[0_8px_32px_rgba(34,197,94,0.08)] border border-white/15 p-6 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/20 hover:transform hover:scale-[1.02] transition-all duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-blue-500/0 group-hover:from-blue-500/5 group-hover:to-transparent transition-all duration-300 pointer-events-none"></div>
              <div className="flex items-center justify-between relative z-10">
                <div>
                  <p className="text-xs md:text-sm font-semibold text-blue-600 mb-2 uppercase tracking-wide">Aprobados</p>
                  <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">{stats.aprobados}</p>
                </div>
                <div className="p-3 bg-gradient-to-br from-blue-500/20 to-blue-500/10 rounded-xl">
                  <CheckCircle2 className="w-6 h-6 text-blue-500" />
                </div>
              </div>
              <p className="text-xs text-slate-400 mt-3">Listos para enviar</p>
            </div>
            {/* Entregados */}
            <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-[0_8px_32px_rgba(34,197,94,0.08)] border border-white/15 p-6 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-500/20 hover:transform hover:scale-[1.02] transition-all duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 to-emerald-500/0 group-hover:from-emerald-500/5 group-hover:to-transparent transition-all duration-300 pointer-events-none"></div>
              <div className="flex items-center justify-between relative z-10">
                <div>
                  <p className="text-xs md:text-sm font-semibold text-emerald-600 mb-2 uppercase tracking-wide">Entregados</p>
                  <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-400 to-teal-600 bg-clip-text text-transparent">{stats.entregados}</p>
                </div>
                <div className="p-3 bg-gradient-to-br from-emerald-500/20 to-teal-500/10 rounded-xl">
                  <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                </div>
              </div>
              <p className="text-xs text-slate-400 mt-3">Completados</p>
            </div>
          </div>

          {/* Actions Bar */}
          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-[0_8px_32px_rgba(34,197,94,0.08)] border border-white/15 p-5 md:p-6 mb-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6">
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4 flex-1">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Buscar código, producto..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white/50 backdrop-blur-sm border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400/50 focus:border-transparent text-sm transition-all hover:bg-white/60"
                  />
                </div>
                
                <div className="relative w-full sm:w-44">
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="appearance-none bg-white/50 backdrop-blur-sm border border-white/20 rounded-lg px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-teal-400/50 cursor-pointer text-sm w-full transition-all hover:bg-white/60"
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
                className="flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white rounded-lg transition-all font-semibold shadow-lg shadow-teal-500/40 hover:shadow-xl hover:shadow-teal-500/60 hover:transform hover:-translate-y-0.5 text-sm whitespace-nowrap border border-teal-400/50"
              >
                <Plus className="w-5 h-5" />
                <span>Nuevo</span>
              </button>
            </div>
          </div>

          {/* Pedidos Table */}
          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-lg shadow-teal-500/10 border border-white/15 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-teal-500/15 via-cyan-500/10 to-blue-500/15 backdrop-blur-md border-b border-teal-500/30">
                  <tr>
                    <th className="text-left py-4 px-5 font-bold text-xs uppercase tracking-wider text-teal-700">Código</th>
                    <th className="text-left py-4 px-5 font-bold text-xs uppercase tracking-wider text-teal-700">Producto</th>
                    <th className="text-center py-4 px-5 font-bold text-xs uppercase tracking-wider text-teal-700">Cant.</th>
                    <th className="text-left py-4 px-5 font-bold text-xs uppercase tracking-wider text-teal-700">Solicitante</th>
                    <th className="text-center py-4 px-5 font-bold text-xs uppercase tracking-wider text-teal-700">Prioridad</th>
                    <th className="text-center py-4 px-5 font-bold text-xs uppercase tracking-wider text-teal-700">Estado</th>
                    <th className="text-center py-4 px-5 font-bold text-xs uppercase tracking-wider text-teal-700">Fechas</th>
                    <th className="text-center py-4 px-5 font-bold text-xs uppercase tracking-wider text-teal-700">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-teal-500/10">
                  {loading ? (
                    <tr>
                      <td colSpan="8" className="py-16 text-center text-slate-500">
                        <div className="flex justify-center items-center gap-2">
                          <div className="w-2.5 h-2.5 bg-teal-500 rounded-full animate-bounce"></div>
                          <div className="w-2.5 h-2.5 bg-teal-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                          <div className="w-2.5 h-2.5 bg-teal-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                        </div>
                      </td>
                    </tr>
                  ) : filteredPedidos.length === 0 ? (
                    <tr>
                      <td colSpan="8" className="py-16 text-center">
                        <div className="flex flex-col items-center justify-center gap-3">
                          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-teal-200/30 to-cyan-200/20 flex items-center justify-center">
                            <ShoppingCart className="w-8 h-8 text-slate-400" />
                          </div>
                          <div>
                            <p className="font-semibold text-slate-700 text-sm">No se encontraron pedidos</p>
                            <p className="text-xs text-slate-500 mt-1">Intenta ajustar los filtros de búsqueda</p>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredPedidos.map((pedido) => (
                      <tr key={pedido.id} className="group hover:bg-teal-500/5 transition-all duration-200 border-b border-teal-500/10 hover:border-teal-500/30 last:border-b-0">
                        <td className="py-5 px-5">
                          <span className="font-mono text-xs font-bold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-md">
                            {pedido.codigo}
                          </span>
                        </td>
                        <td className="py-5 px-5">
                          <p className="font-bold text-slate-900 text-sm">{pedido.producto}</p>
                          <p className="text-xs text-slate-500 mt-0.5">{pedido.departamento}</p>
                        </td>
                        <td className="py-5 px-5 text-center">
                          <span className="inline-flex items-center justify-center w-8 h-8 bg-violet-100 text-violet-700 rounded-lg font-bold text-sm">
                            {pedido.cantidad}
                          </span>
                        </td>
                        <td className="py-5 px-5">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-100 to-violet-50 flex items-center justify-center flex-shrink-0">
                              <User className="w-4 h-4 text-violet-600" />
                            </div>
                            <span className="text-sm text-slate-700 font-medium">{pedido.solicitante}</span>
                          </div>
                        </td>
                        <td className="py-5 px-5 text-center">{getPrioridadBadge(pedido.prioridad)}</td>
                        <td className="py-5 px-5 text-center">{getEstadoBadge(pedido.estado)}</td>
                        <td className="py-5 px-5 text-center">
                          <div className="flex flex-col items-center gap-2 text-xs">
                            <div className="flex flex-col items-center">
                              <span className="text-slate-500 font-medium">Solicitud</span>
                              <span className="font-bold text-slate-700 text-xs">{pedido.fecha_solicitud}</span>
                            </div>
                            {pedido.fecha_entrega && (
                              <div className="flex flex-col items-center border-t border-slate-200 pt-1 mt-1 w-full">
                                <span className="text-slate-500 font-medium">Entrega</span>
                                <span className="font-bold text-emerald-600 text-xs">{pedido.fecha_entrega}</span>
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="py-5 px-5">
                          <div className="flex items-center justify-center gap-1.5">
                            <button className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors hover:text-slate-900" title="Ver detalles">
                              <Eye className="w-4 h-4" />
                            </button>
                            {pedido.estado === 'pendiente' && (
                              <>
                                <button 
                                  onClick={() => handleAprobarPedido(pedido.id)}
                                  className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors hover:text-emerald-700 hover:shadow-lg hover:shadow-emerald-500/30" 
                                  title="Aprobar">
                                  <CheckCircle2 className="w-4 h-4" />
                                </button>
                                <button 
                                  onClick={() => handleRechazarPedido(pedido.id)}
                                  className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors hover:text-rose-700 hover:shadow-lg hover:shadow-rose-500/30" 
                                  title="Rechazar">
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

      {/* Modal Nuevo Pedido */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xl flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-gradient-to-br from-white/95 to-white/90 backdrop-blur-2xl rounded-2xl shadow-2xl shadow-teal-500/20 max-w-lg w-full animate-in zoom-in duration-300 border border-white/20">
            <div className="p-6 md:p-8 border-b border-teal-500/20 bg-gradient-to-r from-teal-50/50 to-cyan-50/50 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-lg text-white shadow-lg shadow-teal-500/40">
                  <Plus className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">Nuevo Pedido</h2>
                  <p className="text-xs md:text-sm text-slate-500 mt-0.5">Complete el formulario para crear una nueva solicitud</p>
                </div>
              </div>
            </div>
            <div className="p-6 md:p-8 space-y-5">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2.5 uppercase tracking-wide">Producto</label>
                <select 
                  value={formPedido.producto}
                  onChange={(e) => setFormPedido({...formPedido, producto: e.target.value})}
                  className="w-full bg-white/50 backdrop-blur-sm border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-400/50 focus:border-transparent text-sm transition-all hover:bg-white/60">
                  <option value="">Seleccionar producto...</option>
                  <option value="Alcohol etílico">Alcohol etílico</option>
                  <option value="Ácido clorhídrico">Ácido clorhídrico</option>
                  <option value="Guantes nitrilo">Guantes nitrilo</option>
                  <option value="Ácido sulfúrico">Ácido sulfúrico</option>
                  <option value="Metanol">Metanol</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2.5 uppercase tracking-wide">Cantidad</label>
                  <input 
                    type="number" 
                    value={formPedido.cantidad}
                    onChange={(e) => setFormPedido({...formPedido, cantidad: e.target.value})}
                    className="w-full bg-white/50 backdrop-blur-sm border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-400/50 focus:border-transparent text-sm transition-all hover:bg-white/60" 
                    placeholder="0" 
                    min="1" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2.5 uppercase tracking-wide">Prioridad</label>
                  <select 
                    value={formPedido.prioridad}
                    onChange={(e) => setFormPedido({...formPedido, prioridad: e.target.value})}
                    className="w-full bg-white/50 backdrop-blur-sm border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-400/50 focus:border-transparent text-sm transition-all hover:bg-white/60">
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
                  onChange={(e) => setFormPedido({...formPedido, observaciones: e.target.value})}
                  className="w-full bg-white/50 backdrop-blur-sm border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-400/50 focus:border-transparent h-24 resize-none text-sm transition-all hover:bg-white/60" 
                  placeholder="Detalles adicionales...">
                </textarea>
              </div>
            </div>
            <div className="p-6 md:p-8 border-t border-teal-500/20 bg-gradient-to-r from-teal-50/30 to-cyan-50/30 backdrop-blur-sm rounded-b-2xl flex gap-3 justify-end">
              <button 
                onClick={() => setShowModal(false)}
                className="px-6 py-3 text-slate-700 hover:bg-slate-200/50 rounded-lg transition-all font-semibold text-sm hover:text-slate-900"
              >
                Cancelar
              </button>
              <button 
                onClick={handleGuardarPedido}
                className="px-6 py-3 bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white rounded-lg transition-all font-semibold shadow-lg shadow-teal-500/40 hover:shadow-xl hover:shadow-teal-500/60 text-sm border border-teal-400/50"
              >
                Crear pedido
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Pedidos;