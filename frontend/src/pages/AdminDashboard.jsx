import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, ChevronDown, Plus, Edit2, Trash2, Package, AlertCircle, TrendingUp, XCircle, CheckCircle2, Eye } from 'lucide-react';
import Layout from '../components/Layout';

const AdminDashboard = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab');
  const [productos, setProductos] = useState([]);
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(initialTab === 'pedidos' ? 'pedidos' : 'inventario');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('todos');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showModalInventario, setShowModalInventario] = useState(false);
  const [formProducto, setFormProducto] = useState({
    nombre: '',
    categoria: 'Solventes',
    ubicacion: '',
    cantidad: '',
    umbral_minimo: ''
  });

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab === 'pedidos' || tab === 'inventario') {
      setActiveTab(tab);
    }
  }, [searchParams]);

  const changeTab = (tab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  // Mock data
  useEffect(() => {
    const mockProductos = [
      { id: 1, nombre: 'Alcohol etílico', cantidad: 3, categoria: 'Solventes', estado: 'bajo_stock', umbral_minimo: 5, ubicacion: 'Almacén A', ultima_actualizacion: '2024-04-14' },
      { id: 2, nombre: 'Ácido clorhídrico', cantidad: 14, categoria: 'Ácidos', estado: 'ok', umbral_minimo: 5, ubicacion: 'Almacén B', ultima_actualizacion: '2024-04-13' },
      { id: 3, nombre: 'Guantes nitrilo', cantidad: 35, categoria: 'EPP', estado: 'ok', umbral_minimo: 10, ubicacion: 'Almacén A', ultima_actualizacion: '2024-04-12' },
      { id: 4, nombre: 'Metanol', cantidad: 2, categoria: 'Solventes', estado: 'bajo_stock', umbral_minimo: 5, ubicacion: 'Almacén C', ultima_actualizacion: '2024-04-14' },
    ];

    const mockPedidos = [
      {
        id: 1,
        codigo: 'PED-2024-001',
        producto: 'Alcohol etílico',
        cantidad: 5,
        solicitante: 'Juan García',
        departamento: 'Laboratorio General',
        estado: 'pendiente',
        prioridad: 'alta',
        fecha_solicitud: '2024-04-14',
        observaciones: 'Urgente para experimento'
      },
      {
        id: 2,
        codigo: 'PED-2024-002',
        producto: 'Pipetas 10ml',
        cantidad: 10,
        solicitante: 'María López',
        departamento: 'Laboratorio B',
        estado: 'pendiente',
        prioridad: 'media',
        fecha_solicitud: '2024-04-13',
        observaciones: ''
      },
    ];

    setProductos(mockProductos);
    setPedidos(mockPedidos);
    setLoading(false);
  }, []);

  const handleRechazarPedido = (id) => {
    const motivo = prompt('¿Cuál es el motivo del rechazo?');
    if (motivo !== null) {
      setPedidos(pedidos.map(p =>
        p.id === id ? { ...p, estado: 'rechazado', motivo_rechazo: motivo } : p
      ));
      alert('❌ Pedido rechazado exitosamente');
    }
  };

  const handleAprobarPedido = (id) => {
    setPedidos(pedidos.map(p =>
      p.id === id ? { ...p, estado: 'aprobado', fecha_respuesta: new Date().toISOString().split('T')[0] } : p
    ));
    alert('✅ Pedido aprobado exitosamente');
  };

  const calcularEstadoProducto = (cantidad, umbralMinimo) => {
    const cantidadNum = Number(cantidad);
    const umbralNum = Number(umbralMinimo);

    if (cantidadNum <= 0) return 'agotado';
    if (cantidadNum <= umbralNum) return 'bajo_stock';
    return 'ok';
  };

  const resetFormProducto = () => {
    setFormProducto({
      nombre: '',
      categoria: 'Solventes',
      ubicacion: '',
      cantidad: '',
      umbral_minimo: ''
    });
    setSelectedProduct(null);
  };

  const handleNuevoProducto = () => {
    resetFormProducto();
    setShowModalInventario(true);
  };

  const handleEditarProducto = (producto) => {
    setSelectedProduct(producto);
    setFormProducto({
      nombre: producto.nombre,
      categoria: producto.categoria,
      ubicacion: producto.ubicacion,
      cantidad: String(producto.cantidad),
      umbral_minimo: String(producto.umbral_minimo)
    });
    setShowModalInventario(true);
  };

  const handleGuardarProducto = () => {
    if (!formProducto.nombre.trim() || !formProducto.ubicacion.trim()) {
      alert('Completa el nombre y la ubicación del producto');
      return;
    }

    if (formProducto.cantidad === '' || formProducto.umbral_minimo === '') {
      alert('Completa la cantidad y el umbral mínimo');
      return;
    }

    const payload = {
      nombre: formProducto.nombre.trim(),
      categoria: formProducto.categoria,
      ubicacion: formProducto.ubicacion.trim(),
      cantidad: Number(formProducto.cantidad),
      umbral_minimo: Number(formProducto.umbral_minimo),
      ultima_actualizacion: new Date().toISOString().split('T')[0]
    };

    payload.estado = calcularEstadoProducto(payload.cantidad, payload.umbral_minimo);

    if (selectedProduct) {
      setProductos(productos.map(producto =>
        producto.id === selectedProduct.id ? { ...producto, ...payload } : producto
      ));
      alert('✏️ Producto actualizado exitosamente');
    } else {
      setProductos([
        { id: Date.now(), ...payload },
        ...productos
      ]);
      alert('✅ Producto creado exitosamente');
    }

    setShowModalInventario(false);
    resetFormProducto();
  };

  const handleEliminarProducto = (id) => {
    const producto = productos.find(p => p.id === id);
    if (!producto) return;

    const confirmar = window.confirm(`¿Eliminar ${producto.nombre} del inventario?`);
    if (!confirmar) return;

    setProductos(productos.filter(p => p.id !== id));
    alert('🗑️ Producto eliminado exitosamente');
  };

  const handleVerPedido = (pedido) => {
    const detalle = [
      `Código: ${pedido.codigo}`,
      `Solicitante: ${pedido.solicitante}`,
      `Producto: ${pedido.producto}`,
      `Cantidad: ${pedido.cantidad}`,
      `Departamento: ${pedido.departamento}`,
      `Prioridad: ${pedido.prioridad}`,
      `Estado: ${pedido.estado}`,
      pedido.observaciones ? `Observaciones: ${pedido.observaciones}` : null,
      pedido.motivo_rechazo ? `Motivo de rechazo: ${pedido.motivo_rechazo}` : null,
    ].filter(Boolean).join('\n');

    alert(detalle);
  };

  const getEstadoBadge = (estado) => {
    const styles = {
      ok: 'bg-emerald-100 text-emerald-700 border border-emerald-300',
      bajo_stock: 'bg-amber-100 text-amber-700 border border-amber-300',
      agotado: 'bg-rose-100 text-rose-700 border border-rose-300',
      pendiente: 'bg-blue-100 text-blue-700 border border-blue-300',
      aprobado: 'bg-emerald-100 text-emerald-700 border border-emerald-300',
      rechazado: 'bg-rose-100 text-rose-700 border border-rose-300'
    };

    const icons = {
      ok: '✅',
      bajo_stock: '⚠️',
      agotado: '❌',
      pendiente: '⏳',
      aprobado: '✅',
      rechazado: '❌'
    };

    const labels = {
      ok: 'OK',
      bajo_stock: 'Bajo Stock',
      agotado: 'Agotado',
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

  const filteredPedidos = pedidos.filter(pedido => {
    const matchesSearch = pedido.producto.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pedido.codigo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pedido.solicitante.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'todos' || pedido.estado === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const statsPedidos = {
    total: pedidos.length,
    pendientes: pedidos.filter(p => p.estado === 'pendiente').length,
    aprobados: pedidos.filter(p => p.estado === 'aprobado').length,
    rechazados: pedidos.filter(p => p.estado === 'rechazado').length
  };

  return (
    <Layout>
      <div>
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-3">
            <div className="p-3 bg-gradient-to-br from-purple-100 to-indigo-50 rounded-xl text-3xl shadow-sm">
              🛡️
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Panel Administrativo</h1>
              <p className="text-slate-500 text-sm mt-1">Gestiona el inventario y aprueba/rechaza pedidos</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-3 mb-8">
          <button
            onClick={() => changeTab('inventario')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'inventario'
                ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg shadow-purple-500/40'
                : 'bg-white/10 backdrop-blur-sm border border-white/15 text-slate-700 hover:bg-white/20'
            }`}
          >
            📦 Inventario
          </button>
          <button
            onClick={() => changeTab('pedidos')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'pedidos'
                ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg shadow-purple-500/40'
                : 'bg-white/10 backdrop-blur-sm border border-white/15 text-slate-700 hover:bg-white/20'
            }`}
          >
            📋 Pedidos
          </button>
        </div>

        {/* INVENTARIO TAB */}
        {activeTab === 'inventario' && (
          <div>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
              <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-[0_8px_32px_rgba(124,58,237,0.10)] border border-white/15 p-6 hover:border-purple-500/40 hover:shadow-xl hover:shadow-purple-500/20 hover:transform hover:scale-[1.02] transition-all duration-300 relative overflow-hidden">
                <div className="flex items-center justify-between relative z-10">
                  <div>
                    <p className="text-xs md:text-sm font-semibold text-purple-600 mb-2 uppercase tracking-wide">Total Productos</p>
                    <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-indigo-600 bg-clip-text text-transparent">{productos.length}</p>
                  </div>
                  <div className="p-3 bg-gradient-to-br from-purple-500/20 to-indigo-500/10 rounded-xl">
                    <Package className="w-6 h-6 text-purple-500" />
                  </div>
                </div>
              </div>
              <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-[0_8px_32px_rgba(34,197,94,0.08)] border border-white/15 p-6 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-500/20 hover:transform hover:scale-[1.02] transition-all duration-300 relative overflow-hidden">
                <div className="flex items-center justify-between relative z-10">
                  <div>
                    <p className="text-xs md:text-sm font-semibold text-emerald-600 mb-2 uppercase tracking-wide">Stock OK</p>
                    <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-400 to-teal-600 bg-clip-text text-transparent">{productos.filter(p => p.estado === 'ok').length}</p>
                  </div>
                  <div className="p-3 bg-gradient-to-br from-emerald-500/20 to-teal-500/10 rounded-xl">
                    <TrendingUp className="w-6 h-6 text-emerald-500" />
                  </div>
                </div>
              </div>
              <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-[0_8px_32px_rgba(34,197,94,0.08)] border border-white/15 p-6 hover:border-amber-500/40 hover:shadow-xl hover:shadow-amber-500/20 hover:transform hover:scale-[1.02] transition-all duration-300 relative overflow-hidden">
                <div className="flex items-center justify-between relative z-10">
                  <div>
                    <p className="text-xs md:text-sm font-semibold text-amber-600 mb-2 uppercase tracking-wide">Bajo Stock</p>
                    <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-amber-400 to-orange-600 bg-clip-text text-transparent">{productos.filter(p => p.estado === 'bajo_stock').length}</p>
                  </div>
                  <div className="p-3 bg-gradient-to-br from-amber-500/20 to-orange-500/10 rounded-xl">
                    <AlertCircle className="w-6 h-6 text-amber-500" />
                  </div>
                </div>
              </div>
              <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-[0_8px_32px_rgba(34,197,94,0.08)] border border-white/15 p-6 hover:border-rose-500/40 hover:shadow-xl hover:shadow-rose-500/20 hover:transform hover:scale-[1.02] transition-all duration-300 relative overflow-hidden">
                <div className="flex items-center justify-between relative z-10">
                  <div>
                    <p className="text-xs md:text-sm font-semibold text-rose-600 mb-2 uppercase tracking-wide">Agotados</p>
                    <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-rose-400 to-red-600 bg-clip-text text-transparent">{productos.filter(p => p.estado === 'agotado').length}</p>
                  </div>
                  <div className="p-3 bg-gradient-to-br from-rose-500/20 to-red-500/10 rounded-xl">
                    <AlertCircle className="w-6 h-6 text-rose-500" />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end mb-5">
              <button
                onClick={handleNuevoProducto}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40 transition-all"
              >
                <Plus className="w-4 h-4" />
                Nuevo producto
              </button>
            </div>

            {/* Tabla Inventario */}
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-lg shadow-purple-500/10 border border-white/15 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-purple-500/15 via-indigo-500/10 to-violet-500/15 backdrop-blur-md border-b border-purple-500/30">
                    <tr>
                      <th className="text-left py-4 px-5 font-bold text-xs uppercase tracking-wider text-purple-700">Producto</th>
                      <th className="text-left py-4 px-5 font-bold text-xs uppercase tracking-wider text-purple-700">Categoría</th>
                      <th className="text-center py-4 px-5 font-bold text-xs uppercase tracking-wider text-purple-700">Cantidad</th>
                      <th className="text-left py-4 px-5 font-bold text-xs uppercase tracking-wider text-purple-700">Ubicación</th>
                      <th className="text-center py-4 px-5 font-bold text-xs uppercase tracking-wider text-purple-700">Estado</th>
                      <th className="text-center py-4 px-5 font-bold text-xs uppercase tracking-wider text-purple-700">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-emerald-500/10">
                    {productos.map((producto) => (
                      <tr key={producto.id} className="group hover:bg-emerald-500/5 transition-all duration-200">
                        <td className="py-5 px-5">
                          <p className="font-bold text-slate-900 text-sm">{producto.nombre}</p>
                        </td>
                        <td className="py-5 px-5">
                          <span className="inline-flex items-center px-3 py-1.5 rounded-md bg-indigo-100 text-indigo-700 text-xs font-bold border border-indigo-300">
                            {producto.categoria}
                          </span>
                        </td>
                        <td className="py-5 px-5 text-center">
                          <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg font-bold text-sm ${producto.cantidad <= producto.umbral_minimo ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
                            {producto.cantidad}
                          </span>
                        </td>
                        <td className="py-5 px-5 text-slate-700 text-sm">{producto.ubicacion}</td>
                        <td className="py-5 px-5 text-center">{getEstadoBadge(producto.estado)}</td>
                        <td className="py-5 px-5">
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              onClick={() => handleEditarProducto(producto)}
                              className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                              title="Editar producto"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleEliminarProducto(producto.id)}
                              className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                              title="Eliminar producto"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* PEDIDOS TAB */}
        {activeTab === 'pedidos' && (
          <div>
            {/* Stats Cards Pedidos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
              <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-[0_8px_32px_rgba(34,197,94,0.08)] border border-white/15 p-6 hover:border-purple-500/40 hover:shadow-xl hover:shadow-purple-500/20 hover:transform hover:scale-[1.02] transition-all duration-300">
                <div className="flex items-center justify-between relative z-10">
                  <div>
                    <p className="text-xs md:text-sm font-semibold text-purple-600 mb-2 uppercase tracking-wide">Total Pedidos</p>
                    <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-indigo-600 bg-clip-text text-transparent">{statsPedidos.total}</p>
                  </div>
                  <div className="p-3 bg-gradient-to-br from-purple-500/20 to-indigo-500/10 rounded-xl">
                    <Package className="w-6 h-6 text-purple-500" />
                  </div>
                </div>
              </div>
              <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-[0_8px_32px_rgba(34,197,94,0.08)] border border-white/15 p-6 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/20 hover:transform hover:scale-[1.02] transition-all duration-300">
                <div className="flex items-center justify-between relative z-10">
                  <div>
                    <p className="text-xs md:text-sm font-semibold text-blue-600 mb-2 uppercase tracking-wide">Pendientes</p>
                    <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">{statsPedidos.pendientes}</p>
                  </div>
                  <div className="p-3 bg-gradient-to-br from-blue-500/20 to-blue-500/10 rounded-xl">
                    <AlertCircle className="w-6 h-6 text-blue-500" />
                  </div>
                </div>
              </div>
              <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-[0_8px_32px_rgba(34,197,94,0.08)] border border-white/15 p-6 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-500/20 hover:transform hover:scale-[1.02] transition-all duration-300">
                <div className="flex items-center justify-between relative z-10">
                  <div>
                    <p className="text-xs md:text-sm font-semibold text-emerald-600 mb-2 uppercase tracking-wide">Aprobados</p>
                    <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-400 to-teal-600 bg-clip-text text-transparent">{statsPedidos.aprobados}</p>
                  </div>
                  <div className="p-3 bg-gradient-to-br from-emerald-500/20 to-teal-500/10 rounded-xl">
                    <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                  </div>
                </div>
              </div>
              <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-[0_8px_32px_rgba(34,197,94,0.08)] border border-white/15 p-6 hover:border-rose-500/40 hover:shadow-xl hover:shadow-rose-500/20 hover:transform hover:scale-[1.02] transition-all duration-300">
                <div className="flex items-center justify-between relative z-10">
                  <div>
                    <p className="text-xs md:text-sm font-semibold text-rose-600 mb-2 uppercase tracking-wide">Rechazados</p>
                    <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-rose-400 to-red-600 bg-clip-text text-transparent">{statsPedidos.rechazados}</p>
                  </div>
                  <div className="p-3 bg-gradient-to-br from-rose-500/20 to-red-500/10 rounded-xl">
                    <XCircle className="w-6 h-6 text-rose-500" />
                  </div>
                </div>
              </div>
            </div>

            {/* Search & Filter */}
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-[0_8px_32px_rgba(34,197,94,0.08)] border border-white/15 p-5 md:p-6 mb-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6">
                <div className="flex-1 max-w-sm">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Buscar pedido o solicitante..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-white/50 backdrop-blur-sm border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400/50 focus:border-transparent text-sm transition-all hover:bg-white/60"
                    />
                  </div>
                </div>
                <div className="relative w-full sm:w-48">
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="appearance-none bg-white/50 backdrop-blur-sm border border-white/20 rounded-lg px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-purple-400/50 cursor-pointer text-sm w-full transition-all hover:bg-white/60"
                  >
                    <option value="todos">Todos los estados</option>
                    <option value="pendiente">Pendiente</option>
                    <option value="aprobado">Aprobado</option>
                    <option value="rechazado">Rechazado</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Tabla Pedidos */}
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-lg shadow-purple-500/10 border border-white/15 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-purple-500/15 via-indigo-500/10 to-indigo-500/15 backdrop-blur-md border-b border-purple-500/30">
                    <tr>
                      <th className="text-left py-4 px-5 font-bold text-xs uppercase tracking-wider text-purple-700">Código</th>
                      <th className="text-left py-4 px-5 font-bold text-xs uppercase tracking-wider text-purple-700">Solicitante</th>
                      <th className="text-left py-4 px-5 font-bold text-xs uppercase tracking-wider text-purple-700">Producto</th>
                      <th className="text-center py-4 px-5 font-bold text-xs uppercase tracking-wider text-purple-700">Cant.</th>
                      <th className="text-center py-4 px-5 font-bold text-xs uppercase tracking-wider text-purple-700">Prioridad</th>
                      <th className="text-center py-4 px-5 font-bold text-xs uppercase tracking-wider text-purple-700">Estado</th>
                      <th className="text-center py-4 px-5 font-bold text-xs uppercase tracking-wider text-purple-700">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-purple-500/10">
                    {filteredPedidos.length === 0 ? (
                      <tr>
                        <td colSpan="7" className="py-16 text-center">
                          <div className="flex flex-col items-center justify-center gap-3">
                            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-200/30 to-indigo-200/20 flex items-center justify-center text-3xl">
                              📋
                            </div>
                            <p className="font-semibold text-slate-700 text-sm">No hay pedidos para mostrar</p>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      filteredPedidos.map((pedido) => (
                        <tr key={pedido.id} className="group hover:bg-purple-500/5 transition-all duration-200">
                          <td className="py-5 px-5">
                            <p className="font-bold text-slate-900 text-sm">{pedido.codigo}</p>
                          </td>
                          <td className="py-5 px-5">
                            <p className="font-semibold text-slate-700 text-sm">{pedido.solicitante}</p>
                          </td>
                          <td className="py-5 px-5">
                            <p className="text-slate-600 text-sm">{pedido.producto}</p>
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
                          <td className="py-5 px-5 text-center">{getEstadoBadge(pedido.estado)}</td>
                          <td className="py-5 px-5">
                            <div className="flex items-center justify-center gap-1.5">
                              <button
                                onClick={() => handleVerPedido(pedido)}
                                className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                                title="Ver detalles"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                              {pedido.estado === 'pendiente' && (
                                <>
                                  <button
                                    onClick={() => handleAprobarPedido(pedido.id)}
                                    className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors hover:text-emerald-700"
                                    title="Aprobar"
                                  >
                                    <CheckCircle2 className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => handleRechazarPedido(pedido.id)}
                                    className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors hover:text-rose-700"
                                    title="Rechazar"
                                  >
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
        )}
        {showModalInventario && (
          <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="w-full max-w-xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    {selectedProduct ? 'Editar producto' : 'Nuevo producto'}
                  </h2>
                  <p className="text-sm text-slate-500">Completa la información del inventario</p>
                </div>
                <button
                  onClick={() => {
                    setShowModalInventario(false);
                    resetFormProducto();
                  }}
                  className="p-2 rounded-lg hover:bg-slate-200 transition-colors"
                  title="Cerrar"
                >
                  <XCircle className="w-5 h-5 text-slate-600" />
                </button>
              </div>

              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Nombre</label>
                  <input
                    type="text"
                    value={formProducto.nombre}
                    onChange={(e) => setFormProducto({ ...formProducto, nombre: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400"
                    placeholder="Nombre del producto"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Categoría</label>
                  <select
                    value={formProducto.categoria}
                    onChange={(e) => setFormProducto({ ...formProducto, categoria: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  >
                    <option value="Solventes">Solventes</option>
                    <option value="Ácidos">Ácidos</option>
                    <option value="Bases">Bases</option>
                    <option value="EPP">EPP</option>
                    <option value="Materiales">Materiales</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Ubicación</label>
                  <input
                    type="text"
                    value={formProducto.ubicacion}
                    onChange={(e) => setFormProducto({ ...formProducto, ubicacion: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400"
                    placeholder="Ej. Almacén A"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Cantidad</label>
                  <input
                    type="number"
                    min="0"
                    value={formProducto.cantidad}
                    onChange={(e) => setFormProducto({ ...formProducto, cantidad: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400"
                    placeholder="0"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Umbral mínimo</label>
                  <input
                    type="number"
                    min="0"
                    value={formProducto.umbral_minimo}
                    onChange={(e) => setFormProducto({ ...formProducto, umbral_minimo: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400"
                    placeholder="0"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 px-6 py-4 border-t border-slate-200 bg-slate-50">
                <button
                  onClick={() => {
                    setShowModalInventario(false);
                    resetFormProducto();
                  }}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold hover:bg-slate-100 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleGuardarProducto}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold shadow-lg shadow-emerald-500/30 hover:shadow-xl transition-all"
                >
                  {selectedProduct ? 'Guardar cambios' : 'Crear producto'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default AdminDashboard;
