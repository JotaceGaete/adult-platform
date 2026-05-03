import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from 'components/AppIcon';

export default function MobileBottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  const items = [
    { label: 'Modelos', path: '/creator/dashboard', icon: 'LayoutDashboard' },
    { label: 'Nuevo', path: '/creator/models/new', icon: 'SquarePen' },
    { label: 'Ayuda', path: '/ayuda', icon: 'CircleHelp' },
  ];

  const isActive = (path) =>
    location?.pathname === path || location?.pathname?.startsWith(path + '/');

  return (
    <nav
      className="mobile-bottom-nav fixed bottom-0 left-0 right-0 mx-auto w-full max-w-[480px] lg:hidden"
      aria-label="Navegación CMS"
      style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 8px)' }}
    >
      <div className="flex items-center justify-around px-2">
        {items.map((item) => {
          const active = isActive(item.path);
          return (
            <button
              key={item.path}
              type="button"
              onClick={() => navigate(item.path)}
              className="flex min-h-[56px] min-w-[72px] flex-col items-center justify-center gap-1 rounded-xl px-2 py-2.5 transition-colors duration-200"
              style={{
                color: active ? 'var(--color-primary)' : 'var(--color-muted-foreground)',
                fontFamily: 'var(--font-caption)',
              }}
              aria-current={active ? 'page' : undefined}
            >
              <Icon name={item.icon} size={21} color="currentColor" strokeWidth={active ? 2.5 : 2} />
              <span className="text-xs font-medium" style={{ fontSize: '10px' }}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
