import { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Activity,
  BarChart3,
  Trophy,
  Award,
  BookOpen,
  User,
  Shield,
  LogOut,
  Leaf,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const DashboardLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/activities', label: 'Activities', icon: Activity },
    { to: '/progress', label: 'My Progress', icon: BarChart3 },
    { to: '/challenges', label: 'Challenges', icon: Trophy },
    { to: '/leaderboard', label: 'Leaderboard', icon: Award },
    { to: '/learn', label: 'Learn', icon: BookOpen },
    { to: '/profile', label: 'Profile', icon: User },
  ];

  if (user?.role === 'admin') {
    navItems.push({ to: '/admin', label: 'Admin Panel', icon: Shield });
  }

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
      isActive
        ? 'bg-gradient-to-r from-[#198754] to-emerald-600 text-white shadow-sm'
        : 'text-slate-600 hover:bg-emerald-50 hover:text-[#14532D]'
    }`;

  const SidebarContent = () => (
    <div className="flex h-full flex-col justify-between p-4">
      <div>
        <Link to="/dashboard" className="flex items-center gap-2.5 px-2 py-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#198754] to-[#14532D] text-white shadow-sm">
            <Leaf className="h-5 w-5" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-[#14532D]">EcoTrack</span>
            <p className="text-[10px] font-medium uppercase tracking-wider text-emerald-600">
              Climate SaaS
            </p>
          </div>
        </Link>

        <nav className="mt-6 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={linkClass}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-emerald-100 pt-4">
        <div className="mb-3 flex items-center gap-3 rounded-xl bg-emerald-50/70 p-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#198754] text-sm font-bold text-white">
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-[#14532D]">{user?.name}</p>
            <p className="text-xs text-emerald-700">{user?.totalPoints || 0} Green Points</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2 text-sm font-medium text-slate-600 transition hover:bg-red-50 hover:text-red-600"
        >
          <LogOut className="h-4 w-4" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F8FAF8]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-emerald-100 bg-white lg:block">
        <div className="sticky top-0 h-screen">
          <SidebarContent />
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-64 bg-white shadow-xl">
            <button
              onClick={() => setSidebarOpen(false)}
              className="absolute right-3 top-4 rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
            >
              <X className="h-5 w-5" />
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-emerald-100 bg-white/90 px-4 py-3 backdrop-blur lg:hidden">
          <Link to="/dashboard" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#198754] text-white">
              <Leaf className="h-4 w-4" />
            </div>
            <span className="text-lg font-bold text-[#14532D]">EcoTrack</span>
          </Link>
          <button
            onClick={() => setSidebarOpen(true)}
            className="rounded-lg p-2 text-slate-600 hover:bg-emerald-50"
            aria-label="Open sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>
        </header>
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
};
