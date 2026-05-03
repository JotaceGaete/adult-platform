import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from 'components/AppIcon';
import MobileBottomNav from 'components/MobileBottomNav';
import FloatingActionButton from 'components/FloatingActionButton';
import { useAuth } from '../../contexts/AuthContext';

export default function BusinessSidebar({ isCollapsed = false, onCollapsedChange }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(isCollapsed);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);

  useEffect(() => { setCollapsed(isCollapsed); }, [isCollapsed]);
  useEffect(() => { setMobileOpen(false); }, [location?.pathname]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!userMenuOpen) return;
    const handleClickOutside = (event) => {
      if (userMenuRef?.current && !userMenuRef.current.contains(event?.target)) {
        setUserMenuOpen(false);
      }
    };
    const id = setTimeout(() => document.addEventListener('click', handleClickOutside), 0);
    return () => {
      clearTimeout(id);
      document.removeEventListener('click', handleClickOutside);
    };
  }, [userMenuOpen]);

  const navItems = [
    { label: 'Modelos', path: '/creator/dashboard', icon: 'LayoutDashboard' },
    { label: 'Nuevo modelo', path: '/creator/models/new', icon: 'SquarePen' },
    { label: 'Ayuda', path: '/ayuda', icon: 'CircleHelp' },
  ];

  const handleLogout = async () => {
    setUserMenuOpen(false);
    setMobileOpen(false);
    await signOut?.();
    navigate('/login');
  };

  const handleGoTo = (path) => {
    if (!path || path === '#') return;
    setUserMenuOpen(false);
    setMobileOpen(false);
    navigate(path);
  };

  const handleCollapse = () => {
    const next = !collapsed;
    setCollapsed(next);
    onCollapsedChange?.(next);
  };

  const isActive = (path) =>
    location?.pathname === path || location?.pathname?.startsWith(path + '/');

  const userInitial = user?.email?.charAt(0)?.toUpperCase() || 'A';
  const userLabel = user?.email || 'Admin';

  const SidebarContent = () => (
    <div className="flex h-full flex-col bg-white">
      <div className={`sidebar-header ${collapsed ? 'justify-center' : ''}`}>
        {collapsed ? (
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950">
            <Icon name="ShieldCheck" size={18} color="#FFFFFF" />
          </div>
        ) : (
          <div className="min-w-0 flex-1 overflow-hidden">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950">
                <Icon name="ShieldCheck" size={18} color="#FFFFFF" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-950">Affiliate CMS</p>
                <p className="truncate text-xs text-slate-500">Panel interno</p>
              </div>
            </div>
            <span className="mt-1 block truncate text-xs" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}>
              Gestión privada de modelos y contenidos
            </span>
          </div>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto overflow-x-hidden py-3 px-2" aria-label="Navegación CMS">
        <ul className="space-y-0.5" role="list">
          {navItems.map((item) => {
            const active = isActive(item.path);
            return (
              <li key={item.path} role="listitem">
                <button
                  onClick={() => handleGoTo(item.path)}
                  aria-current={active ? 'page' : undefined}
                  title={collapsed ? item.label : undefined}
                  className={[
                    'nav-item w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium',
                    'min-h-[42px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all duration-150',
                    active ? 'text-primary font-semibold' : 'text-muted-foreground hover:text-foreground hover:bg-muted',
                    collapsed ? 'justify-center' : '',
                  ].join(' ')}
                  style={{
                    fontFamily: 'var(--font-caption)',
                    backgroundColor: active ? 'rgba(124, 58, 237, 0.07)' : undefined,
                  }}
                >
                  <Icon
                    name={item.icon}
                    size={17}
                    color={active ? 'var(--color-primary)' : 'currentColor'}
                    className="flex-shrink-0"
                  />
                  {!collapsed && <span className="flex-1 text-left truncate">{item.label}</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t p-2" style={{ borderColor: 'var(--color-border)' }} ref={userMenuRef}>
        <div className="relative">
          {userMenuOpen && !collapsed && (
            <div
              className="absolute bottom-full left-0 right-0 mb-1 overflow-hidden rounded-lg border py-1 shadow-lg"
              style={{ backgroundColor: '#FFFFFF', borderColor: 'var(--color-border)', zIndex: 9999 }}
            >
              <div
                className="border-b px-3 py-2.5"
                style={{ borderColor: 'var(--color-border)', fontFamily: 'var(--font-caption)' }}
              >
                <p className="truncate text-xs font-semibold" style={{ color: 'var(--color-foreground)' }}>{userLabel}</p>
                <p className="truncate text-xs" style={{ color: 'var(--color-muted-foreground)' }}>Administrador autenticado</p>
              </div>
              <button
                type="button"
                onClick={(event) => { event.stopPropagation(); handleGoTo('/ayuda'); }}
                className="w-full flex items-center gap-3 px-3 py-2.5 text-left text-sm hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                style={{ fontFamily: 'var(--font-caption)', color: 'var(--color-foreground)' }}
              >
                <Icon name="CircleHelp" size={14} color="var(--color-muted-foreground)" />
                Centro de ayuda
              </button>
              <button
                type="button"
                onClick={(event) => { event.stopPropagation(); handleLogout(); }}
                className="w-full flex items-center gap-3 px-3 py-2.5 text-left text-sm hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                style={{ fontFamily: 'var(--font-caption)', color: 'var(--color-foreground)' }}
              >
                <Icon name="LogOut" size={14} color="var(--color-muted-foreground)" />
                Cerrar sesión
              </button>
            </div>
          )}
          <button
            type="button"
            onClick={(event) => { event.stopPropagation(); setUserMenuOpen((prev) => !prev); }}
            className={`flex ${collapsed ? 'justify-center h-8 w-8 mx-auto' : 'w-full items-center gap-3 px-3 py-2.5'} rounded-lg transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`}
            style={{
              backgroundColor: collapsed ? 'transparent' : 'var(--color-muted)',
              color: collapsed ? '#FFFFFF' : undefined,
            }}
            aria-expanded={userMenuOpen}
            aria-haspopup="true"
            aria-label="Menú de usuario"
            title={collapsed ? userLabel : undefined}
          >
            <div
              className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white"
              style={{ background: 'linear-gradient(135deg, #7C3AED 0%, #6D28D9 100%)' }}
            >
              {userInitial}
            </div>
            {!collapsed && (
              <>
                <div className="flex-1 overflow-hidden text-left">
                  <p className="truncate text-xs font-semibold text-foreground" style={{ fontFamily: 'var(--font-caption)' }}>{userLabel}</p>
                  <p className="truncate text-xs" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}>CMS interno</p>
                </div>
                <Icon name={userMenuOpen ? 'ChevronUp' : 'ChevronDown'} size={13} color="var(--color-muted-foreground)" className="flex-shrink-0" />
              </>
            )}
          </button>
        </div>
        <button
          onClick={handleCollapse}
          className="hidden lg:flex w-full items-center justify-center mt-1.5 p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          title={collapsed ? 'Expandir menú' : 'Colapsar menú'}
          aria-label={collapsed ? 'Expandir menú lateral' : 'Colapsar menú lateral'}
        >
          <Icon name={collapsed ? 'PanelLeftOpen' : 'PanelLeftClose'} size={15} color="currentColor" />
        </button>
      </div>
    </div>
  );

  return (
    <>
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed z-navigation w-11 h-11 flex items-center justify-center rounded-2xl bg-white/95 backdrop-blur-md border-0 text-foreground hover:bg-muted transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring shadow-[0_4px_20px_rgba(0,0,0,0.08)] ring-1 ring-slate-200/70"
        style={{
          top: 'calc(var(--safe-area-top) + 10px)',
          left: 'max(calc((100vw - min(100vw, 480px)) / 2 + 16px), calc(var(--safe-area-left) + 16px))',
        }}
        aria-label="Abrir menú de navegación"
        aria-expanded={mobileOpen}
      >
        <Icon name="Menu" size={18} color="currentColor" />
      </button>

      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-modal overlay-enter"
          style={{ backgroundColor: 'rgba(15,23,42,0.5)', backdropFilter: 'blur(2px)' }}
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {mobileOpen && (
        <aside
          className="lg:hidden fixed top-0 left-0 h-full z-modal border-r"
          style={{
            width: 'var(--sidebar-width)',
            left: 'max(calc((100vw - min(100vw, 480px)) / 2), var(--safe-area-left))',
            backgroundColor: '#FFFFFF',
            borderColor: 'var(--color-border)',
            boxShadow: 'var(--shadow-xl)',
            paddingTop: 'var(--safe-area-top)',
          }}
          aria-label="Menú de navegación"
        >
          <div className="absolute right-4" style={{ top: 'calc(var(--safe-area-top) + 16px)' }}>
            <button
              onClick={() => setMobileOpen(false)}
              className="flex h-8 w-8 items-center justify-center rounded-lg transition-colors hover:bg-muted"
              aria-label="Cerrar menú"
            >
              <Icon name="X" size={16} color="var(--color-foreground)" />
            </button>
          </div>
          <SidebarContent />
        </aside>
      )}

      <aside
        className="sidebar-desktop hidden lg:flex flex-col fixed top-0 left-0 h-full z-navigation border-r"
        style={{
          width: collapsed ? 'var(--sidebar-collapsed-width)' : 'var(--sidebar-width)',
          backgroundColor: '#FFFFFF',
          borderColor: 'var(--color-border)',
          boxShadow: 'var(--shadow-xs)',
          transition: 'width var(--transition-base)',
        }}
        aria-label="Navegación lateral"
      >
        <SidebarContent />
      </aside>

      <MobileBottomNav />
      <FloatingActionButton to="/creator/models/new" label="Nuevo modelo" icon="Plus" />
    </>
  );
}
