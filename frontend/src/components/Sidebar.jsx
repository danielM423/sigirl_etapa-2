import { useContext, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  ClipboardList, 
  Users, 
  AlertTriangle, 
  FileText, 
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  Sparkles
} from 'lucide-react';
import { UserContext } from '../context/AuthContext';

const Sidebar = () => {
  const { user, role, logout } = useContext(UserContext);
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const normalizedRole = role === 'jefe_superior' ? 'jefe' : role;
  const isAdmin = normalizedRole === 'admin';
  const isJefe = normalizedRole === 'jefe';

  const dashboardPath = isAdmin ? '/admin?tab=inventario' : isJefe ? '/jefe?tab=estadisticas' : '/usuario';
  const pedidosPath = isAdmin ? '/admin?tab=pedidos' : isJefe ? '/jefe?tab=pedidos' : '/pedidos';
  const usuariosPath = isAdmin ? '/register' : '/jefe?tab=usuarios';
  const alertasPath = isAdmin ? '/admin?tab=alertas' : '/jefe?tab=alertas';
  const perfilPath = isAdmin ? '/admin/perfil' : isJefe ? '/jefe/perfil' : '/usuario/perfil';

  const menuItems = [
    { path: dashboardPath, label: 'Dashboard', icon: LayoutDashboard },
    { path: '/inventario', label: 'Inventario', icon: Package },
    { path: pedidosPath, label: 'Pedidos', icon: ClipboardList },
    ...(isAdmin || isJefe ? [{ path: usuariosPath, label: 'Usuarios', icon: Users }] : []),
    ...(isAdmin || isJefe ? [{ path: alertasPath, label: 'Alertas', icon: AlertTriangle }] : []),
    ...(isAdmin || isJefe ? [{ path: '/dashboard', label: 'Reportes', icon: FileText }] : []),
  ];

  const secondaryItems = [
    { path: perfilPath, label: 'Perfil', icon: Settings },
  ];

  const isItemActive = (path) => {
    const [pathname, search] = path.split('?');

    if (location.pathname !== pathname) return false;
    if (!search) return true;

    const currentTab = new URLSearchParams(location.search).get('tab');
    const targetTab = new URLSearchParams(search).get('tab');
    return targetTab ? currentTab === targetTab : true;
  };

  return (
    <aside
      className={`relative flex flex-col transition-all duration-300 ease-in-out ${
        collapsed ? 'w-20' : 'w-72'
      } min-h-screen bg-white/80 backdrop-blur-xl border-r border-white/60 shadow-2xl shadow-emerald-100/50 z-20`}
    >
      {/* Header del Sidebar */}
      <div className="flex items-center gap-3 px-6 py-6 border-b border-emerald-100/50">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#78d64b] to-[#43bb52] shadow-lg shadow-emerald-300/50 ring-4 ring-emerald-100/50">
          <FlaskConical className="h-6 w-6 text-white" />
        </div>
        {!collapsed && (
          <div className="flex flex-col">
            <span className="text-xl font-bold bg-gradient-to-r from-emerald-700 to-emerald-500 bg-clip-text text-transparent tracking-tight">SIGIRL</span>
            <span className="text-[10px] text-emerald-500 font-semibold uppercase tracking-wider">Sistema de Gestión</span>
          </div>
        )}
      </div>

      {/* Información del usuario */}
      <div className={`px-4 py-4 ${collapsed ? 'flex justify-center' : ''}`}>
        <div className={`flex items-center gap-3 rounded-2xl bg-gradient-to-r from-emerald-50 to-white p-3 shadow-md border border-emerald-100 ${collapsed ? 'w-12 justify-center p-2' : ''}`}>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#78d64b] to-[#43bb52] text-white font-bold text-sm shrink-0 shadow-md ring-2 ring-white">
            {user?.full_name?.[0] || user?.first_name?.[0] || user?.username?.[0] || 'U'}
          </div>
          {!collapsed && (
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-bold text-emerald-900 truncate">
                {user?.full_name || user?.first_name || user?.username || 'Usuario'}
              </span>
              <span className="text-xs text-emerald-600 font-semibold capitalize flex items-center gap-1">
                <Sparkles className="h-3 w-3" />
                {role === 'admin' ? 'Administrador' : role === 'jefe_superior' ? 'Jefe Superior' : role === 'jefe' ? 'Jefe' : 'Usuario'}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Navegación Principal */}
      <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
        <div className={`mb-4 ${collapsed ? 'text-center' : 'px-3'}`}>
          {!collapsed && (
            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Menú Principal</span>
          )}
        </div>
        
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = isItemActive(item.path);
          
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`group flex items-center gap-3 rounded-xl px-3 py-3 transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-[#78d64b] to-[#43bb52] text-white shadow-lg shadow-emerald-300/50 scale-[1.02]'
                  : 'text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800'
              } ${collapsed ? 'justify-center' : ''}`}
            >
              <div className={`p-2 rounded-lg transition-all ${isActive ? 'bg-white/20' : 'bg-emerald-100 group-hover:bg-emerald-200'}`}>
                <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-white' : 'text-emerald-600'}`} />
              </div>
              {!collapsed && (
                <span className="font-semibold text-sm">{item.label}</span>
              )}
              {isActive && !collapsed && (
                <div className="ml-auto w-2 h-2 rounded-full bg-white shadow-sm" />
              )}
            </NavLink>
          );
        })}

        {/* Sección Secundaria */}
        <div className={`mt-8 mb-4 ${collapsed ? 'text-center' : 'px-3'}`}>
          {!collapsed && (
            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Configuración</span>
          )}
        </div>

        {secondaryItems.map((item) => {
          const Icon = item.icon;
          const isActive = isItemActive(item.path);
          
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`group flex items-center gap-3 rounded-xl px-3 py-3 transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-[#78d64b] to-[#43bb52] text-white shadow-lg shadow-emerald-300/50'
                  : 'text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800'
              } ${collapsed ? 'justify-center' : ''}`}
            >
              <div className={`p-2 rounded-lg transition-all ${isActive ? 'bg-white/20' : 'bg-emerald-100 group-hover:bg-emerald-200'}`}>
                <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-white' : 'text-emerald-600'}`} />
              </div>
              {!collapsed && (
                <span className="font-semibold text-sm">{item.label}</span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer del Sidebar */}
      <div className="p-3 border-t border-emerald-100/50 space-y-2 bg-gradient-to-b from-transparent to-emerald-50/30">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center gap-2 rounded-xl py-2.5 text-emerald-600 hover:bg-emerald-100 hover:text-emerald-800 transition-all font-medium text-sm"
        >
          {collapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
          {!collapsed && <span>Colapsar menú</span>}
        </button>
        
        <button
          onClick={logout}
          className={`w-full flex items-center gap-3 rounded-xl px-3 py-3 text-rose-600 hover:bg-rose-50 hover:text-rose-700 transition-all font-semibold ${collapsed ? 'justify-center' : ''}`}
        >
          <div className="p-2 rounded-lg bg-rose-100">
            <LogOut className="h-4 w-4 shrink-0" />
          </div>
          {!collapsed && <span className="text-sm">Cerrar sesión</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;