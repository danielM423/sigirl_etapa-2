import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';

const Inventario = () => {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('todos');
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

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
      ok: 'bg-emerald-100 text-emerald-700 border-emerald-200',
      bajo_stock: 'bg-amber-100 text-amber-700 border-amber-200',
      agotado: 'bg-rose-100 text-rose-700 border-rose-200'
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
      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${styles[estado]}`}>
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

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />
      
      <main className="flex-1 overflow-auto">
        <div className="p-8 max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-indigo-100 rounded-lg text-2xl">
                📦
              </div>
              <h1 className="text-3xl font-bold text-slate-800">Gestión de Inventario</h1>
            </div>
            <p className="text-slate-500 ml-14">Administra todos los productos y reactivos del sistema</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 border-l-4 border-l-indigo-500">
              <p className="text-sm font-medium text-slate-500 mb-1">Total Productos</p>
              <p className="text-2xl font-bold text-slate-800">{stats.total}</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 border-l-4 border-l-emerald-500">
              <p className="text-sm font-medium text-slate-500 mb-1">Stock OK</p>
              <p className="text-2xl font-bold text-emerald-600">{stats.ok}</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 border-l-4 border-l-amber-500">
              <p className="text-sm font-medium text-slate-500 mb-1">Bajo Stock</p>
              <p className="text-2xl font-bold text-amber-600">{stats.bajoStock}</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 border-l-4 border-l-rose-500">
              <p className="text-sm font-medium text-slate-500 mb-1">Agotados</p>
              <p className="text-2xl font-bold text-rose-600">{stats.agotado}</p>
            </div>
          </div>

          {/* Actions Bar */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 mb-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex flex-col md:flex-row gap-3 flex-1">
                <div className="relative flex-1 max-w-md">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
                  <input
                    type="text"
                    placeholder="Buscar por nombre o categoría..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
                
                <div className="relative">
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="appearance-none bg-white border border-slate-200 rounded-lg px-4 py-2.5 pr-10 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                  >
                    <option value="todos">Todos los estados</option>
                    <option value="ok">Stock OK</option>
                    <option value="bajo_stock">Bajo Stock</option>
                    <option value="agotado">Agotado</option>
                  </select>
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">▼</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button className="flex items-center gap-2 px-4 py-2.5 text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors font-medium">
                  ⬇️
                  Exportar
                </button>
                <button 
                  onClick={() => setShowModal(true)}
                  className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors font-medium shadow-sm"
                >
                  ➕
                  Nuevo Producto
                </button>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-800 text-white">
                  <tr>
                    <th className="text-left py-4 px-6 font-semibold text-sm">Producto</th>
                    <th className="text-left py-4 px-6 font-semibold text-sm">Categoría</th>
                    <th className="text-center py-4 px-6 font-semibold text-sm">Cantidad</th>
                    <th className="text-center py-4 px-6 font-semibold text-sm">Umbral Mín.</th>
                    <th className="text-left py-4 px-6 font-semibold text-sm">Ubicación</th>
                    <th className="text-center py-4 px-6 font-semibold text-sm">Estado</th>
                    <th className="text-center py-4 px-6 font-semibold text-sm">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {loading ? (
                    <tr>
                      <td colSpan="7" className="py-12 text-center text-slate-500">
                        <div className="flex justify-center items-center gap-2">
                          <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                          <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                        </div>
                      </td>
                    </tr>
                  ) : filteredProducts.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="py-12 text-center text-slate-500">
                        <div className="text-5xl mx-auto mb-3">📦</div>
                        <p>No se encontraron productos</p>
                      </td>
                    </tr>
                  ) : (
                    filteredProducts.map((producto) => (
                      <tr key={producto.id} className="hover:bg-slate-50 transition-colors">
                        <td className="py-4 px-6">
                          <div>
                            <p className="font-semibold text-slate-800">{producto.nombre}</p>
                            <p className="text-xs text-slate-400">ID: #{producto.id.toString().padStart(4, '0')}</p>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 text-xs font-medium">
                            {producto.categoria}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-center">
                          <span className={`font-bold text-lg ${producto.cantidad <= producto.umbral_minimo ? 'text-amber-600' : 'text-slate-700'}`}>
                            {producto.cantidad}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-center text-slate-600">{producto.umbral_minimo}</td>
                        <td className="py-4 px-6 text-slate-600">{producto.ubicacion}</td>
                        <td className="py-4 px-6 text-center">{getEstadoBadge(producto.estado)}</td>
                        <td className="py-4 px-6">
                          <div className="flex items-center justify-center gap-2">
                            <button 
                              onClick={() => {
                                setSelectedProduct(producto);
                                setShowModal(true);
                              }}
                              className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                              title="Editar"
                            >
                              ✏️
                            </button>
                            <button 
                              className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                              title="Eliminar"
                            >
                              🗑️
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
      </main>

      {/* Modal para agregar/editar producto */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-800">
                {selectedProduct ? 'Editar Producto' : 'Nuevo Producto'}
              </h2>
              <button 
                onClick={() => {
                  setShowModal(false);
                  setSelectedProduct(null);
                }}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <XCircle className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nombre del producto</label>
                <input type="text" className="w-full border border-slate-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Ej: Alcohol etílico" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Categoría</label>
                  <select className="w-full border border-slate-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option>Solventes</option>
                    <option>Ácidos</option>
                    <option>EPP</option>
                    <option>Vidrio</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Ubicación</label>
                  <input type="text" className="w-full border border-slate-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Ej: Almacén A" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Cantidad inicial</label>
                  <input type="number" className="w-full border border-slate-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="0" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Umbral mínimo</label>
                  <input type="number" className="w-full border border-slate-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="5" />
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-slate-100 flex gap-3 justify-end">
              <button 
                onClick={() => {
                  setShowModal(false);
                  setSelectedProduct(null);
                }}
                className="px-4 py-2.5 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors font-medium"
              >
                Cancelar
              </button>
              <button 
                onClick={() => setShowModal(false)}
                className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors font-medium"
              >
                {selectedProduct ? 'Guardar cambios' : 'Crear producto'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventario;