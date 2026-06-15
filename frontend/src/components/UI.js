import React from 'react';
import { IconX, IconAlert } from './Icons';

/* ── Badge ── */
const BADGE_MAP = {
  APPROVED:      { bg: 'var(--green-bg)',   color: 'var(--green)',  bd: 'var(--green-bd)',  label: 'Onaylandı' },
  PAID:          { bg: 'var(--green-bg)',   color: 'var(--green)',  bd: 'var(--green-bd)',  label: 'Ödendi' },
  true:          { bg: 'var(--green-bg)',   color: 'var(--green)',  bd: 'var(--green-bd)',  label: 'Aktif' },
  REJECTED:      { bg: 'var(--red-bg)',     color: 'var(--red)',    bd: 'var(--red-bd)',    label: 'Reddedildi' },
  false:         { bg: 'var(--red-bg)',     color: 'var(--red)',    bd: 'var(--red-bd)',    label: 'Pasif' },
  PENDING:       { bg: 'var(--yellow-bg)',  color: 'var(--yellow)', bd: 'var(--yellow-bd)', label: 'Bekliyor' },
  DRAFT:         { bg: 'var(--yellow-bg)',  color: 'var(--yellow)', bd: 'var(--yellow-bd)', label: 'Taslak' },
  ANNUAL:        { bg: 'var(--accent-light)', color: 'var(--accent)', bd: 'var(--blue-bd, #BFDBFE)', label: 'Yıllık' },
  SICK:          { bg: 'var(--purple-bg)',  color: 'var(--purple)', bd: 'var(--purple-bd)', label: 'Hastalık' },
  MATERNITY:     { bg: 'var(--purple-bg)',  color: 'var(--purple)', bd: 'var(--purple-bd)', label: 'Doğum' },
  PATERNITY:     { bg: 'var(--purple-bg)',  color: 'var(--purple)', bd: 'var(--purple-bd)', label: 'Babalık' },
  UNPAID:        { bg: '#F8FAFC',           color: 'var(--muted)',  bd: 'var(--border)',    label: 'Ücretsiz' },
  OTHER:         { bg: '#F8FAFC',           color: 'var(--muted)',  bd: 'var(--border)',    label: 'Diğer' },
  ROLE_ADMIN:    { bg: 'var(--red-bg)',     color: 'var(--red)',    bd: 'var(--red-bd)',    label: 'Admin' },
  ROLE_HR:       { bg: 'var(--purple-bg)',  color: 'var(--purple)', bd: 'var(--purple-bd)', label: 'HR' },
  ROLE_EMPLOYEE: { bg: '#F8FAFC',           color: 'var(--muted)',  bd: 'var(--border)',    label: 'Çalışan' },
};

