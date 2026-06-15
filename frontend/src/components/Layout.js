import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const links = [
  { to: '/dashboard', icon: '⊞', label: 'Dashboard' },
  { to: '/employees', icon: '👥', label: 'Çalışanlar' },
  { to: '/leaves', icon: '📅', label: 'İzinler' },
  { to: '/payroll', icon: '💰', label: 'Bordro' },
];

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      {/* Sidebar */}
      <aside style={{
        width: '220px', flexShrink: 0,
        background: 'var(--surface)', borderRight: '1px solid var(--border)',
        display: 'flex', flexDirection: 'column',
      }}>
        {/* Logo */}
        <div style={{ padding: '20px 16px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: '13px', color: 'var(--accent2)', fontWeight: 600 }}>HR System</div>
          <div style={{ fontSize: '11px', color: 'var(--muted)', marginTop: '2px' }}>Admin Panel</div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '12px 8px' }}>
          {links.map(link => (
            <NavLink key={link.to} to={link.to} style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: '10px',
              padding: '9px 12px', borderRadius: '6px', marginBottom: '2px',
              color: isActive ? 'var(--text)' : 'var(--muted)',
              background: isActive ? 'rgba(47,129,247,.1)' : 'transparent',
              borderLeft: isActive ? '2px solid var(--accent)' : '2px solid transparent',
              fontSize: '14px', fontWeight: isActive ? 600 : 400,
              textDecoration: 'none', transition: 'all .15s',
            })}>
              <span style={{ fontSize: '15px' }}>{link.icon}</span>
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* User */}
        <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)' }}>
          <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '2px' }}>{user?.fullName}</div>
          <div style={{ fontSize: '11px', color: 'var(--muted)', marginBottom: '10px', fontFamily: 'var(--mono)' }}>{user?.role}</div>
          <button onClick={handleLogout} style={{
            width: '100%', padding: '7px', background: 'transparent',
            border: '1px solid var(--border)', borderRadius: '6px',
            color: 'var(--muted)', fontSize: '12px', cursor: 'pointer',
            transition: 'all .15s',
          }}
            onMouseEnter={e => { e.target.style.color = 'var(--red)'; e.target.style.borderColor = 'var(--red)'; }}
            onMouseLeave={e => { e.target.style.color = 'var(--muted)'; e.target.style.borderColor = 'var(--border)'; }}
          >
            Çıkış Yap
          </button>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, overflowY: 'auto', background: 'var(--bg)' }}>
        {children}
      </main>
    </div>
  );
}
