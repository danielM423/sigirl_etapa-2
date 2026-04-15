const Tabla = ({ productos = [] }) => {
  // Datos por defecto si no hay productos
  const datosDefault = [
    {
      id: 1,
      nombre: 'Alcohol etílico',
      cantidad: 3,
      estado: 'bajo_stock',
      icono: '🧴',
      color: 'emerald'
    },
    {
      id: 2,
      nombre: 'Guantes nitrilo',
      cantidad: 15,
      estado: 'disponible',
      icono: '🧤',
      color: 'blue'
    },
    {
      id: 3,
      nombre: 'Mascarillas',
      cantidad: 8,
      estado: 'bajo_stock',
      icono: '😷',
      color: 'amber'
    },
    {
      id: 4,
      nombre: 'Jabón desinfectante',
      cantidad: 25,
      estado: 'disponible',
      icono: '🧼',
      color: 'cyan'
    },
  ];

  const datos = productos.length > 0 ? productos : datosDefault;

  const getEstadoBadge = (estado) => {
    if (estado === 'bajo_stock') {
      return (
        <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-red-100/80 text-red-600 border border-red-200/50 backdrop-blur-sm flex items-center gap-1 w-fit">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
          Bajo Stock
        </span>
      );
    }
    return (
      <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-100/80 text-emerald-600 border border-emerald-200/50 backdrop-blur-sm flex items-center gap-1 w-fit">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
        Disponible
      </span>
    );
  };

  const getColorClass = (color) => {
    const colors = {
      emerald: 'bg-emerald-100 text-emerald-600',
      blue: 'bg-blue-100 text-blue-600',
      amber: 'bg-amber-100 text-amber-600',
      cyan: 'bg-cyan-100 text-cyan-600',
    };
    return colors[color] || colors.emerald;
  };

  return (
    <div className="bg-white/60 backdrop-blur-xl rounded-2xl shadow-[0_8px_32px_rgba(34,197,94,0.08)] border border-white/60 overflow-hidden mt-8">
      <div className="p-6 border-b border-emerald-100/50 bg-white/40">
        <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
          <span className="text-emerald-500">📦</span>
          Inventario Actual
        </h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-emerald-500/10 border-b border-emerald-100/50">
            <tr>
              <th className="p-4 text-left text-xs font-bold text-emerald-700 uppercase tracking-wider">Producto</th>
              <th className="p-4 text-left text-xs font-bold text-emerald-700 uppercase tracking-wider">Cantidad</th>
              <th className="p-4 text-left text-xs font-bold text-emerald-700 uppercase tracking-wider">Estado</th>
              <th className="p-4 text-left text-xs font-bold text-emerald-700 uppercase tracking-wider">Acciones</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-emerald-100/30">
            {datos.map((producto) => (
              <tr key={producto.id} className="hover:bg-emerald-50/40 transition-colors group">
                <td className="p-4 font-semibold text-slate-800 flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg ${getColorClass(producto.color)} flex items-center justify-center`}>
                    {producto.icono}
                  </div>
                  {producto.nombre}
                </td>
                <td className="p-4 text-slate-600 font-medium">{producto.cantidad} unidades</td>
                <td className="p-4">
                  {getEstadoBadge(producto.estado)}
                </td>
                <td className="p-4">
                  <button className="text-emerald-600 hover:text-emerald-800 font-medium text-sm hover:underline transition-all">
                    Editar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Tabla;
