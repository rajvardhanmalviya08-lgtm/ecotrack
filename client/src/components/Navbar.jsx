import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Leaf, Menu, X, LogOut, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/');
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-[#198754] font-semibold' : 'text-slate-600 hover:text-[#198754]'
    }`;

  const publicLinks = [
    { to: '/', label: 'Home' },
    { to: '/#about', label: 'About' },
    { to: '/learn', label: 'Climate Awareness' },
  ];

  const authLinks = [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/activities', label: 'Activities' },
    { to: '/progress', label: 'My Progress' },
    { to: '/challenges', label: 'Challenges' },
    { to: '/leaderboard', label: 'Leaderboard' },
    { to: '/learn', label: 'Learn' },
    { to: '/profile', label: 'Profile' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link to={user ? '/dashboard' : '/'} className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#198754] text-white shadow-sm">
            <Leaf className="h-5 w-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-[#14532D]">EcoTrack</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 md:flex">
          {!user ? (
            <>
              {publicLinks.map((link) =>
                link.to.includes('#') ? (
                  <a
                    key={link.label}
                    href={link.to}
                    className="text-sm font-medium text-slate-600 transition-colors hover:text-[#198754]"
                  >
                    {link.label}
                  </a>
                ) : (
                  <NavLink key={link.to} to={link.to} className={navLinkClass}>
                    {link.label}
                  </NavLink>
                )
              )}
              <Link
                to="/login"
                className="text-sm font-medium text-slate-700 transition-colors hover:text-[#198754]"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-lg bg-[#198754] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#14532D]"
              >
                Get Started
              </Link>
            </>
          ) : (
            <>
              {authLinks.map((link) => (
                <NavLink key={link.to} to={link.to} className={navLinkClass}>
                  {link.label}
                </NavLink>
              ))}
              {user.role === 'admin' && (
                <NavLink to="/admin" className={navLinkClass}>
                  <span className="inline-flex items-center gap-1 text-emerald-700">
                    <Shield className="h-4 w-4" /> Admin
                  </span>
                </NavLink>
              )}
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-red-50 hover:text-red-600"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-lg p-2 text-slate-600 hover:bg-emerald-50 md:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="border-t border-emerald-100 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {!user ? (
              <>
                <Link to="/" onClick={() => setMobileOpen(false)} className="text-sm font-medium text-slate-700">
                  Home
                </Link>
                <a href="/#about" onClick={() => setMobileOpen(false)} className="text-sm font-medium text-slate-700">
                  About
                </a>
                <Link to="/learn" onClick={() => setMobileOpen(false)} className="text-sm font-medium text-slate-700">
                  Climate Awareness
                </Link>
                <Link to="/login" onClick={() => setMobileOpen(false)} className="text-sm font-medium text-slate-700">
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg bg-[#198754] px-4 py-2 text-center text-sm font-semibold text-white"
                >
                  Get Started
                </Link>
              </>
            ) : (
              <>
                {authLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={navLinkClass}
                  >
                    {link.label}
                  </NavLink>
                ))}
                {user.role === 'admin' && (
                  <NavLink to="/admin" onClick={() => setMobileOpen(false)} className={navLinkClass}>
                    Admin Panel
                  </NavLink>
                )}
                <button
                  onClick={handleLogout}
                  className="mt-2 flex items-center gap-2 text-sm font-medium text-red-600"
                >
                  <LogOut className="h-4 w-4" /> Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
