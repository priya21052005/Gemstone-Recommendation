import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Menu, Sun, Moon, User, LogOut, ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = ({ toggleSidebar }) => {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();

  const getPageTitle = () => {
    switch (location.pathname) {
      case '/dashboard':
        return 'My Astro Dashboard';
      case '/recommend':
        return 'Find Gemstone Recommendation';
      case '/history':
        return 'Recommendation History';
      case '/favorites':
        return 'My Favorite Gemstones';
      case '/admin/dashboard':
        return 'Admin Insights & Analytics';
      case '/admin/gemstones':
        return 'Gemstone Inventory Management';
      case '/admin/users':
        return 'User Accounts Directory';
      default:
        return 'Gemstone Astro Advisor';
    }
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between w-full h-16 px-6 bg-white/70 dark:bg-darkCard/75 backdrop-blur-md border-b border-slate-200/60 dark:border-darkBorder/60">
      {/* Title & Mobile Hamburger */}
      <div className="flex items-center space-x-4">
        <button
          onClick={toggleSidebar}
          className="p-1.5 rounded-lg lg:hidden hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400"
        >
          <Menu className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-bold tracking-tight text-slate-800 dark:text-slate-100 lg:text-xl font-sans">
          {getPageTitle()}
        </h1>
      </div>

      {/* Control Tools */}
      <div className="flex items-center space-x-4">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-xl border border-slate-200/50 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900/40 hover:text-slate-800 dark:hover:text-slate-100 transition-all duration-200"
          title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

        {/* User Account Dropdown */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center space-x-2.5 p-1 px-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900/40 border border-transparent hover:border-slate-200/50 dark:hover:border-slate-800/80 transition-all duration-200"
          >
            <div className="flex items-center justify-center w-8.5 h-8.5 rounded-xl bg-gradient-to-tr from-brand-600 to-brand-400 text-white font-bold text-sm tracking-wide shadow-sm">
              {getInitials(user?.name)}
            </div>
            <div className="hidden text-left md:block">
              <span className="block text-xs font-semibold text-slate-700 dark:text-slate-200 truncate max-w-[100px]">
                {user?.name}
              </span>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </button>

          {dropdownOpen && (
            <>
              {/* Overlay to close */}
              <div className="fixed inset-0 z-10" onClick={() => setDropdownOpen(false)} />

              {/* Dropdown Menu */}
              <div className="absolute right-0 z-20 w-48 mt-2.5 origin-top-right bg-white dark:bg-darkCard border border-slate-200/60 dark:border-darkBorder/60 rounded-2xl shadow-xl py-1.5 overflow-hidden animate-fadeIn">
                <Link
                  to="/dashboard"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center space-x-2.5 px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900/60 transition-colors"
                >
                  <User className="w-4.5 h-4.5 text-slate-400" />
                  <span>My Profile</span>
                </Link>
                <div className="border-t border-slate-100 dark:border-slate-800/80 my-1" />
                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    logout();
                  }}
                  className="flex items-center space-x-2.5 w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
                >
                  <LogOut className="w-4.5 h-4.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
