import { useContext, useMemo, useState } from 'react';
import { Bell, LifeBuoy, Search, X, AlertCircle, HelpCircle, Sparkles } from 'lucide-react';
import { toast } from 'react-toastify';
import Sidebar from './Sidebar';
import { UserContext } from '../context/AuthContext';
import { appendSystemAlert } from '../utils/sigirlStorage';

const Layout = ({ children }) => {
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [helpForm, setHelpForm] = useState({
    tipo: 'ayuda',
    prioridad: 'media',
    descripcion: '',
  });
  const { user, role } = useContext(UserContext);

  const roleLabel = useMemo(() => {
    if (role === 'admin') return 'Administrador';
    if (role === 'jefe' || role === 'jefe_superior') return 'Jefe Superior';
    return 'Usuario';
  }, [role]);

  const displayName = user?.full_name || user?.first_name || user?.username || 'Usuario';
  const avatarSrc = user?.profile?.avatar || user?.avatar || '';
  const initials = `${displayName?.[0] || 'U'}${displayName?.[1] || ''}`.toUpperCase();

  const handleHelpSubmit = () => {
    if (!helpForm.descripcion.trim()) {
      toast.error('Describe brevemente la alerta o la ayuda que necesitas.');
      return;
    }

    appendSystemAlert({
      tipo: helpForm.tipo,
      prioridad: helpForm.prioridad,
      titulo: helpForm.tipo === 'problema' ? 'Reporte de problema en el sistema' : 'Solicitud de ayuda del usuario',
      descripcion: helpForm.descripcion.trim(),
      remitente: user?.username || 'Usuario',
      destinatario: role === 'usuario' ? 'Admin y Jefe' : 'Equipo responsable',
    });

    setHelpForm({ tipo: 'ayuda', prioridad: 'media', descripcion: '' });
    setShowHelpModal(false);
    toast.success('Tu reporte fue enviado correctamente.');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50/30 flex relative overflow-hidden">
      {/* Fondo decorativo tipo login */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-green-100/10 rounded-full blur-3xl" />
      </div>

      {/* Sidebar */}
      <div className="relative z-10">
        <Sidebar />
      </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-screen relative z-10 overflow-hidden">
        {/* Header Moderno con Glass */}
        <header className="sticky top-0 z-30 bg-white/70 backdrop-blur-xl border-b border-white/50 px-6 py-4 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            {/* Búsqueda */}
            <div className="flex-1 max-w-xl">
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-emerald-400 group-focus-within:text-emerald-600 transition-colors" />
                <input
                  type="text"
                  placeholder="Buscar en el sistema..."
                  className="w-full pl-12 pr-4 py-3 bg-white/80 border border-emerald-100 rounded-xl text-sm placeholder:text-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-400/30 focus:border-emerald-400 transition-all shadow-sm"
                />
              </div>
            </div>

            {/* Acciones del Header */}
            <div className="flex items-center gap-3">
              {/* Badge de estado */}
              <span className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100/80 border border-emerald-200 text-emerald-700 text-xs font-semibold shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Sistema Activo
              </span>

              {/* Notificaciones */}
              <button className="relative p-2.5 rounded-xl bg-white/80 border border-emerald-100 text-emerald-600 hover:bg-emerald-50 hover:scale-105 transition-all shadow-sm">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white animate-pulse" />
              </button>

              {/* Perfil de usuario */}
              <div className="flex items-center gap-3 pl-4 border-l border-emerald-200">
                <div className="text-right hidden md:block">
                  <p className="text-sm font-bold text-emerald-900">{displayName}</p>
                  <p className="text-xs text-emerald-600 font-medium">{roleLabel}</p>
                </div>
                <div className="relative group cursor-pointer">
                  {avatarSrc ? (
                    <img 
                      src={avatarSrc} 
                      alt="Avatar" 
                      className="h-11 w-11 rounded-xl object-cover border-2 border-white shadow-md group-hover:shadow-lg transition-shadow" 
                    />
                  ) : (
                    <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-[#78d64b] to-[#43bb52] text-white font-bold flex items-center justify-center border-2 border-white shadow-md group-hover:shadow-lg transition-all group-hover:scale-105">
                      {initials}
                    </div>
                  )}
                </div>
              </div>

              {/* Botón de Ayuda */}
              <button
                onClick={() => setShowHelpModal(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#78d64b] to-[#43bb52] text-white font-semibold text-sm shadow-lg shadow-emerald-300/50 hover:shadow-xl hover:shadow-emerald-300/50 transition-all hover:-translate-y-0.5 hover:scale-105"
              >
                <HelpCircle className="h-4 w-4" />
                <span className="hidden sm:inline">Centro de Ayuda</span>
              </button>
            </div>
          </div>
        </header>

        {/* Contenido Principal */}
        <div className="flex-1 overflow-y-auto p-6 relative">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Welcome Banner con Glass */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-600 via-[#43bb52] to-teal-500 p-8 text-white shadow-2xl shadow-emerald-300/30">
              {/* Efectos de luz */}
              <div className="absolute top-0 right-0 -mt-8 -mr-8 w-40 h-40 bg-white/20 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 -mb-8 -ml-8 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
              <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-emerald-300/20 rounded-full blur-xl" />
              
              <div className="relative flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="h-5 w-5 text-emerald-100" />
                    <span className="text-emerald-100 text-sm font-medium">Panel Institucional</span>
                  </div>
                  <h1 className="text-3xl font-bold mb-1">¡Hola, {displayName}!</h1>
                  <p className="text-emerald-50 text-lg">
                    {roleLabel} • Sistema de Gestión Integral SIGIRL
                  </p>
                </div>
                <div className="hidden md:block">
                  <div className="w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                    <Sparkles className="h-10 w-10 text-white/80" />
                  </div>
                </div>
              </div>
            </div>

            {/* Children Content */}
            {children}
          </div>
        </div>
      </main>

      {/* Modal de Ayuda Moderno con Glass */}
      {showHelpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-emerald-950/30 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 border border-white/50">
            {/* Header del Modal */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-emerald-100 bg-gradient-to-r from-emerald-50/80 to-white">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-[#78d64b] to-[#43bb52] text-white shadow-lg">
                  <LifeBuoy className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-emerald-900">Centro de Ayuda</h3>
                  <p className="text-xs text-emerald-600">Reporta problemas o solicita asistencia técnica</p>
                </div>
              </div>
              <button 
                onClick={() => setShowHelpModal(false)}
                className="p-2 rounded-xl hover:bg-emerald-50 text-emerald-400 hover:text-emerald-600 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Contenido del Modal */}
            <div className="p-6 space-y-5">
              {/* Tipo de solicitud */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setHelpForm({ ...helpForm, tipo: 'ayuda' })}
                  className={`p-4 rounded-2xl border-2 text-center transition-all duration-200 ${
                    helpForm.tipo === 'ayuda'
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-700 shadow-md'
                      : 'border-emerald-100 hover:border-emerald-300 hover:bg-emerald-50/50'
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl mx-auto mb-2 flex items-center justify-center ${
                      helpForm.tipo === 'ayuda' ? 'bg-emerald-100' : 'bg-slate-100'
                    }`}
                  >
                    <HelpCircle className={`h-6 w-6 ${helpForm.tipo === 'ayuda' ? 'text-emerald-600' : 'text-slate-500'}`} />
                  </div>
                  <span className="text-sm font-semibold">Solicitar Ayuda</span>
                </button>
                <button
                  onClick={() => setHelpForm({ ...helpForm, tipo: 'problema' })}
                  className={`p-4 rounded-2xl border-2 text-center transition-all duration-200 ${
                    helpForm.tipo === 'problema'
                      ? 'border-rose-500 bg-rose-50 text-rose-700 shadow-md'
                      : 'border-rose-100 hover:border-rose-300 hover:bg-rose-50/50'
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl mx-auto mb-2 flex items-center justify-center ${
                      helpForm.tipo === 'problema' ? 'bg-rose-100' : 'bg-slate-100'
                    }`}
                  >
                    <AlertCircle className={`h-6 w-6 ${helpForm.tipo === 'problema' ? 'text-rose-600' : 'text-slate-500'}`} />
                  </div>
                  <span className="text-sm font-semibold">Reportar Problema</span>
                </button>
              </div>

              {/* Prioridad */}
              <div>
                <label className="block text-sm font-bold text-emerald-900 mb-3">Nivel de Prioridad</label>
                <div className="flex gap-3">
                  {['baja', 'media', 'alta'].map((p) => (
                    <button
                      key={p}
                      onClick={() => setHelpForm({ ...helpForm, prioridad: p })}
                      className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold capitalize transition-all shadow-sm ${
                        helpForm.prioridad === p
                          ? p === 'alta'
                            ? 'bg-gradient-to-r from-rose-500 to-rose-600 text-white shadow-lg shadow-rose-200 scale-105'
                            : p === 'media'
                              ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-lg shadow-orange-200 scale-105'
                              : 'bg-gradient-to-r from-blue-400 to-blue-500 text-white shadow-lg shadow-blue-200 scale-105'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {/* Descripción */}
              <div>
                <label className="block text-sm font-bold text-emerald-900 mb-2">
                  Descripción detallada
                </label>
                <textarea
                  value={helpForm.descripcion}
                  onChange={(e) => setHelpForm({ ...helpForm, descripcion: e.target.value })}
                  placeholder="Describe detalladamente tu solicitud o el problema encontrado..."
                  rows={4}
                  className="w-full p-4 rounded-xl border border-emerald-200 bg-white/80 focus:ring-2 focus:ring-emerald-400/30 focus:border-emerald-400 resize-none transition-all placeholder:text-emerald-300"
                />
              </div>
            </div>

            {/* Footer del Modal */}
            <div className="flex items-center justify-end gap-3 px-6 py-5 bg-gradient-to-r from-emerald-50/50 to-white border-t border-emerald-100">
              <button 
                onClick={() => setShowHelpModal(false)}
                className="px-5 py-2.5 rounded-xl text-emerald-700 hover:bg-emerald-100 font-semibold transition-colors"
              >
                Cancelar
              </button>
              <button 
                onClick={handleHelpSubmit}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#78d64b] to-[#43bb52] text-white font-bold shadow-lg shadow-emerald-300/50 hover:shadow-xl hover:shadow-emerald-300/50 transition-all hover:-translate-y-0.5"
              >
                Enviar Reporte
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Layout;