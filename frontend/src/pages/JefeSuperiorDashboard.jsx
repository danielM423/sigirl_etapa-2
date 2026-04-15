import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Users, TrendingUp, AlertCircle, BarChart3, Search, ChevronDown, Eye, Download, Plus, Edit2, Trash2, CheckCircle2, XCircle } from 'lucide-react';
import Layout from '../components/Layout';

const pedidoVacio = {
  codigo: '',
  producto: '',
  cantidad: '',
  solicitante: '',
  departamento: '',
  estado: 'pendiente',
  prioridad: 'media',
  fecha_solicitud: '',
  observaciones: '',
  motivo_rechazo: ''
};

const usuarioVacio = {
  nombre: '',
  email: '',
  departamento: '',
  rol: 'usuario'
};

const JefeSuperiorDashboard = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab');
  const [pedidos, setPedidos] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [userSearchTerm, setUserSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('todos');
  const [activeTab, setActiveTab] = useState(['pedidos', 'usuarios'].includes(initialTab) ? initialTab : 'estadisticas');
  const [showPedidoModal, setShowPedidoModal] = useState(false);
  const [showUsuarioModal, setShowUsuarioModal] = useState(false);
  const [selectedPedido, setSelectedPedido] = useState(null);
  const [selectedUsuario, setSelectedUsuario] = useState(null);
  const [formPedido, setFormPedido] = useState(pedidoVacio);
  const [formUsuario, setFormUsuario] = useState(usuarioVacio);

  const getToday = () => new Date().toISOString().split('T')[0];

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (['estadisticas', 'pedidos', 'usuarios'].includes(tab)) {
      setActiveTab(tab);
    }
  }, [searchParams]);

  const changeTab = (tab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  const getNextPedidoCode = (listaPedidos) =>
    `PED-2024-${String(Math.max(...listaPedidos.map(p => p.id), 0) + 1).padStart(3, '0')}`;

  const syncUsuariosConPedidos = (listaUsuarios, listaPedidos) =>
    listaUsuarios.map((usuario) => {
      const pedidosUsuario = listaPedidos.filter((pedido) => pedido.solicitante === usuario.nombre);
      const rechazos = pedidosUsuario.filter((pedido) => pedido.estado === 'rechazado').length;

      return {
        ...usuario,
        total_pedidos: pedidosUsuario.length,
        rechazos,
      };
    });

  useEffect(() => {
    const mockPedidos = [
      {
        id: 1,
        codigo: 'PED-2024-001',
        producto: 'Alcohol etílico',
        cantidad: 5,
        solicitante: 'Juan García',
        departamento: 'Laboratorio General',
        estado: 'aprobado',
        prioridad: 'alta',
        fecha_solicitud: '2024-04-10',
        fecha_respuesta: '2024-04-11',
        observaciones: 'Uso para análisis rutinario'
      },
      {
        id: 2,
        codigo: 'PED-2024-002',
        producto: 'Pipetas 10ml',
        cantidad: 10,
        solicitante: 'María López',
        departamento: 'Laboratorio B',
        estado: 'rechazado',
        prioridad: 'media',
        fecha_solicitud: '2024-04-09',
        fecha_respuesta: '2024-04-10',
        motivo_rechazo: 'Stock insuficiente',
        observaciones: 'Se requiere para prácticas'
      },
      {
        id: 3,
        codigo: 'PED-2024-003',
        producto: 'Ácido clorhídrico',
        cantidad: 2,
        solicitante: 'Carlos Ruiz',
        departamento: 'Laboratorio C',
        estado: 'aprobado',
        prioridad: 'media',
        fecha_solicitud: '2024-04-12',
        fecha_respuesta: '2024-04-13',
        observaciones: ''
      },
      {
        id: 4,
        codigo: 'PED-2024-004',
        producto: 'Guantes nitrilo',
        cantidad: 20,
        solicitante: 'Ana Martínez',
        departamento: 'Laboratorio A',
        estado: 'pendiente',
        prioridad: 'baja',
        fecha_solicitud: '2024-04-11',
        fecha_respuesta: null,
        observaciones: 'Reposición semanal'
      },
    ];

    const mockUsuarios = [
      { id: 1, nombre: 'Juan García', email: 'juan@lab.com', departamento: 'Laboratorio General', rol: 'usuario' },
      { id: 2, nombre: 'María López', email: 'maria@lab.com', departamento: 'Laboratorio B', rol: 'usuario' },
      { id: 3, nombre: 'Carlos Ruiz', email: 'carlos@lab.com', departamento: 'Laboratorio C', rol: 'admin' },
      { id: 4, nombre: 'Ana Martínez', email: 'ana@lab.com', departamento: 'Laboratorio A', rol: 'usuario' },
    ];

    setPedidos(mockPedidos);
    setUsuarios(syncUsuariosConPedidos(mockUsuarios, mockPedidos));
  }, []);

  const resetPedidoForm = () => {
    setFormPedido({
      ...pedidoVacio,
      codigo: getNextPedidoCode(pedidos),
      fecha_solicitud: getToday(),
      solicitante: usuarios[0]?.nombre || '',
      departamento: usuarios[0]?.departamento || ''
    });
    setSelectedPedido(null);
  };

  const resetUsuarioForm = () => {
    setFormUsuario(usuarioVacio);
    setSelectedUsuario(null);
  };

  const handleNuevoPedido = () => {
    resetPedidoForm();
    setShowPedidoModal(true);
  };

  const handleEditarPedido = (pedido) => {
    setSelectedPedido(pedido);
    setFormPedido({
      codigo: pedido.codigo,
      producto: pedido.producto,
      cantidad: String(pedido.cantidad),
      solicitante: pedido.solicitante,
      departamento: pedido.departamento,
      estado: pedido.estado,
      prioridad: pedido.prioridad,
      fecha_solicitud: pedido.fecha_solicitud,
      observaciones: pedido.observaciones || '',
      motivo_rechazo: pedido.motivo_rechazo || ''
    });
    setShowPedidoModal(true);
  };

  const handleGuardarPedido = () => {
    if (!formPedido.producto.trim() || !formPedido.solicitante || !formPedido.cantidad) {
      alert('Completa los campos obligatorios del pedido');
      return;
    }

    if (formPedido.estado === 'rechazado' && !formPedido.motivo_rechazo.trim()) {
      alert('Ingresa el motivo del rechazo');
      return;
    }

    const payload = {
      ...formPedido,
      codigo: formPedido.codigo || getNextPedidoCode(pedidos),
      producto: formPedido.producto.trim(),
      cantidad: Number(formPedido.cantidad),
      departamento: formPedido.departamento.trim(),
      fecha_solicitud: formPedido.fecha_solicitud || getToday(),
      fecha_respuesta: formPedido.estado === 'pendiente' ? null : getToday(),
    };

    const nuevosPedidos = selectedPedido
      ? pedidos.map((pedido) => pedido.id === selectedPedido.id ? { ...pedido, ...payload } : pedido)
      : [{ id: Date.now(), ...payload }, ...pedidos];

    setPedidos(nuevosPedidos);
    setUsuarios((prev) => syncUsuariosConPedidos(prev, nuevosPedidos));
    setShowPedidoModal(false);
    resetPedidoForm();
    alert(selectedPedido ? '✏️ Pedido actualizado' : '✅ Pedido creado');
  };

  const handleEliminarPedido = (id) => {
    const pedido = pedidos.find((item) => item.id === id);
    if (!pedido) return;

    const confirmar = window.confirm(`¿Eliminar el pedido ${pedido.codigo}?`);
    if (!confirmar) return;

    const nuevosPedidos = pedidos.filter((item) => item.id !== id);
    setPedidos(nuevosPedidos);
    setUsuarios((prev) => syncUsuariosConPedidos(prev, nuevosPedidos));
    alert('🗑️ Pedido eliminado');
  };

  const handleVerPedido = (pedido) => {
    const detalle = [
      `Código: ${pedido.codigo}`,
      `Solicitante: ${pedido.solicitante}`,
      `Producto: ${pedido.producto}`,
      `Cantidad: ${pedido.cantidad}`,
      `Departamento: ${pedido.departamento}`,
      `Estado: ${pedido.estado}`,
      `Prioridad: ${pedido.prioridad}`,
      `Fecha solicitud: ${pedido.fecha_solicitud}`,
      pedido.observaciones ? `Observaciones: ${pedido.observaciones}` : null,
      pedido.motivo_rechazo ? `Motivo rechazo: ${pedido.motivo_rechazo}` : null,
    ].filter(Boolean).join('\n');

    alert(detalle);
  };

  const handleCambiarEstadoPedido = (pedido, estado) => {
    let motivoRechazo = pedido.motivo_rechazo || '';

    if (estado === 'rechazado') {
      const motivo = window.prompt('Motivo del rechazo:', motivoRechazo);
      if (motivo === null) return;
      if (!motivo.trim()) {
        alert('Debes indicar un motivo de rechazo');
        return;
      }
      motivoRechazo = motivo;
    }

    const nuevosPedidos = pedidos.map((item) =>
      item.id === pedido.id
        ? {
            ...item,
            estado,
            fecha_respuesta: getToday(),
            motivo_rechazo: estado === 'rechazado' ? motivoRechazo : ''
          }
        : item
    );

    setPedidos(nuevosPedidos);
    setUsuarios((prev) => syncUsuariosConPedidos(prev, nuevosPedidos));
    alert(estado === 'aprobado' ? '✅ Pedido aprobado' : '❌ Pedido rechazado');
  };

  const handleExportarPedidos = () => {
    const blob = new Blob([JSON.stringify(filteredPedidos, null, 2)], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'pedidos-sigirl.json';
    link.click();
    window.URL.revokeObjectURL(url);
  };

  const handleNuevoUsuario = () => {
    resetUsuarioForm();
    setShowUsuarioModal(true);
  };

  const handleEditarUsuario = (usuario) => {
    setSelectedUsuario(usuario);
    setFormUsuario({
      nombre: usuario.nombre,
      email: usuario.email,
      departamento: usuario.departamento,
      rol: usuario.rol || 'usuario'
    });
    setShowUsuarioModal(true);
  };

  const handleGuardarUsuario = () => {
    if (!formUsuario.nombre.trim() || !formUsuario.email.trim() || !formUsuario.departamento.trim()) {
      alert('Completa todos los campos del usuario');
      return;
    }

    if (!formUsuario.email.includes('@')) {
      alert('Ingresa un correo válido');
      return;
    }

    const emailDuplicado = usuarios.some((usuario) =>
      usuario.email.toLowerCase() === formUsuario.email.trim().toLowerCase() && usuario.id !== selectedUsuario?.id
    );

    if (emailDuplicado) {
      alert('Ese correo ya está registrado');
      return;
    }

    const payload = {
      nombre: formUsuario.nombre.trim(),
      email: formUsuario.email.trim(),
      departamento: formUsuario.departamento.trim(),
      rol: formUsuario.rol
    };

    const nuevosPedidos = selectedUsuario
      ? pedidos.map((pedido) =>
          pedido.solicitante === selectedUsuario.nombre
            ? { ...pedido, solicitante: payload.nombre, departamento: payload.departamento }
            : pedido
        )
      : pedidos;

    const nuevosUsuarios = selectedUsuario
      ? usuarios.map((usuario) => usuario.id === selectedUsuario.id ? { ...usuario, ...payload } : usuario)
      : [{ id: Date.now(), ...payload, total_pedidos: 0, rechazos: 0 }, ...usuarios];

    setPedidos(nuevosPedidos);
    setUsuarios(syncUsuariosConPedidos(nuevosUsuarios, nuevosPedidos));
    setShowUsuarioModal(false);
    resetUsuarioForm();
    alert(selectedUsuario ? '✏️ Usuario actualizado' : '✅ Usuario creado');
  };

  const handleEliminarUsuario = (id) => {
    const usuario = usuarios.find((item) => item.id === id);
    if (!usuario) return;

    const confirmar = window.confirm(`¿Eliminar a ${usuario.nombre}? También se quitarán sus pedidos asociados.`);
    if (!confirmar) return;

    const nuevosPedidos = pedidos.filter((pedido) => pedido.solicitante !== usuario.nombre);
    const nuevosUsuarios = usuarios.filter((item) => item.id !== id);

    setPedidos(nuevosPedidos);
    setUsuarios(syncUsuariosConPedidos(nuevosUsuarios, nuevosPedidos));
    alert('🗑️ Usuario eliminado');
  };

  const handleVerUsuario = (usuario) => {
    const detalle = [
      `Nombre: ${usuario.nombre}`,
      `Correo: ${usuario.email}`,
      `Departamento: ${usuario.departamento}`,
      `Rol: ${usuario.rol || 'usuario'}`,
      `Total pedidos: ${usuario.total_pedidos || 0}`,
      `Rechazos: ${usuario.rechazos || 0}`,
    ].join('\n');

    alert(detalle);
  };

  const getEstadoBadge = (estado) => {
    const styles = {
      aprobado: 'bg-emerald-100 text-emerald-700 border border-emerald-300',
      rechazado: 'bg-rose-100 text-rose-700 border border-rose-300',
      pendiente: 'bg-blue-100 text-blue-700 border border-blue-300'
    };

    const icons = {
      aprobado: '✅',
      rechazado: '❌',
      pendiente: '⏳'
    };

    const labels = {
      aprobado: 'Aprobado',
      rechazado: 'Rechazado',
      pendiente: 'Pendiente'
    };

    return (
      <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${styles[estado]}`}>
        {icons[estado]}
        {labels[estado]}
      </span>
    );
  };

  const stats = {
    totalPedidos: pedidos.length,
    aprobados: pedidos.filter((p) => p.estado === 'aprobado').length,
    rechazados: pedidos.filter((p) => p.estado === 'rechazado').length,
    pendientes: pedidos.filter((p) => p.estado === 'pendiente').length,
    totalUsuarios: usuarios.length,
    usuariosConRechazos: usuarios.filter((u) => (u.rechazos || 0) > 0).length,
    tasaAprobacion: pedidos.length ? ((pedidos.filter((p) => p.estado === 'aprobado').length / pedidos.length) * 100).toFixed(1) : '0.0',
    tasaRechazo: pedidos.length ? ((pedidos.filter((p) => p.estado === 'rechazado').length / pedidos.length) * 100).toFixed(1) : '0.0'
  };

  const filteredPedidos = pedidos.filter((pedido) => {
    const text = searchTerm.toLowerCase();
    const matchesSearch =
      pedido.producto.toLowerCase().includes(text) ||
      pedido.codigo.toLowerCase().includes(text) ||
      pedido.solicitante.toLowerCase().includes(text);
    const matchesFilter = filterStatus === 'todos' || pedido.estado === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const filteredUsuarios = usuarios.filter((usuario) => {
    const text = userSearchTerm.toLowerCase();
    return (
      usuario.nombre.toLowerCase().includes(text) ||
      usuario.email.toLowerCase().includes(text) ||
      usuario.departamento.toLowerCase().includes(text)
    );
  });

  return (
    <Layout>
      <div>
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-3">
            <div className="p-3 bg-gradient-to-br from-red-100 to-pink-50 rounded-xl text-3xl shadow-sm">
              👔
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Panel de Jefe Superior</h1>
              <p className="text-slate-500 text-sm mt-1">Visualiza estadísticas, pedidos y usuarios del sistema</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-3 mb-8">
          <button
            onClick={() => changeTab('estadisticas')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'estadisticas'
                ? 'bg-gradient-to-r from-red-500 to-pink-600 text-white shadow-lg shadow-red-500/40'
                : 'bg-white/10 backdrop-blur-sm border border-white/15 text-slate-700 hover:bg-white/20'
            }`}
          >
            📊 Estadísticas
          </button>
          <button
            onClick={() => changeTab('pedidos')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'pedidos'
                ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg shadow-orange-500/40'
                : 'bg-white/10 backdrop-blur-sm border border-white/15 text-slate-700 hover:bg-white/20'
            }`}
          >
            📋 Todos los Pedidos
          </button>
          <button
            onClick={() => changeTab('usuarios')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'usuarios'
                ? 'bg-gradient-to-r from-yellow-500 to-orange-600 text-white shadow-lg shadow-yellow-500/40'
                : 'bg-white/10 backdrop-blur-sm border border-white/15 text-slate-700 hover:bg-white/20'
            }`}
          >
            👥 Gestión de Usuarios
          </button>
        </div>

        {/* ESTADÍSTICAS TAB */}
        {activeTab === 'estadisticas' && (
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
              {/* Total Pedidos */}
              <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-[0_8px_32px_rgba(59,130,246,0.08)] border border-white/15 p-6 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/20 hover:transform hover:scale-[1.02] transition-all duration-300 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-blue-500/0 group-hover:from-blue-500/5 group-hover:to-transparent transition-all duration-300 pointer-events-none"></div>
                <div className="flex items-center justify-between relative z-10">
                  <div>
                    <p className="text-xs md:text-sm font-semibold text-blue-600 mb-2 uppercase tracking-wide">Total Pedidos</p>
                    <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">{stats.totalPedidos}</p>
                  </div>
                  <div className="p-3 bg-gradient-to-br from-blue-500/20 to-blue-500/10 rounded-xl">
                    <BarChart3 className="w-6 h-6 text-blue-500" />
                  </div>
                </div>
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
                    <TrendingUp className="w-6 h-6 text-emerald-500" />
                  </div>
                </div>
              </div>

              {/* Rechazados */}
              <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-[0_8px_32px_rgba(244,63,94,0.08)] border border-white/15 p-6 hover:border-rose-500/40 hover:shadow-xl hover:shadow-rose-500/20 hover:transform hover:scale-[1.02] transition-all duration-300 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-rose-500/0 to-rose-500/0 group-hover:from-rose-500/5 group-hover:to-transparent transition-all duration-300 pointer-events-none"></div>
                <div className="flex items-center justify-between relative z-10">
                  <div>
                    <p className="text-xs md:text-sm font-semibold text-rose-600 mb-2 uppercase tracking-wide">Rechazados</p>
                    <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-rose-400 to-red-600 bg-clip-text text-transparent">{stats.rechazados}</p>
                  </div>
                  <div className="p-3 bg-gradient-to-br from-rose-500/20 to-red-500/10 rounded-xl">
                    <AlertCircle className="w-6 h-6 text-rose-500" />
                  </div>
                </div>
              </div>

              {/* Tasa de Aprobación */}
              <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-[0_8px_32px_rgba(168,85,247,0.08)] border border-white/15 p-6 hover:border-purple-500/40 hover:shadow-xl hover:shadow-purple-500/20 hover:transform hover:scale-[1.02] transition-all duration-300 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-purple-500/0 group-hover:from-purple-500/5 group-hover:to-transparent transition-all duration-300 pointer-events-none"></div>
                <div className="flex items-center justify-between relative z-10">
                  <div>
                    <p className="text-xs md:text-sm font-semibold text-purple-600 mb-2 uppercase tracking-wide">Tasa Aprobación</p>
                    <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">{stats.tasaAprobacion}%</p>
                  </div>
                  <div className="p-3 bg-gradient-to-br from-purple-500/20 to-pink-500/10 rounded-xl">
                    <BarChart3 className="w-6 h-6 text-purple-500" />
                  </div>
                </div>
              </div>
            </div>

            {/* Segunda fila de estadísticas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
              {/* Total Usuarios */}
              <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-[0_8px_32px_rgba(59,130,246,0.08)] border border-white/15 p-6 hover:border-cyan-500/40 hover:shadow-xl hover:shadow-cyan-500/20 hover:transform hover:scale-[1.02] transition-all duration-300 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-cyan-500/0 group-hover:from-cyan-500/5 group-hover:to-transparent transition-all duration-300 pointer-events-none"></div>
                <div className="flex items-center justify-between relative z-10">
                  <div>
                    <p className="text-xs md:text-sm font-semibold text-cyan-600 mb-2 uppercase tracking-wide">Total Usuarios</p>
                    <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">{stats.totalUsuarios}</p>
                  </div>
                  <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-blue-500/10 rounded-xl">
                    <Users className="w-6 h-6 text-cyan-500" />
                  </div>
                </div>
              </div>

              {/* Usuarios con Rechazos */}
              <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-[0_8px_32px_rgba(244,63,94,0.08)] border border-white/15 p-6 hover:border-red-500/40 hover:shadow-xl hover:shadow-red-500/20 hover:transform hover:scale-[1.02] transition-all duration-300 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-red-500/0 to-red-500/0 group-hover:from-red-500/5 group-hover:to-transparent transition-all duration-300 pointer-events-none"></div>
                <div className="flex items-center justify-between relative z-10">
                  <div>
                    <p className="text-xs md:text-sm font-semibold text-red-600 mb-2 uppercase tracking-wide">Con Rechazos</p>
                    <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-red-400 to-pink-600 bg-clip-text text-transparent">{stats.usuariosConRechazos}</p>
                  </div>
                  <div className="p-3 bg-gradient-to-br from-red-500/20 to-pink-500/10 rounded-xl">
                    <AlertCircle className="w-6 h-6 text-red-500" />
                  </div>
                </div>
              </div>

              {/* Tasa de Rechazo */}
              <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-[0_8px_32px_rgba(249,115,22,0.08)] border border-white/15 p-6 hover:border-orange-500/40 hover:shadow-xl hover:shadow-orange-500/20 hover:transform hover:scale-[1.02] transition-all duration-300 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 to-orange-500/0 group-hover:from-orange-500/5 group-hover:to-transparent transition-all duration-300 pointer-events-none"></div>
                <div className="flex items-center justify-between relative z-10">
                  <div>
                    <p className="text-xs md:text-sm font-semibold text-orange-600 mb-2 uppercase tracking-wide">Tasa Rechazo</p>
                    <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-orange-400 to-red-600 bg-clip-text text-transparent">{stats.tasaRechazo}%</p>
                  </div>
                  <div className="p-3 bg-gradient-to-br from-orange-500/20 to-red-500/10 rounded-xl">
                    <TrendingUp className="w-6 h-6 text-orange-500" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PEDIDOS TAB */}
        {activeTab === 'pedidos' && (
          <div>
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
                      className="w-full pl-10 pr-4 py-3 bg-white/50 backdrop-blur-sm border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400/50 focus:border-transparent text-sm transition-all hover:bg-white/60"
                    />
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <div className="relative w-full sm:w-48">
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="appearance-none bg-white/50 backdrop-blur-sm border border-white/20 rounded-lg px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-orange-400/50 cursor-pointer text-sm w-full transition-all hover:bg-white/60"
                    >
                      <option value="todos">Todos los estados</option>
                      <option value="aprobado">Aprobado</option>
                      <option value="rechazado">Rechazado</option>
                      <option value="pendiente">Pendiente</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                  <button
                    onClick={handleExportarPedidos}
                    className="px-5 py-3 bg-gradient-to-r from-orange-600/20 to-orange-600/10 hover:from-orange-600/30 hover:to-orange-600/20 text-orange-700 rounded-lg transition-all font-semibold shadow-sm hover:shadow-md text-sm whitespace-nowrap border border-orange-500/20 hover:border-orange-500/40"
                  >
                    <Download className="w-4 h-4 inline mr-2" />
                    Exportar
                  </button>
                  <button
                    onClick={handleNuevoPedido}
                    className="px-5 py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-lg transition-all font-semibold shadow-lg shadow-orange-500/30 text-sm whitespace-nowrap"
                  >
                    <Plus className="w-4 h-4 inline mr-2" />
                    Nuevo pedido
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-lg shadow-orange-500/10 border border-white/15 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-orange-500/15 via-red-500/10 to-red-500/15 backdrop-blur-md border-b border-orange-500/30">
                    <tr>
                      <th className="text-left py-4 px-5 font-bold text-xs uppercase tracking-wider text-orange-700">Código</th>
                      <th className="text-left py-4 px-5 font-bold text-xs uppercase tracking-wider text-orange-700">Solicitante</th>
                      <th className="text-left py-4 px-5 font-bold text-xs uppercase tracking-wider text-orange-700">Producto</th>
                      <th className="text-center py-4 px-5 font-bold text-xs uppercase tracking-wider text-orange-700">Cantidad</th>
                      <th className="text-center py-4 px-5 font-bold text-xs uppercase tracking-wider text-orange-700">Prioridad</th>
                      <th className="text-left py-4 px-5 font-bold text-xs uppercase tracking-wider text-orange-700">Fecha Solicitud</th>
                      <th className="text-center py-4 px-5 font-bold text-xs uppercase tracking-wider text-orange-700">Estado</th>
                      <th className="text-center py-4 px-5 font-bold text-xs uppercase tracking-wider text-orange-700">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-orange-500/10">
                    {filteredPedidos.length === 0 ? (
                      <tr>
                        <td colSpan="8" className="py-16 text-center text-slate-600 font-medium">
                          No hay pedidos registrados
                        </td>
                      </tr>
                    ) : filteredPedidos.map((pedido) => (
                      <tr key={pedido.id} className="group hover:bg-orange-500/5 transition-all duration-200">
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
                        <td className="py-5 px-5 text-sm text-slate-600">{pedido.fecha_solicitud}</td>
                        <td className="py-5 px-5 text-center">{getEstadoBadge(pedido.estado)}</td>
                        <td className="py-5 px-5">
                          <div className="flex items-center justify-center gap-1.5 flex-wrap">
                            <button onClick={() => handleVerPedido(pedido)} className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors" title="Ver">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button onClick={() => handleEditarPedido(pedido)} className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors" title="Editar">
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button onClick={() => handleEliminarPedido(pedido.id)} className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors" title="Eliminar">
                              <Trash2 className="w-4 h-4" />
                            </button>
                            {pedido.estado === 'pendiente' && (
                              <>
                                <button onClick={() => handleCambiarEstadoPedido(pedido, 'aprobado')} className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors" title="Aprobar">
                                  <CheckCircle2 className="w-4 h-4" />
                                </button>
                                <button onClick={() => handleCambiarEstadoPedido(pedido, 'rechazado')} className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors" title="Rechazar">
                                  <XCircle className="w-4 h-4" />
                                </button>
                              </>
                            )}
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

        {activeTab === 'usuarios' && (
          <div>
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-lg shadow-yellow-500/10 border border-white/15 p-5 md:p-6 mb-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6">
                <div className="flex-1 max-w-sm">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Buscar usuario..."
                      value={userSearchTerm}
                      onChange={(e) => setUserSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-white/50 backdrop-blur-sm border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-transparent text-sm transition-all hover:bg-white/60"
                    />
                  </div>
                </div>
                <button
                  onClick={handleNuevoUsuario}
                  className="px-5 py-3 bg-gradient-to-r from-yellow-500 to-orange-600 text-white rounded-lg transition-all font-semibold shadow-lg shadow-yellow-500/30 text-sm whitespace-nowrap"
                >
                  <Plus className="w-4 h-4 inline mr-2" />
                  Nuevo usuario
                </button>
              </div>
            </div>

            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl shadow-lg shadow-yellow-500/10 border border-white/15 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-yellow-500/15 via-orange-500/10 to-orange-500/15 backdrop-blur-md border-b border-yellow-500/30">
                    <tr>
                      <th className="text-left py-4 px-5 font-bold text-xs uppercase tracking-wider text-yellow-700">Nombre</th>
                      <th className="text-left py-4 px-5 font-bold text-xs uppercase tracking-wider text-yellow-700">Email</th>
                      <th className="text-left py-4 px-5 font-bold text-xs uppercase tracking-wider text-yellow-700">Departamento</th>
                      <th className="text-center py-4 px-5 font-bold text-xs uppercase tracking-wider text-yellow-700">Rol</th>
                      <th className="text-center py-4 px-5 font-bold text-xs uppercase tracking-wider text-yellow-700">Pedidos</th>
                      <th className="text-center py-4 px-5 font-bold text-xs uppercase tracking-wider text-yellow-700">Rechazos</th>
                      <th className="text-center py-4 px-5 font-bold text-xs uppercase tracking-wider text-yellow-700">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-yellow-500/10">
                    {filteredUsuarios.length === 0 ? (
                      <tr>
                        <td colSpan="7" className="py-16 text-center text-slate-600 font-medium">
                          No hay usuarios registrados
                        </td>
                      </tr>
                    ) : filteredUsuarios.map((usuario) => {
                      const tasaRechazo = usuario.total_pedidos ? ((usuario.rechazos / usuario.total_pedidos) * 100).toFixed(1) : '0.0';
                      return (
                        <tr key={usuario.id} className="group hover:bg-yellow-500/5 transition-all duration-200">
                          <td className="py-5 px-5">
                            <p className="font-bold text-slate-900 text-sm">{usuario.nombre}</p>
                          </td>
                          <td className="py-5 px-5">
                            <p className="text-slate-600 text-sm">{usuario.email}</p>
                          </td>
                          <td className="py-5 px-5">
                            <span className="inline-flex items-center px-3 py-1.5 rounded-md bg-indigo-100 text-indigo-700 text-xs font-bold border border-indigo-300">
                              {usuario.departamento}
                            </span>
                          </td>
                          <td className="py-5 px-5 text-center">
                            <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold border bg-slate-100 text-slate-700 border-slate-300">
                              {usuario.rol || 'usuario'}
                            </span>
                          </td>
                          <td className="py-5 px-5 text-center">
                            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg font-bold text-sm bg-blue-100 text-blue-700">
                              {usuario.total_pedidos || 0}
                            </span>
                          </td>
                          <td className="py-5 px-5 text-center">
                            <span className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-xs font-bold border ${Number(tasaRechazo) > 50 ? 'bg-rose-100 text-rose-700 border-rose-300' : 'bg-amber-100 text-amber-700 border-amber-300'}`}>
                              {usuario.rechazos || 0}
                            </span>
                          </td>
                          <td className="py-5 px-5">
                            <div className="flex items-center justify-center gap-1.5">
                              <button onClick={() => handleVerUsuario(usuario)} className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors" title="Ver">
                                <Eye className="w-4 h-4" />
                              </button>
                              <button onClick={() => handleEditarUsuario(usuario)} className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors" title="Editar">
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button onClick={() => handleEliminarUsuario(usuario.id)} className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors" title="Eliminar">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
        {showPedidoModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">{selectedPedido ? 'Editar pedido' : 'Nuevo pedido'}</h2>
                  <p className="text-sm text-slate-500">Gestiona la información del pedido</p>
                </div>
                <button
                  onClick={() => {
                    setShowPedidoModal(false);
                    resetPedidoForm();
                  }}
                  className="p-2 rounded-lg hover:bg-slate-200 transition-colors"
                >
                  <XCircle className="w-5 h-5 text-slate-600" />
                </button>
              </div>

              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Código</label>
                  <input value={formPedido.codigo} readOnly className="w-full px-4 py-3 border border-slate-300 rounded-xl bg-slate-100" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Fecha solicitud</label>
                  <input
                    type="date"
                    value={formPedido.fecha_solicitud}
                    onChange={(e) => setFormPedido({ ...formPedido, fecha_solicitud: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Producto</label>
                  <input
                    type="text"
                    value={formPedido.producto}
                    onChange={(e) => setFormPedido({ ...formPedido, producto: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
                    placeholder="Nombre del producto"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Solicitante</label>
                  <select
                    value={formPedido.solicitante}
                    onChange={(e) => {
                      const usuario = usuarios.find((item) => item.nombre === e.target.value);
                      setFormPedido({
                        ...formPedido,
                        solicitante: e.target.value,
                        departamento: usuario?.departamento || ''
                      });
                    }}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
                  >
                    <option value="">Selecciona un usuario</option>
                    {usuarios.map((usuario) => (
                      <option key={usuario.id} value={usuario.nombre}>{usuario.nombre}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Departamento</label>
                  <input
                    type="text"
                    value={formPedido.departamento}
                    onChange={(e) => setFormPedido({ ...formPedido, departamento: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
                    placeholder="Departamento"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Cantidad</label>
                  <input
                    type="number"
                    min="1"
                    value={formPedido.cantidad}
                    onChange={(e) => setFormPedido({ ...formPedido, cantidad: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Prioridad</label>
                  <select
                    value={formPedido.prioridad}
                    onChange={(e) => setFormPedido({ ...formPedido, prioridad: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
                  >
                    <option value="baja">Baja</option>
                    <option value="media">Media</option>
                    <option value="alta">Alta</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Estado</label>
                  <select
                    value={formPedido.estado}
                    onChange={(e) => setFormPedido({ ...formPedido, estado: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
                  >
                    <option value="pendiente">Pendiente</option>
                    <option value="aprobado">Aprobado</option>
                    <option value="rechazado">Rechazado</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Observaciones</label>
                  <textarea
                    rows="3"
                    value={formPedido.observaciones}
                    onChange={(e) => setFormPedido({ ...formPedido, observaciones: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
                    placeholder="Notas adicionales"
                  />
                </div>
                {formPedido.estado === 'rechazado' && (
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Motivo de rechazo</label>
                    <input
                      type="text"
                      value={formPedido.motivo_rechazo}
                      onChange={(e) => setFormPedido({ ...formPedido, motivo_rechazo: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
                      placeholder="Indica por qué se rechaza"
                    />
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-3 px-6 py-4 border-t border-slate-200 bg-slate-50">
                <button
                  onClick={() => {
                    setShowPedidoModal(false);
                    resetPedidoForm();
                  }}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold hover:bg-slate-100 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleGuardarPedido}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 text-white font-semibold shadow-lg shadow-orange-500/30 hover:shadow-xl transition-all"
                >
                  {selectedPedido ? 'Guardar cambios' : 'Crear pedido'}
                </button>
              </div>
            </div>
          </div>
        )}

        {showUsuarioModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="w-full max-w-xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">{selectedUsuario ? 'Editar usuario' : 'Nuevo usuario'}</h2>
                  <p className="text-sm text-slate-500">Administra la lista de usuarios del sistema</p>
                </div>
                <button
                  onClick={() => {
                    setShowUsuarioModal(false);
                    resetUsuarioForm();
                  }}
                  className="p-2 rounded-lg hover:bg-slate-200 transition-colors"
                >
                  <XCircle className="w-5 h-5 text-slate-600" />
                </button>
              </div>

              <div className="p-6 grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Nombre</label>
                  <input
                    type="text"
                    value={formUsuario.nombre}
                    onChange={(e) => setFormUsuario({ ...formUsuario, nombre: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    placeholder="Nombre completo"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Correo</label>
                  <input
                    type="email"
                    value={formUsuario.email}
                    onChange={(e) => setFormUsuario({ ...formUsuario, email: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    placeholder="correo@dominio.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Departamento</label>
                  <input
                    type="text"
                    value={formUsuario.departamento}
                    onChange={(e) => setFormUsuario({ ...formUsuario, departamento: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    placeholder="Departamento"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Rol</label>
                  <select
                    value={formUsuario.rol}
                    onChange={(e) => setFormUsuario({ ...formUsuario, rol: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  >
                    <option value="usuario">Usuario</option>
                    <option value="admin">Administrador</option>
                    <option value="jefe">Jefe Maestro</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 px-6 py-4 border-t border-slate-200 bg-slate-50">
                <button
                  onClick={() => {
                    setShowUsuarioModal(false);
                    resetUsuarioForm();
                  }}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold hover:bg-slate-100 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleGuardarUsuario}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-yellow-500 to-orange-600 text-white font-semibold shadow-lg shadow-yellow-500/30 hover:shadow-xl transition-all"
                >
                  {selectedUsuario ? 'Guardar cambios' : 'Crear usuario'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default JefeSuperiorDashboard;
