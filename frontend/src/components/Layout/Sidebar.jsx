import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  Sparkles,
  History,
  Heart,
  Gem,
  Users,
  LogOut,
  X,
  Compass
} from 'lucide-react';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const { user, logout, isAdmin } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const userLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Find Gemstone', path: '/recommend', icon: Sparkles },
    { name: 'My History', path: '/history', icon: History },
    { name: 'My Favorites', path: '/favorites', icon: Heart },
  ];

  const adminLinks = [
    { name: 'Admin Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Gemstone Inventory', path: '/admin/gemstones', icon: Gem },
    { name: 'User Directory', path: '/admin/users', icon: Users },
  ];

  const links = isAdmin ? [...userLinks, ...adminLinks] : userLinks;

  const handleLogout = () => {
    logout();
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-xs lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col w-64 h-full bg-white dark:bg-darkCard border-r border-slate-200/60 dark:border-darkBorder/60 transition-transform duration-300 transform lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo Section */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200/60 dark:border-darkBorder/60">
          <Link to="/" className="flex items-center space-x-2.5" onClick={() => isOpen && toggleSidebar()}>
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400">
              <Compass className="w-6 h-6 animate-pulse-slow" />
            </div>
            <div>
              <span className="block font-bold text-[17px] tracking-wide text-slate-800 dark:text-slate-100 font-sans">
                Gemstone
              </span>
              <span className="block text-[10px] uppercase tracking-widest font-semibold text-brand-600 dark:text-brand-400 -mt-1 font-sans">
                Astro Advisor
              </span>
            </div>
          </Link>
          <button
            onClick={toggleSidebar}
            className="p-1 rounded-lg lg:hidden hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Badge Quick Info */}
        <div className="px-6 py-4 mx-4 my-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800/40">
          <p className="text-xs text-slate-400 dark:text-slate-500">Logged in as</p>
          <p className="font-semibold text-slate-700 dark:text-slate-200 truncate">{user?.name}</p>
          <span className="inline-block text-[9px] uppercase font-bold px-2 py-0.5 rounded-full mt-1 bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/10">
            {user?.role}
          </span>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
          {links.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => isOpen && toggleSidebar()}
                className={`flex items-center space-x-3.5 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium ${
                  active
                    ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/15'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900/60 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <Icon className={`w-5 h-5 ${active ? 'text-white' : 'text-slate-400 dark:text-slate-500'}`} />
                <span>{link.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer / Logout */}
        <div className="p-4 border-t border-slate-200/60 dark:border-darkBorder/60">
          <button
            onClick={handleLogout}
            className="flex items-center justify-center w-full space-x-2.5 px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors duration-200"
          >
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
