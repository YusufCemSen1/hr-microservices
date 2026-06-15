import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { getEmployees, getPendingLeaves, getPayrolls } from '../services/api';
import { StatCard, Spinner } from '../components/UI';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [empRes, leaveRes, payRes] = await Promise.all([
          getEmployees(), getPendingLeaves(), getPayrolls(),
        ]);
        const employees = empRes.data;
        const pendingLeaves = leaveRes.data;
        const payrolls = payRes.data;
        const activeEmps = employees.filter(e => e.active).length;
        const paidPayrolls = payrolls.filter(p => p.status === 'PAID').length;
        const totalNet = payrolls.filter(p => p.status !== 'DRAFT')
          .reduce((s, p) => s + p.netSalary, 0);
        const depts = [...new Set(employees.map(e => e.department))];
        setStats({ total: employees.length, active: activeEmps, pendingLeaves: pendingLeaves.length, paidPayrolls, totalNet, depts: depts.length, payrolls: payrolls.length });
      } catch {
        setStats({ total: 0, active: 0, pendingLeaves: 0, paidPayrolls: 0, totalNet: 0, depts: 0, payrolls: 0 });
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div style={{ padding: '28px' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '4px' }}>
          Merhaba, {user?.fullName?.split(' ')[0]} 👋
        </h1>
        <div style={{ color: 'var(--muted)', fontSize: '13px' }}>
          {new Date().toLocaleDateString('tr-TR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>

      {loading ? <Spinner /> : (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '14px', marginBottom: '28px' }}>
            <StatCard label="Toplam Çalışan" value={stats.total} sub={`${stats.active} aktif`} color="var(--accent2)" />
            <StatCard label="Bekleyen İzin" value={stats.pendingLeaves} sub="Onay bekliyor" color="var(--yellow)" />
            <StatCard label="Bordro (Ödendi)" value={stats.paidPayrolls} sub={`${stats.payrolls} toplam`} color="var(--green)" />
            <StatCard label="Departman" value={stats.depts} sub="Farklı birim" color="var(--orange)" />
          </div>

          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', padding: '20px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '16px', color: 'var(--muted)' }}>HIZLI ERİŞİM</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '10px' }}>
              {[
                { label: 'Çalışan Ekle', href: '/employees', color: 'var(--accent)' },
                { label: 'İzin Talepleri', href: '/leaves', color: 'var(--yellow)' },
                { label: 'Bordro Oluştur', href: '/payroll', color: 'var(--green)' },
              ].map(item => (
                <a key={item.href} href={item.href} style={{
                  display: 'block', padding: '14px', background: 'var(--surface2)',
                  border: '1px solid var(--border)', borderRadius: '8px',
                  color: item.color, fontWeight: 600, fontSize: '13px',
                  transition: 'border-color .15s',
                }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = item.color}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
