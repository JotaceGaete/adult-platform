import React, { useState } from "react";
import { Link } from "react-router-dom";
import Icon from "components/AppIcon";
import GoogleIcon from "components/GoogleIcon";

const DARK = {
  card:        { background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.09)", borderRadius: 20, padding: "32px 32px 36px" },
  label:       { color: "rgba(255,255,255,.75)", fontSize: 13, fontWeight: 600, fontFamily: "var(--font-caption)" },
  input:       { background: "rgba(255,255,255,.06)", borderColor: "rgba(255,255,255,.12)", color: "#fff", fontFamily: "var(--font-body)" },
  inputFocus:  "0 0 0 3px rgba(233,30,140,.2)",
  inputBorder: "#e91e8c",
  inputErr:    "rgba(239,68,68,.12)",
  mutedText:   { color: "rgba(255,255,255,.45)", fontSize: 13, fontFamily: "var(--font-caption)" },
};

export default function LoginForm({ onSubmit, onGoogleLogin, onForgotPassword, isLoading, googleLoading, authError, forgotPasswordSuccess, forgotPasswordLoading, onClearForgotSuccess, redirectMessage }) {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) setErrors(prev => { const e = { ...prev }; delete e?.[field]; return e; });
  };

  const validate = () => {
    const errs = {};
    if (!formData?.email?.trim()) errs.email = "El correo electrónico es obligatorio";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData?.email)) errs.email = "Ingresa un correo válido";
    if (!formData?.password) errs.password = "La contraseña es obligatoria";
    else if (formData?.password?.length < 6) errs.password = "Mínimo 6 caracteres";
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
      <div style={DARK.card}>
        {/* Header — shown on mobile (brand panel is desktop-only) */}
        <div className="flex flex-col items-center mb-8 lg:hidden">
          <span style={{ fontSize: 28, fontWeight: 900, letterSpacing: "-.04em", background: "linear-gradient(135deg,#e91e8c,#ce93d8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            XSTREAM
          </span>
        </div>

        <h1 style={{ fontSize: 22, fontWeight: 800, letterSpacing: "-.025em", color: "#fff", margin: "0 0 6px", fontFamily: "var(--font-heading)" }}>
          Acceso interno
        </h1>
        <p style={DARK.mutedText}>
          Panel editorial privado. Usa tus credenciales para continuar.
        </p>

        {/* Redirect message */}
        {redirectMessage && (
          <div style={{ marginTop: 16, display: "flex", alignItems: "flex-start", gap: 8, padding: "10px 14px", borderRadius: 10, background: "rgba(233,30,140,.08)", border: "1px solid rgba(233,30,140,.2)" }}>
            <Icon name="Info" size={15} style={{ color: "#e91e8c", marginTop: 1, flexShrink: 0 }} />
            <span style={{ fontSize: 13, color: "rgba(255,255,255,.75)", fontFamily: "var(--font-caption)" }}>{redirectMessage}</span>
          </div>
        )}

        {/* Forgot password success */}
        {forgotPasswordSuccess && (
          <div style={{ marginTop: 16, display: "flex", alignItems: "flex-start", gap: 8, padding: "10px 14px", borderRadius: 10, background: "rgba(34,197,94,.08)", border: "1px solid rgba(34,197,94,.25)" }}>
            <Icon name="CheckCircle" size={15} color="#22c55e" style={{ marginTop: 1, flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <span style={{ fontSize: 13, color: "#22c55e", fontFamily: "var(--font-caption)" }}>
                Enviamos un enlace para restablecer tu contraseña. Revisa tu correo.
              </span>
              {onClearForgotSuccess && (
                <button type="button" onClick={onClearForgotSuccess} style={{ display: "block", marginTop: 4, fontSize: 12, color: "#e91e8c", background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                  Cerrar
                </button>
              )}
            </div>
          </div>
        )}

        {/* Auth error */}
        {authError && (
          <div style={{ marginTop: 16, display: "flex", alignItems: "flex-start", gap: 8, padding: "10px 14px", borderRadius: 10, background: "rgba(239,68,68,.08)", border: "1px solid rgba(239,68,68,.22)" }}>
            <Icon name="AlertCircle" size={15} color="var(--color-error)" style={{ marginTop: 1, flexShrink: 0 }} />
            <span style={{ fontSize: 13, color: "var(--color-error)", fontFamily: "var(--font-caption)" }}>{authError}</span>
          </div>
        )}

        {/* Google button */}
        {onGoogleLogin && (
          <>
            <button
              type="button"
              onClick={onGoogleLogin}
              disabled={googleLoading || isLoading}
              style={{ marginTop: 20, width: "100%", height: 48, borderRadius: 12, fontWeight: 600, fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.12)", color: "#fff", cursor: googleLoading || isLoading ? "not-allowed" : "pointer", transition: "background .2s, border-color .2s", fontFamily: "var(--font-caption)" }}
              onMouseEnter={e => { if (!googleLoading && !isLoading) { e.currentTarget.style.background = "rgba(255,255,255,.1)"; e.currentTarget.style.borderColor = "rgba(255,255,255,.2)"; } }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,.06)"; e.currentTarget.style.borderColor = "rgba(255,255,255,.12)"; }}
            >
              {googleLoading ? (
                <>
                  <svg className="animate-spin" width={18} height={18} viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,.2)" strokeWidth="3" />
                    <path d="M12 2a10 10 0 0 1 10 10" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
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

            <div style={{ display: "flex", alignItems: "center", margin: "16px 0" }}>
              <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,.09)" }} />
              <span style={{ padding: "0 12px", fontSize: 12, color: "rgba(255,255,255,.35)", fontFamily: "var(--font-caption)" }}>o</span>
              <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,.09)" }} />
            </div>
          </>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }} noValidate>
          {/* Email */}
          <div>
            <label style={{ display: "block", marginBottom: 6, ...DARK.label }}>
              Correo electrónico <span style={{ color: "#e91e8c" }}>*</span>
            </label>
            <input
              type="email"
              value={formData?.email}
              onChange={e => updateField("email", e?.target?.value)}
              placeholder="correo@ejemplo.com"
              autoComplete="email"
              style={{ width: "100%", height: 48, padding: "0 16px", borderRadius: 12, border: `1px solid ${errors?.email ? "rgba(239,68,68,.6)" : "rgba(255,255,255,.12)"}`, ...DARK.input, outline: "none", fontSize: 14, boxSizing: "border-box", boxShadow: errors?.email ? `0 0 0 3px ${DARK.inputErr}` : "none", transition: "border-color .2s, box-shadow .2s" }}
              onFocus={e => { e.target.style.borderColor = errors?.email ? "rgba(239,68,68,.7)" : "#e91e8c"; e.target.style.boxShadow = errors?.email ? `0 0 0 3px ${DARK.inputErr}` : DARK.inputFocus; }}
              onBlur={e => { e.target.style.borderColor = errors?.email ? "rgba(239,68,68,.6)" : "rgba(255,255,255,.12)"; e.target.style.boxShadow = errors?.email ? `0 0 0 3px ${DARK.inputErr}` : "none"; }}
            />
            {errors?.email && (
              <p style={{ marginTop: 4, fontSize: 12, color: "var(--color-error)", display: "flex", alignItems: "center", gap: 4, fontFamily: "var(--font-caption)" }}>
                <Icon name="AlertCircle" size={12} />{errors?.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label style={{ display: "block", marginBottom: 6, ...DARK.label }}>
              Contraseña <span style={{ color: "#e91e8c" }}>*</span>
            </label>
            <div style={{ position: "relative" }}>
              <input
                type={showPassword ? "text" : "password"}
                value={formData?.password}
                onChange={e => updateField("password", e?.target?.value)}
                placeholder="••••••••"
                autoComplete="current-password"
                style={{ width: "100%", height: 48, padding: "0 44px 0 16px", borderRadius: 12, border: `1px solid ${errors?.password ? "rgba(239,68,68,.6)" : "rgba(255,255,255,.12)"}`, ...DARK.input, outline: "none", fontSize: 14, boxSizing: "border-box", boxShadow: errors?.password ? `0 0 0 3px ${DARK.inputErr}` : "none", transition: "border-color .2s, box-shadow .2s" }}
                onFocus={e => { e.target.style.borderColor = errors?.password ? "rgba(239,68,68,.7)" : "#e91e8c"; e.target.style.boxShadow = errors?.password ? `0 0 0 3px ${DARK.inputErr}` : DARK.inputFocus; }}
                onBlur={e => { e.target.style.borderColor = errors?.password ? "rgba(239,68,68,.6)" : "rgba(255,255,255,.12)"; e.target.style.boxShadow = errors?.password ? `0 0 0 3px ${DARK.inputErr}` : "none"; }}
              />
              <button type="button" tabIndex={-1} onClick={() => setShowPassword(p => !p)}
                style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,.4)", display: "flex", alignItems: "center" }}>
                <Icon name={showPassword ? "EyeOff" : "Eye"} size={18} />
              </button>
            </div>
            {errors?.password && (
              <p style={{ marginTop: 4, fontSize: 12, color: "var(--color-error)", display: "flex", alignItems: "center", gap: 4, fontFamily: "var(--font-caption)" }}>
                <Icon name="AlertCircle" size={12} />{errors?.password}
              </p>
            )}
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 6 }}>
              <button type="button"
                onClick={() => {
                  const email = formData?.email?.trim();
                  if (!email) { setErrors(prev => ({ ...prev, email: "Ingresa tu correo para recibir el enlace de recuperación" })); return; }
                  onForgotPassword?.(email);
                }}
                disabled={forgotPasswordLoading || isLoading}
                style={{ fontSize: 12, fontWeight: 600, color: "#e91e8c", background: "none", border: "none", cursor: forgotPasswordLoading || isLoading ? "not-allowed" : "pointer", opacity: forgotPasswordLoading || isLoading ? .6 : 1, fontFamily: "var(--font-caption)", padding: 0 }}
              >
                {forgotPasswordLoading ? "Enviando..." : "Olvidé mi contraseña"}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            style={{ marginTop: 4, width: "100%", height: 50, borderRadius: 12, border: "none", background: isLoading ? "rgba(233,30,140,.5)" : "linear-gradient(135deg,#e91e8c 0%,#9c27b0 100%)", color: "#fff", fontSize: 15, fontWeight: 700, cursor: isLoading ? "not-allowed" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, transition: "opacity .2s, box-shadow .2s", boxShadow: isLoading ? "none" : "0 4px 20px rgba(233,30,140,.35)", fontFamily: "var(--font-caption)" }}
            onMouseEnter={e => { if (!isLoading) e.currentTarget.style.boxShadow = "0 6px 28px rgba(233,30,140,.5)"; }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = isLoading ? "none" : "0 4px 20px rgba(233,30,140,.35)"; }}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin" width={18} height={18} viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,.3)" strokeWidth="3" />
                  <path d="M12 2a10 10 0 0 1 10 10" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
                </svg>
                Iniciando sesión...
              </>
            ) : "Iniciar sesión"}
          </button>
        </form>
      </div>
    </div>
  );
}
