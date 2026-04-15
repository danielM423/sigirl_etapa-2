import { useState, useEffect } from 'react';
import { Search, ChevronDown, Plus, Edit2, Trash2, Download, Eye, Package, AlertCircle, TrendingUp } from 'lucide-react';
import Layout from '../components/Layout';

const Inventario = () => {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('todos');
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [formProducto, setFormProducto] = useState({
    nombre: '',
    categoria: 'Solventes',
    ubicacion: '',
    cantidad: '',
    umbral_minimo: ''
  });

  useEffect(() => {
    // Simulación de datos - reemplazar con tu API
    const mockData = [
      { id: 1, nombre: 'Alcohol etílico', cantidad: 3, categoria: 'Solventes', estado: 'bajo_stock', umbral_minimo: 5, ubicacion: 'Almacén A', ultima_actualizacion: '2024-04-14' },
      { id: 2, nombre: 'Ácido clorhídrico', cantidad: 14, categoria: 'Ácidos', estado: 'ok', umbral_minimo: 5, ubicacion: 'Almacén B', ultima_actualizacion: '2024-04-13' },
      { id: 3, nombre: 'Guantes nitrilo', cantidad: 35, categoria: 'EPP', estado: 'ok', umbral_minimo: 10, ubicacion: 'Almacén A', ultima_actualizacion: '2024-04-12' },
      { id: 4, nombre: 'Metanol', cantidad: 2, categoria: 'Solventes', estado: 'bajo_stock', umbral_minimo: 5, ubicacion: 'Almacén C', ultima_actualizacion: '2024-04-14' },
      { id: 5, nombre: 'Pipetas 10ml', cantidad: 50, categoria: 'Vidrio', estado: 'ok', umbral_minimo: 20, ubicacion: 'Almacén A', ultima_actualizacion: '2024-04-10' },
    ];
    setProductos(mockData);
    setLoading(false);
  }, []);

  const getEstadoBadge = (estado) => {
    const styles = {
      ok: 'bg-emerald-100 text-emerald-700 border border-emerald-300',
      bajo_stock: 'bg-amber-100 text-amber-700 border border-amber-300',
      agotado: 'bg-rose-100 text-rose-700 border border-rose-300'
    };
    
    const icons = {
      ok: '✅',
      bajo_stock: '⚠️',
      agotado: '❌'
    };

    const labels = {
      ok: 'OK',
      bajo_stock: 'Bajo Stock',
      agotado: 'Agotado'
    };

    return (
      <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${styles[estado]}`}>
        {icons[estado]}
        {labels[estado]}
      </span>
    );
  };

  const filteredProducts = productos.filter(producto => {
    const matchesSearch = producto.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         producto.categoria.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'todos' || producto.estado === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: productos.length,
    ok: productos.filter(p => p.estado === 'ok').length,
    bajoStock: productos.filter(p => p.estado === 'bajo_stock').length,
    agotado: productos.filter(p => p.estado === 'agotado').length
  };

  const handleGuardarProducto = () => {
    if (!formProducto.nombre || !formProducto.cantidad || !formProducto.umbral_minimo || !formProducto.ubicacion) {
      alert('Por favor completa todos los campos');
      return;
    }

    if (selectedProduct) {
      // Editar producto existente
      setProductos(productos.map(p =>
        p.id === selectedProduct.id
          ? {
              ...p,
              nombre: formProducto.nombre,
              categoria: formProducto.categoria,
              ubicacion: formProducto.ubicacion,
              cantidad: parseInt(formProducto.cantidad),
              umbral_minimo: parseInt(formProducto.umbral_minimo),
              estado: parseInt(formProducto.cantidad) <= parseInt(formProducto.umbral_minimo) ? 'bajo_stock' : (parseInt(formProducto.cantidad) === 0 ? 'agotado' : 'ok'),
              ultima_actualizacion: new Date().toISOString().split('T')[0]
            }
          : p
      ));
      alert('✅ Producto actualizado exitosamente');
    } else {
      // Crear nuevo producto
      const nuevoProducto = {
        id: Math.max(...productos.map(p => p.id), 0) + 1,
        nombre: formProducto.nombre,
        categoria: formProducto.categoria,
        ubicacion: formProducto.ubicacion,
        cantidad: parseInt(formProducto.cantidad),
        umbral_minimo: parseInt(formProducto.umbral_minimo),
        estado: parseInt(formProducto.cantidad) <= parseInt(formProducto.umbral_minimo) ? 'bajo_stock' : (parseInt(formProducto.cantidad) === 0 ? 'agotado' : 'ok'),
        ultima_actualizacion: new Date().toISOString().split('T')[0]
      };
      setProductos([...productos, nuevoProducto]);
      alert('✅ Producto creado exitosamente');
    }
    
    setShowModal(false);
    setSelectedProduct(null);
    setFormProducto({
      nombre: '',
      categoria: 'Solventes',
      ubicacion: '',
      cantidad: '',
      umbral_minimo: ''
    });
  };

  const handleEliminarProducto = (id) => {
    const confirmDelete = window.confirm('¿Estás seguro de que deseas eliminar este producto?');
    if (confirmDelete) {
      setProductos(productos.filter(p => p.id !== id));
      alert('❌ Producto eliminado exitosamente');
    }
  };

  return (
    <Layout>
      <div>
          {/* Header */}
          <div className="mb-10">
            <div className="flex items-center gap-4 mb-3">
              <div className="p-3 bg-gradient-to-br from-indigo-100 to-indigo-50 rounded-xl text-3xl shadow-sm">
                📦
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Gestión de Inventario</h1>
                <p className="text-slate-500 text-sm mt-1">Administra todos los productos y reactivos del sistema</p>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {/* Total Productos */}
            <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-[0_8px_32px_rgba(34,197,94,0.08)] border border-white/15 p-6 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-500/20 hover:transform hover:scale-[1.02] transition-all duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500/0 to-teal-500/0 group-hover:from-teal-500/5 group-hover:to-transparent transition-all duration-300 pointer-events-none"></div>
              <div className="flex items-center justify-between relative z-10">
                <div>
                  <p className="text-xs md:text-sm font-semibold text-emerald-600 mb-2 uppercase tracking-wide">Total Productos</p>
                  <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-400 to-teal-600 bg-clip-text text-transparent">{stats.total}</p>
                </div>
                <div className="p-3 bg-gradient-to-br from-emerald-500/20 to-teal-500/10 rounded-xl">
                  <Package className="w-6 h-6 text-emerald-500" />
                </div>
              </div>
              <p className="text-xs text-slate-400 mt-3">En el sistema</p>
            </div>
            {/* Stock OK */}
            <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-[0_8px_32px_rgba(34,197,94,0.08)] border border-white/15 p-6 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-500/20 hover:transform hover:scale-[1.02] transition-all duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 to-emerald-500/0 group-hover:from-emerald-500/5 group-hover:to-transparent transition-all duration-300 pointer-events-none"></div>
              <div className="flex items-center justify-between relative z-10">
                <div>
                  <p className="text-xs md:text-sm font-semibold text-emerald-600 mb-2 uppercase tracking-wide">Stock OK</p>
                  <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-400 to-teal-600 bg-clip-text text-transparent">{stats.ok}</p>
                </div>
                <div className="p-3 bg-gradient-to-br from-emerald-500/20 to-teal-500/10 rounded-xl">
                  <TrendingUp className="w-6 h-6 text-emerald-500" />
                </div>
              </div>
              <p className="text-xs text-slate-400 mt-3">Disponible</p>
            </div>
            {/* Bajo Stock */}
            <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-[0_8px_32px_rgba(34,197,94,0.08)] border border-white/15 p-6 hover:border-amber-500/40 hover:shadow-xl hover:shadow-amber-500/20 hover:transform hover:scale-[1.02] transition-all duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/0 to-amber-500/0 group-hover:from-amber-500/5 group-hover:to-transparent transition-all duration-300 pointer-events-none"></div>
              <div className="flex items-center justify-between relative z-10">
                <div>
                  <p className="text-xs md:text-sm font-semibold text-amber-600 mb-2 uppercase tracking-wide">Bajo Stock</p>
                  <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-amber-400 to-orange-600 bg-clip-text text-transparent">{stats.bajoStock}</p>
                </div>
                <div className="p-3 bg-gradient-to-br from-amber-500/20 to-orange-500/10 rounded-xl">
                  <AlertCircle className="w-6 h-6 text-amber-500" />
                </div>
              </div>
              <p className="text-xs text-slate-400 mt-3">Por reabastecer</p>
            </div>
            {/* Agotados */}
            <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-[0_8px_32px_rgba(34,197,94,0.08)] border border-white/15 p-6 hover:border-rose-500/40 hover:shadow-xl hover:shadow-rose-500/20 hover:transform hover:scale-[1.02] transition-all duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-rose-500/0 to-rose-500/0 group-hover:from-rose-500/5 group-hover:to-transparent transition-all duration-300 pointer-events-none"></div>
              <div className="flex items-center justify-between relative z-10">
                <div>
                  <p className="text-xs md:text-sm font-semibold text-rose-600 mb-2 uppercase tracking-wide">Agotados</p>
                  <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-rose-400 to-red-600 bg-clip-text text-transparent">{stats.agotado}</p>
                </div>
                <div className="p-3 bg-gradient-to-br from-rose-500/20 to-red-500/10 rounded-xl">
                  <AlertCircle className="w-6 h-6 text-rose-500" />
                </div>
              </div>
              <p className="text-xs text-slate-400 mt-3">Sin disponibilidad</p>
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
                    placeholder="Buscar producto..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white/50 backdrop-blur-sm border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400/50 focus:border-transparent text-sm transition-all hover:bg-white/60"
                  />
                </div>
                
                <div className="relative w-full sm:w-48">
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="appearance-none bg-white/50 backdrop-blur-sm border border-white/20 rounded-lg px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-emerald-400/50 cursor-pointer text-sm w-full transition-all hover:bg-white/60"
                  >
                    <option value="todos">Todos los estados</option>
                    <option value="ok">Stock OK</option>
                    <option value="bajo_stock">Bajo Stock</option>
                    <option value="agotado">Agotado</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>

              <div className="flex gap-3">
                <button className="flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-slate-600/20 to-slate-600/10 hover:from-slate-600/30 hover:to-slate-600/20 text-slate-700 rounded-lg transition-all font-semibold shadow-sm hover:shadow-md text-sm whitespace-nowrap border border-slate-500/20 hover:border-slate-500/40">
                  <Download className="w-4 h-4" />
                  <span>Exportar</span>
                </button>
                <button 
                  onClick={() => setShowModal(true)}
                  className="flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white rounded-lg transition-all font-semibold shadow-lg shadow-emerald-500/40 hover:shadow-xl hover:shadow-emerald-500/60 hover:transform hover:-translate-y-0.5 text-sm whitespace-nowrap border border-emerald-400/50"
                >
                  <Plus className="w-5 h-5" />
                  <span>Nuevo</span>
                </button>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-lg shadow-emerald-500/10 border border-white/15 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-emerald-500/15 via-teal-500/10 to-cyan-500/15 backdrop-blur-md border-b border-emerald-500/30">
                  <tr>
                    <th className="text-left py-4 px-5 font-bold text-xs uppercase tracking-wider text-emerald-700\">Producto</th>
                    <th className="text-left py-4 px-5 font-bold text-xs uppercase tracking-wider text-emerald-700\">Categoría</th>
                    <th className="text-center py-4 px-5 font-bold text-xs uppercase tracking-wider text-emerald-700\">Cant.</th>
                    <th className="text-center py-4 px-5 font-bold text-xs uppercase tracking-wider text-emerald-700\">Mín.</th>
                    <th className="text-left py-4 px-5 font-bold text-xs uppercase tracking-wider text-emerald-700\">Ubicación</th>
                    <th className="text-center py-4 px-5 font-bold text-xs uppercase tracking-wider text-emerald-700\">Estado</th>
                    <th className="text-center py-4 px-5 font-bold text-xs uppercase tracking-wider text-emerald-700\">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-500/10">
                  {loading ? (
                    <tr>
                      <td colSpan="7" className="py-16 text-center text-slate-500">
                        <div className="flex justify-center items-center gap-2">
                          <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-bounce"></div>
                          <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                          <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                        </div>
                      </td>
                    </tr>
                  ) : filteredProducts.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="py-16 text-center">
                        <div className="flex flex-col items-center justify-center gap-3">
                          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-200/30 to-teal-200/20 flex items-center justify-center text-3xl">
                            📦
                          </div>
                          <div>
                            <p className="font-semibold text-slate-700 text-sm">No se encontraron productos</p>
                            <p className="text-xs text-slate-500 mt-1">Intenta ajustar los filtros de búsqueda</p>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredProducts.map((producto) => (
                      <tr key={producto.id} className="group hover:bg-emerald-500/5 transition-all duration-200 border-b border-emerald-500/10 hover:border-emerald-500/30 last:border-b-0">
                        <td className="py-5 px-5">
                          <div>
                            <p className="font-bold text-slate-900 text-sm">{producto.nombre}</p>
                            <p className="text-xs text-slate-500 mt-0.5">ID: #{producto.id.toString().padStart(4, '0')}</p>
                          </div>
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
                        <td className="py-5 px-5 text-center font-semibold text-slate-700 text-sm">{producto.umbral_minimo}</td>
                        <td className="py-5 px-5 text-slate-700 text-sm">{producto.ubicacion}</td>
                        <td className="py-5 px-5 text-center">{getEstadoBadge(producto.estado)}</td>
                        <td className="py-5 px-5">
                          <div className="flex items-center justify-center gap-1.5">
                            <button 
                              onClick={() => {
                                setSelectedProduct(producto);
                                setFormProducto({
                                  nombre: producto.nombre,
                                  categoria: producto.categoria,
                                  ubicacion: producto.ubicacion,
                                  cantidad: producto.cantidad.toString(),
                                  umbral_minimo: producto.umbral_minimo.toString()
                                });
                                setShowModal(true);
                              }}
                              className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors hover:text-indigo-700"
                              title="Editar"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleEliminarProducto(producto.id)}
                              className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors hover:text-rose-700"
                              title="Eliminar"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            
            {/* Pagination */}
            <div className="border-t border-slate-200 px-6 py-4 flex items-center justify-between bg-slate-50">
              <p className="text-sm text-slate-500">
                Mostrando {filteredProducts.length} de {productos.length} productos
              </p>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 text-sm border border-slate-200 rounded-lg bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-50" disabled>
                  Anterior
                </button>
                <button className="px-3 py-1.5 text-sm border border-slate-200 rounded-lg bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-50" disabled>
                  Siguiente
                </button>
              </div>
            </div>
          </div>
        </div>

      {/* Modal para agregar/editar producto */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xl flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-gradient-to-br from-white/95 to-white/90 backdrop-blur-2xl rounded-2xl shadow-2xl shadow-emerald-500/20 max-w-lg w-full max-h-[90vh] overflow-y-auto animate-in zoom-in duration-300 border border-white/20">
            <div className="p-6 md:p-8 border-b border-emerald-500/20 bg-gradient-to-r from-emerald-50/50 to-teal-50/50 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg text-white shadow-lg shadow-emerald-500/40">
                  {selectedProduct ? <Edit2 className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                </div>
                <div>
                  <h2 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                    {selectedProduct ? 'Editar Producto' : 'Nuevo Producto'}
                  </h2>
                  <p className="text-xs md:text-sm text-slate-500 mt-0.5">Complete el formulario para {selectedProduct ? 'actualizar' : 'crear'} un producto</p>
                </div>
              </div>
            </div>
            <div className="p-6 md:p-8 space-y-5">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2.5 uppercase tracking-wide">Nombre del producto</label>
                <input 
                  type="text" 
                  value={formProducto.nombre}
                  onChange={(e) => setFormProducto({...formProducto, nombre: e.target.value})}
                  className="w-full border border-slate-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm transition-all bg-slate-50 hover:bg-white" 
                  placeholder="Ej: Alcohol etílico" 
                />
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2.5 uppercase tracking-wide">Categoría</label>
                  <select 
                    value={formProducto.categoria}
                    onChange={(e) => setFormProducto({...formProducto, categoria: e.target.value})}
                    className="w-full border border-slate-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm transition-all bg-slate-50 hover:bg-white"
                  >
                    <option>Solventes</option>
                    <option>Ácidos</option>
                    <option>EPP</option>
                    <option>Vidrio</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2.5 uppercase tracking-wide">Ubicación</label>
                  <input 
                    type="text" 
                    value={formProducto.ubicacion}
                    onChange={(e) => setFormProducto({...formProducto, ubicacion: e.target.value})}
                    className="w-full border border-slate-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm transition-all bg-slate-50 hover:bg-white" 
                    placeholder="Ej: Almacén A" 
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2.5 uppercase tracking-wide">Cantidad</label>
                  <input 
                    type="number" 
                    value={formProducto.cantidad}
                    onChange={(e) => setFormProducto({...formProducto, cantidad: e.target.value})}
                    className="w-full border border-slate-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm transition-all bg-slate-50 hover:bg-white" 
                    placeholder="0" 
                    min="0" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2.5 uppercase tracking-wide">Umbral mín.</label>
                  <input 
                    type="number" 
                    value={formProducto.umbral_minimo}
                    onChange={(e) => setFormProducto({...formProducto, umbral_minimo: e.target.value})}
                    className="w-full border border-slate-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm transition-all bg-slate-50 hover:bg-white" 
                    placeholder="5" 
                    min="0" 
                  />
                </div>
              </div>
            </div>
            <div className="p-6 md:p-8 border-t border-slate-100 bg-slate-50 rounded-b-2xl flex gap-3 justify-end">
              <button 
                onClick={() => {
                  setShowModal(false);
                  setSelectedProduct(null);
                  setFormProducto({
                    nombre: '',
                    categoria: 'Solventes',
                    ubicacion: '',
                    cantidad: '',
                    umbral_minimo: ''
                  });
                }}
                className="px-6 py-3 text-slate-700 hover:bg-slate-200 rounded-lg transition-all font-semibold text-sm hover:text-slate-900"
              >
                Cancelar
              </button>
              <button 
                onClick={handleGuardarProducto}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-all font-semibold shadow-md hover:shadow-lg text-sm"
              >
                {selectedProduct ? 'Guardar cambios' : 'Crear producto'}
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Inventario;