export function Badge({ status }) {
  const cfg = BADGE_MAP[String(status)] || { bg: '#F8FAFC', color: 'var(--muted)', bd: 'var(--border)', label: String(status) };
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: '4px',
      padding: '3px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 600,
      background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.bd}`,
      whiteSpace: 'nowrap',
    }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: cfg.color, flexShrink: 0 }} />
      {cfg.label}
    </span>
  );
}

/* ── Button ── */
const BTN_VARIANTS = {
  primary: { background: 'var(--accent)',     color: '#fff',            border: 'none',                      hover: 'var(--accent-dark)' },
  ghost:   { background: 'transparent',       color: 'var(--text2)',    border: '1px solid var(--border)',   hover: 'var(--surface2)' },
  danger:  { background: 'var(--red-bg)',     color: 'var(--red)',      border: '1px solid var(--red-bd)',   hover: '#FEE2E2' },
  success: { background: 'var(--green-bg)',   color: 'var(--green)',    border: '1px solid var(--green-bd)', hover: '#D1FAE5' },
};

export function Btn({ variant = 'primary', children, style, icon, ...props }) {
  const v = BTN_VARIANTS[variant] || BTN_VARIANTS.primary;
  return (
    <button
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '6px',
        padding: '8px 16px', borderRadius: 'var(--radius)', fontSize: '13px', fontWeight: 600,
        background: v.background, color: v.color, border: v.border || 'none',
        boxShadow: variant === 'primary' ? '0 1px 2px rgba(59,130,246,.3)' : 'none',
        transition: 'all .15s', cursor: props.disabled ? 'not-allowed' : 'pointer',
        opacity: props.disabled ? .6 : 1, ...style,
      }}
      onMouseEnter={e => { if (!props.disabled) e.currentTarget.style.background = v.hover; }}
      onMouseLeave={e => { e.currentTarget.style.background = v.background; }}
      {...props}
    >
      {icon && <span style={{ display: 'flex' }}>{icon}</span>}
      {children}
    </button>
  );
}

/* ── Input ── */
export function Input({ label, error, ...props }) {
  return (
    <div>
      {label && <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text2)', marginBottom: '6px' }}>{label}</label>}
      <input
        style={{
          width: '100%', padding: '9px 12px', borderRadius: 'var(--radius)',
          border: `1px solid ${error ? 'var(--red)' : 'var(--border)'}`,
          background: 'var(--surface)', color: 'var(--text)', fontSize: '14px',
          outline: 'none', transition: 'border-color .15s', boxShadow: 'var(--shadow-sm)',
        }}
        onFocus={e => e.target.style.borderColor = 'var(--accent)'}
        onBlur={e => e.target.style.borderColor = error ? 'var(--red)' : 'var(--border)'}
        {...props}
      />
      {error && <div style={{ color: 'var(--red)', fontSize: '12px', marginTop: '4px' }}>{error}</div>}
    </div>
  );
}

/* ── Select ── */
export function Select({ label, children, error, ...props }) {
  return (
    <div>
      {label && <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text2)', marginBottom: '6px' }}>{label}</label>}
      <select
        style={{
          width: '100%', padding: '9px 12px', borderRadius: 'var(--radius)',
          border: `1px solid ${error ? 'var(--red)' : 'var(--border)'}`,
          background: 'var(--surface)', color: 'var(--text)', fontSize: '14px',
          outline: 'none', transition: 'border-color .15s', boxShadow: 'var(--shadow-sm)',
          appearance: 'none',
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2364748B' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center',
        }}
        onFocus={e => e.target.style.borderColor = 'var(--accent)'}
        onBlur={e => e.target.style.borderColor = error ? 'var(--red)' : 'var(--border)'}
        {...props}
      >
        {children}
      </select>
    </div>
  );
}

/* ── Textarea ── */
export function Textarea({ label, ...props }) {
  return (
    <div>
      {label && <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text2)', marginBottom: '6px' }}>{label}</label>}
      <textarea
        style={{
          width: '100%', padding: '9px 12px', borderRadius: 'var(--radius)',
          border: '1px solid var(--border)', background: 'var(--surface)',
          color: 'var(--text)', fontSize: '14px', outline: 'none', resize: 'vertical',
          transition: 'border-color .15s', boxShadow: 'var(--shadow-sm)', minHeight: '80px',
        }}
        onFocus={e => e.target.style.borderColor = 'var(--accent)'}
        onBlur={e => e.target.style.borderColor = 'var(--border)'}
        {...props}
      />
    </div>
  );
}

/* ── Modal ── */
export function Modal({ open, onClose, title, children, width = '500px' }) {
  if (!open) return null;
  return (
    <div
      style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '16px', backdropFilter: 'blur(2px)' }}
      onClick={onClose}
    >
      <div
        style={{ background: 'var(--surface)', borderRadius: 'var(--radius-lg)', width, maxWidth: '95vw', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 20px 60px rgba(0,0,0,.15)', animation: 'slideIn .2s ease' }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 24px', borderBottom: '1px solid var(--border)' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text)' }}>{title}</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer', display: 'flex', padding: '4px', borderRadius: '6px' }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--surface2)'}
            onMouseLeave={e => e.currentTarget.style.background = 'none'}>
            <IconX size={18} />
          </button>
        </div>
        <div style={{ padding: '24px' }}>{children}</div>
      </div>
    </div>
  );
}

/* ── Table ── */
export function Table({ columns, data, renderRow, emptyMsg = 'Kayıt bulunamadı' }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: 'var(--surface2)', borderBottom: '1px solid var(--border)' }}>
            {columns.map(col => (
              <th key={col} style={{ padding: '11px 16px', textAlign: 'left', fontSize: '12px', fontWeight: 700, color: 'var(--muted)', whiteSpace: 'nowrap', letterSpacing: '.03em' }}>
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0
            ? <tr><td colSpan={columns.length} style={{ padding: '48px', textAlign: 'center', color: 'var(--muted)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                  <div style={{ fontSize: '32px' }}>📭</div>
                  <div style={{ fontWeight: 500 }}>{emptyMsg}</div>
                </div>
              </td></tr>
            : data.map((row, i) => (
              <tr key={i}
                style={{ borderBottom: '1px solid var(--border)', transition: 'background .1s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--surface2)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                {renderRow(row)}
              </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  );
}

/* ── StatCard ── */
export function StatCard({ label, value, sub, color = 'var(--accent)', icon, trend }) {
  return (
    <div style={{
      background: 'var(--surface)', borderRadius: 'var(--radius-lg)',
      padding: '20px 24px', boxShadow: 'var(--shadow)', border: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column', gap: '12px',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--muted)' }}>{label}</div>
        {icon && (
          <div style={{ width: 36, height: 36, borderRadius: '10px', background: `${color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', color }}>
            {icon}
          </div>
        )}
      </div>
      <div>
        <div style={{ fontSize: '30px', fontWeight: 700, color: 'var(--text)', lineHeight: 1 }}>{value}</div>
        {sub && <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '6px' }}>{sub}</div>}
      </div>
    </div>
  );
}

