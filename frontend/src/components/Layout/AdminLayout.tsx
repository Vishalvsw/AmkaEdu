import React, { useState } from 'react';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Briefcase, DollarSign, Settings, LogOut, Menu, Bell, Search, ChevronDown } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const AdminLayout: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => { logout(); navigate('/login'); };

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/admin/dashboard' },
    { name: 'Students', icon: Users, path: '/admin/students' },
    { name: 'Agents', icon: Briefcase, path: '/admin/agents' },
    { name: 'Finance', icon: DollarSign, path: '/admin/finance' },
    { name: 'Settings', icon: Settings, path: '/admin/settings' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="flex h-screen bg-gray-100">
      <aside className={`fixed lg:static inset-y-0 left-0 w-64 bg-white shadow-lg z-50 transform transition-transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b">
            <Link to="/" className="flex items-center space-x-2">
              <div className="h-8 w-8 bg-indigo-600 rounded-lg flex items-center justify-center"><span className="text-white font-bold">A</span></div>
              <span className="font-bold text-lg">AMKA EduLink</span>
            </Link>
            <p className="text-xs text-gray-500 mt-1">Admin Portal</p>
          </div>
          <nav className="flex-1 p-4 space-y-1">
            {navItems.map((item) => (
              <Link key={item.name} to={item.path} className={`flex items-center space-x-3 px-4 py-2 rounded-lg ${isActive(item.path) ? 'bg-indigo-50 text-indigo-600' : 'text-gray-600 hover:bg-gray-100'}`}>
                <item.icon className="h-5 w-5" />
                <span>{item.name}</span>
              </Link>
            ))}
          </nav>
          <div className="p-4 border-t">
            <div className="flex items-center space-x-3">
              <div className="h-8 w-8 bg-gray-300 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium">{user?.name?.charAt(0) || 'A'}</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">{user?.name || 'Admin'}</p>
                <p className="text-xs text-gray-500">{user?.email || 'admin@amka.com'}</p>
              </div>
              <button onClick={handleLogout} className="text-red-500 hover:text-red-700"><LogOut className="h-5 w-5" /></button>
            </div>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm sticky top-0 z-30">
          <div className="flex items-center justify-between px-6 py-4">
            <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2"><Menu className="h-6 w-6" /></button>
            <div className="flex items-center space-x-4">
              <div className="relative"><Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" /><input type="text" placeholder="Search..." className="pl-10 pr-4 py-2 border rounded-lg w-64" /></div>
              <button className="relative"><Bell className="h-5 w-5 text-gray-600" /><span className="absolute -top-1 -right-1 h-2 w-2 bg-red-500 rounded-full"></span></button>
              <div className="relative">
                <button onClick={() => setIsProfileOpen(!isProfileOpen)} className="flex items-center space-x-2">
                  <div className="h-8 w-8 bg-indigo-600 rounded-full flex items-center justify-center"><span className="text-white text-sm font-medium">{user?.name?.charAt(0) || 'A'}</span></div>
                  <ChevronDown className="h-4 w-4 text-gray-500" />
                </button>
                {isProfileOpen && (<div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border py-1"><button onClick={handleLogout} className="flex items-center space-x-2 px-4 py-2 w-full text-red-600 hover:bg-red-50"><LogOut className="h-4 w-4" /><span>Logout</span></button></div>)}
              </div>
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-6"><Outlet /></main>
      </div>
    </div>
  );
};

export default AdminLayout;
