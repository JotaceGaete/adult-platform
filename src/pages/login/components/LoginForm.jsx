import React, { useState } from 'react';
import Icon from 'components/AppIcon';
import GoogleIcon from 'components/GoogleIcon';

function BrandBadge() {
  return (
    <div className="flex flex-col items-center w-full mb-9 lg:hidden">
      <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-fuchsia-500">XSTREAM</p>
      <h1 className="mt-3 text-3xl font-black tracking-[-0.05em] text-slate-950">adult-platform</h1>
    </div>
  );
}

export default function LoginForm({ onSubmit, onGoogleLogin, onForgotPassword, isLoading, googleLoading, authError, forgotPasswordSuccess, forgotPasswordLoading, onClearForgotSuccess, redirectMessage }) {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) setErrors(prev => { const e = { ...prev }; delete e?.[field]; return e; });
  };

  const validate = () => {
    const errs = {};
    if (!formData?.email?.trim()) errs.email = 'El correo electrónico es obligatorio';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) errs.email = 'Ingresa un correo válido';
    if (!formData?.password) errs.password = 'La contraseña es obligatoria';
    else if (formData?.password?.length < 6) errs.password = 'Mínimo 6 caracteres';
    return errs;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    const errs = validate();
    if (Object.keys(errs)?.length > 0) { setErrors(errs); return; }
    onSubmit?.(formData);
  };

  return (
    <div className="w-full max-w-md">
      <div className="rounded-2xl border border-slate-200/90 bg-white/90 backdrop-blur-sm shadow-sm shadow-slate-200/50 px-6 py-8 sm:px-8 sm:py-9">
        <BrandBadge />

        <h2 className="text-2xl font-bold mb-1" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-foreground)', letterSpacing: '-0.02em' }}>Acceso interno</h2>
        <p className="text-sm mb-6" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}>Ingresa al CMS privado para gestionar modelos, landings y vaults afiliados.</p>

        {redirectMessage && (
          <div className="mb-4 flex items-start gap-2 p-3 rounded-lg border" style={{ backgroundColor: 'rgba(124,58,237,0.06)', borderColor: 'rgba(124,58,237,0.2)' }}>
            <Icon name="Info" size={15} style={{ color: 'var(--color-primary)' }} className="mt-0.5 flex-shrink-0" />
            <span className="text-sm" style={{ color: 'var(--color-foreground)', fontFamily: 'var(--font-caption)' }}>{redirectMessage}</span>
          </div>
        )}

        {forgotPasswordSuccess && (
          <div className="mb-4 flex items-start gap-2 p-3 rounded-lg border" style={{ backgroundColor: 'rgba(34,197,94,0.08)', borderColor: 'rgba(34,197,94,0.3)' }}>
            <Icon name="CheckCircle" size={15} color="var(--color-success, #22c55e)" className="mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <span className="text-sm" style={{ color: 'var(--color-success, #22c55e)', fontFamily: 'var(--font-caption)' }}>
                Te enviamos un enlace para restablecer tu contraseña. Revisa tu correo.
              </span>
              {onClearForgotSuccess && (
                <button type="button" onClick={onClearForgotSuccess} className="block mt-1 text-xs hover:underline" style={{ color: 'var(--color-primary)' }}>
                  Cerrar
                </button>
              )}
            </div>
          </div>
        )}

        {authError && (
          <div className="mb-4 flex items-start gap-2 p-3 rounded-lg border" style={{ backgroundColor: 'rgba(239,68,68,0.05)', borderColor: 'rgba(239,68,68,0.2)' }}>
            <Icon name="AlertCircle" size={15} color="var(--color-error)" className="mt-0.5 flex-shrink-0" />
            <span className="text-sm" style={{ color: 'var(--color-error)', fontFamily: 'var(--font-caption)' }}>{authError}</span>
          </div>
        )}

        {onGoogleLogin && (
          <>
            <button
              type="button"
              onClick={onGoogleLogin}
              disabled={googleLoading || isLoading}
              className="w-full h-12 rounded-xl font-medium text-sm flex items-center justify-center gap-3 border transition-all mb-4 shadow-sm"
              style={{
                borderColor: 'var(--color-border)',
                backgroundColor: 'var(--color-surface)',
                color: 'var(--color-foreground)',
                fontFamily: 'var(--font-caption)',
                cursor: googleLoading || isLoading ? 'not-allowed' : 'pointer',
              }}
            >
              {googleLoading ? (
                <>
                  <svg className="animate-spin" width={18} height={18} viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="rgba(124,58,237,0.2)" strokeWidth="3" />
                    <path d="M12 2a10 10 0 0 1 10 10" stroke="var(--color-primary)" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                  Redirigiendo a Google...
                </>
              ) : (
                <>
                  <GoogleIcon />
                  Continuar con Google
                </>
              )}
            </button>
            <div className="relative flex items-center mb-4">
              <div className="flex-1 border-t" style={{ borderColor: 'var(--color-border)' }} />
              <span className="px-3 text-xs" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-caption)' }}>o</span>
              <div className="flex-1 border-t" style={{ borderColor: 'var(--color-border)' }} />
            </div>
          </>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--color-foreground)', fontFamily: 'var(--font-caption)' }}>
              Correo electrónico <span style={{ color: 'var(--color-error)' }}>*</span>
            </label>
            <input
              type="email"
              value={formData?.email}
              onChange={e => updateField('email', e?.target?.value)}
              placeholder="admin@xstream.local"
              autoComplete="email"
              className="w-full h-12 px-4 rounded-xl border text-sm transition-all outline-none shadow-sm"
              style={{
                borderColor: errors?.email ? 'var(--color-error)' : 'var(--color-border)',
                backgroundColor: 'var(--color-surface)',
                color: 'var(--color-foreground)',
                fontFamily: 'var(--font-body)',
                boxShadow: errors?.email ? '0 0 0 3px rgba(239,68,68,0.1)' : 'none',
              }}
            />
            {errors?.email && (
              <p className="mt-1 text-xs flex items-center gap-1" style={{ color: 'var(--color-error)', fontFamily: 'var(--font-caption)' }}>
                <Icon name="AlertCircle" size={12} />{errors?.email}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--color-foreground)', fontFamily: 'var(--font-caption)' }}>
              Contraseña <span style={{ color: 'var(--color-error)' }}>*</span>
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={formData?.password}
                onChange={e => updateField('password', e?.target?.value)}
                placeholder="••••••••"
                autoComplete="current-password"
                className="w-full h-12 px-4 pr-11 rounded-xl border text-sm transition-all outline-none shadow-sm"
                style={{
                  borderColor: errors?.password ? 'var(--color-error)' : 'var(--color-border)',
                  backgroundColor: 'var(--color-surface)',
                  color: 'var(--color-foreground)',
                  fontFamily: 'var(--font-body)',
                  boxShadow: errors?.password ? '0 0 0 3px rgba(239,68,68,0.1)' : 'none',
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(p => !p)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded transition-colors"
                style={{ color: 'var(--color-muted-foreground)' }}
                tabIndex={-1}
              >
                <Icon name={showPassword ? 'EyeOff' : 'Eye'} size={18} />
              </button>
            </div>
            {errors?.password && (
              <p className="mt-1 text-xs flex items-center gap-1" style={{ color: 'var(--color-error)', fontFamily: 'var(--font-caption)' }}>
                <Icon name="AlertCircle" size={12} />{errors?.password}
              </p>
            )}
            <div className="flex justify-end mt-1.5">
              <button
                type="button"
                onClick={() => {
                  const email = formData?.email?.trim();
                  if (!email) {
                    setErrors(prev => ({ ...prev, email: 'Ingresa tu correo para recibir el enlace de recuperación' }));
                    return;
                  }
                  onForgotPassword?.(email);
                }}
                disabled={forgotPasswordLoading || isLoading}
                className="text-xs font-medium hover:underline transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                style={{ color: 'var(--color-primary)', fontFamily: 'var(--font-caption)' }}
              >
                {forgotPasswordLoading ? 'Enviando...' : 'Olvidé mi contraseña'}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full h-12 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all mt-2 shadow-md"
            style={{
              backgroundColor: isLoading ? 'rgba(124,58,237,0.7)' : 'var(--color-primary)',
              color: '#fff',
              fontFamily: 'var(--font-caption)',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              boxShadow: isLoading ? 'none' : '0 4px 14px rgba(124,58,237,0.35)',
            }}
          >
            {isLoading ? 'Iniciando sesión...' : 'Entrar al CMS'}
          </button>
        </form>
      </div>
    </div>
  );
}