/* ── Spinner ── */
export function Spinner({ size = 32 }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '48px' }}>
      <div style={{
        width: size, height: size,
        border: '3px solid var(--border)', borderTopColor: 'var(--accent)',
        borderRadius: '50%', animation: 'spin .7s linear infinite',
      }} />
    </div>
  );
}

/* ── Alert ── */
export function Alert({ message, type = 'error' }) {
  if (!message) return null;
  const cfg = {
    error:   { bg: 'var(--red-bg)',    color: 'var(--red)',    bd: 'var(--red-bd)' },
    success: { bg: 'var(--green-bg)',  color: 'var(--green)',  bd: 'var(--green-bd)' },
    warning: { bg: 'var(--yellow-bg)', color: 'var(--yellow)', bd: 'var(--yellow-bd)' },
  }[type];
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 14px', borderRadius: 'var(--radius)', background: cfg.bg, border: `1px solid ${cfg.bd}`, color: cfg.color, fontSize: '13px' }}>
      <IconAlert size={16} color={cfg.color} />
      {message}
    </div>
  );
}

/* ── FormGrid ── */
export function FormGrid({ children }) {
  return <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>{children}</div>;
}

export function FormFull({ children }) {
  return <div style={{ gridColumn: '1/-1' }}>{children}</div>;
}

/* ── Avatar ── */
export function Avatar({ name, size = 36 }) {
  const initials = name ? name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase() : '?';
  const colors = ['#3B82F6','#8B5CF6','#10B981','#F59E0B','#EF4444','#06B6D4'];
  const color = colors[name?.charCodeAt(0) % colors.length] || colors[0];
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: `${color}20`, color, border: `1.5px solid ${color}40`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: size * 0.35, fontWeight: 700, flexShrink: 0,
    }}>
      {initials}
    </div>
  );
}

/* ── PageHeader ── */
export function PageHeader({ title, subtitle, action }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
      <div>
        <h1 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text)' }}>{title}</h1>
        {subtitle && <div style={{ color: 'var(--muted)', fontSize: '13px', marginTop: '3px' }}>{subtitle}</div>}
      </div>
      {action}
    </div>
  );
}

/* ── FilterTabs ── */
export function FilterTabs({ options, value, onChange }) {
  return (
    <div style={{ display: 'flex', gap: '6px', marginBottom: '16px', flexWrap: 'wrap' }}>
      {options.map(opt => {
        const active = value === opt.value;
        return (
          <button key={opt.value} onClick={() => onChange(opt.value)} style={{
            padding: '6px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: 600,
            border: `1px solid ${active ? 'var(--accent)' : 'var(--border)'}`,
            background: active ? 'var(--accent-light)' : 'var(--surface)',
            color: active ? 'var(--accent)' : 'var(--muted)',
            cursor: 'pointer', transition: 'all .15s',
          }}>
            {opt.label}{opt.count != null && <span style={{ marginLeft: '5px', opacity: .7 }}>({opt.count})</span>}
          </button>
        );
      })}
    </div>
  );
}

/* ── Card ── */
export function Card({ children, style }) {
  return (
    <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', boxShadow: 'var(--shadow)', ...style }}>
      {children}
    </div>
  );
}
