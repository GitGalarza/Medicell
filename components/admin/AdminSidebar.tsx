
import React from 'react';

interface AdminSidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

const AdminSidebar: React.FC<AdminSidebarProps> = ({ activeTab, setActiveTab, onLogout }) => {
  const menuItems = [
    { id: 'inventory', name: 'Inventario', icon: '📦' },
    { id: 'stats', name: 'Estadísticas', icon: '📊' },
    { id: 'settings', name: 'Configuración', icon: '⚙️' },
  ];

  return (
    <div className="w-64 glass border-r border-slate-800 flex flex-col h-full">
      <div className="p-6 border-b border-slate-800">
        <h2 className="text-xl font-black text-white tracking-tighter uppercase">MediCell <span className="text-blue-500">Admin</span></h2>
      </div>
      
      <nav className="flex-grow p-4 space-y-2">
        {menuItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold ${
              activeTab === item.id 
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <span>{item.icon}</span>
            {item.name}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button
          onClick={onLogout}
          className="w-full px-4 py-3 text-red-400 hover:text-white hover:bg-red-500/10 rounded-xl transition-all font-bold text-left"
        >
          Cerrar Sesión
        </button>
      </div>
    </div>
  );
};

export default AdminSidebar;
