import { useState } from 'react';
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      {/* Sidebar con estado */}
      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />

      {/* Contenido - Se ajusta automáticamente */}
      <main className="flex-1 p-4 md:p-8 pt-20 min-h-screen relative overflow-hidden">
        {/* Decoración de fondo - Círculos glassmorpho */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-200/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-teal-200/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-cyan-200/10 rounded-full blur-3xl"></div>

        {/* Contenido relativo (sobre los círculos) */}
        <div className="relative z-10">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
