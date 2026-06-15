import React, { useEffect, useState } from 'react';
import { getPayrolls, createPayroll, approvePayroll, payPayroll } from '../services/api';
import { Badge, Btn, Table, Modal, Input, FormGrid, Spinner } from '../components/UI';

const MONTHS = ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];

export default function Payroll() {
  const [payrolls, setPayrolls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ employeeId:'', year: new Date().getFullYear(), month: new Date().getMonth()+1, baseSalary:'', bonus:'0', deductions:'0' });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('ALL');

  const load = async () => {
    try { const res = await getPayrolls(); setPayrolls(res.data); }
    catch { setPayrolls([]); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async () => {
    setSaving(true); setError('');
    try {
      await createPayroll({
        employeeId: Number(form.employeeId),
        year: Number(form.year),
        month: Number(form.month),
        baseSalary: Number(form.baseSalary),
        bonus: Number(form.bonus),
        deductions: Number(form.deductions),
      });
      await load(); setModal(false);
    } catch (e) { setError(e.response?.data?.message || 'Hata oluştu.'); }
    finally { setSaving(false); }
  };

  const handleApprove = async (id) => {
    try { await approvePayroll(id); await load(); } catch {}
  };

  const handlePay = async (id) => {
    if (!window.confirm('Ödeme yapıldı olarak işaretlensin mi?')) return;
    try { await payPayroll(id); await load(); } catch {}
  };

  const set = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));

  const filtered = filter === 'ALL' ? payrolls : payrolls.filter(p => p.status === filter);

  const totalNet = payrolls.filter(p => p.status === 'PAID').reduce((s, p) => s + p.netSalary, 0);

  return (
    <div style={{ padding: '28px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h1 style={{ fontSize: '20px', fontWeight: 700 }}>Bordro</h1>
          <div style={{ color: 'var(--muted)', fontSize: '13px', marginTop: '2px' }}>
            Toplam ödenen: <span style={{ color: 'var(--green)', fontWeight: 600 }}>₺{totalNet.toLocaleString()}</span>
          </div>
        </div>
        <Btn onClick={() => { setForm({ employeeId:'', year:new Date().getFullYear(), month:new Date().getMonth()+1, baseSalary:'', bonus:'0', deductions:'0' }); setError(''); setModal(true); }}>
          + Bordro Oluştur
        </Btn>
      </div>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: '6px', marginBottom: '16px' }}>
        {['ALL', 'DRAFT', 'APPROVED', 'PAID'].map(s => (
          <button key={s} onClick={() => setFilter(s)} style={{
            padding: '6px 14px', borderRadius: '6px', border: '1px solid',
            borderColor: filter === s ? 'var(--accent)' : 'var(--border)',
            background: filter === s ? 'rgba(47,129,247,.1)' : 'transparent',
            color: filter === s ? 'var(--accent2)' : 'var(--muted)',
            fontSize: '12px', cursor: 'pointer', fontWeight: filter === s ? 600 : 400,
          }}>
            {s === 'ALL' ? 'Tümü' : s} {s !== 'ALL' && `(${payrolls.filter(p => p.status === s).length})`}
          </button>
        ))}
      </div>

      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', overflow: 'hidden' }}>
        {loading ? <Spinner /> : (
          <Table
            columns={['Çalışan ID', 'Dönem', 'Baz Maaş', 'Prim', 'Kesinti', 'Net Maaş', 'Durum', 'Ödeme Tarihi', 'İşlemler']}
            data={filtered}
            renderRow={p => [
              <td key="e" style={{ padding: '10px 14px', fontFamily: 'var(--mono)' }}>#{p.employeeId}</td>,
              <td key="d" style={{ padding: '10px 14px' }}>{MONTHS[p.month - 1]} {p.year}</td>,
              <td key="b" style={{ padding: '10px 14px', fontFamily: 'var(--mono)', fontSize: '13px' }}>₺{p.baseSalary?.toLocaleString()}</td>,
              <td key="bo" style={{ padding: '10px 14px', fontFamily: 'var(--mono)', fontSize: '13px', color: 'var(--green)' }}>+₺{p.bonus?.toLocaleString()}</td>,
              <td key="de" style={{ padding: '10px 14px', fontFamily: 'var(--mono)', fontSize: '13px', color: 'var(--red)' }}>-₺{p.deductions?.toLocaleString()}</td>,
              <td key="n" style={{ padding: '10px 14px', fontFamily: 'var(--mono)', fontSize: '13px', fontWeight: 700, color: 'var(--accent2)' }}>₺{p.netSalary?.toLocaleString()}</td>,
              <td key="s" style={{ padding: '10px 14px' }}><Badge status={p.status} /></td>,
              <td key="pd" style={{ padding: '10px 14px', color: 'var(--muted)', fontSize: '13px' }}>{p.paymentDate || '—'}</td>,
              <td key="x" style={{ padding: '10px 14px' }}>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {p.status === 'DRAFT' && (
                    <Btn variant="ghost" style={{ padding: '4px 10px', fontSize: '12px' }} onClick={() => handleApprove(p.id)}>Onayla</Btn>
                  )}
                  {p.status === 'APPROVED' && (
                    <Btn variant="success" style={{ padding: '4px 10px', fontSize: '12px' }} onClick={() => handlePay(p.id)}>Ödendi</Btn>
                  )}
                </div>
              </td>,
            ]}
          />
        )}
      </div>

      <Modal open={modal} onClose={() => setModal(false)} title="Yeni Bordro">
        <FormGrid>
          <Input label="Çalışan ID" type="number" value={form.employeeId} onChange={set('employeeId')} />
          <div>
            <label style={{ display: 'block', fontSize: '12px', color: 'var(--muted)', marginBottom: '4px' }}>Ay</label>
            <select value={form.month} onChange={set('month')}
              style={{ width: '100%', padding: '8px 12px', background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: '6px', color: 'var(--text)', fontSize: '14px', outline: 'none' }}>
              {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
            </select>
          </div>
          <Input label="Yıl" type="number" value={form.year} onChange={set('year')} />
          <Input label="Baz Maaş (₺)" type="number" value={form.baseSalary} onChange={set('baseSalary')} />
          <Input label="Prim (₺)" type="number" value={form.bonus} onChange={set('bonus')} />
          <Input label="Kesinti (₺)" type="number" value={form.deductions} onChange={set('deductions')} />
        </FormGrid>
        {form.baseSalary && (
          <div style={{ marginTop: '12px', padding: '12px', background: 'var(--surface2)', borderRadius: '6px', fontSize: '13px' }}>
            <span style={{ color: 'var(--muted)' }}>Net Maaş: </span>
            <span style={{ color: 'var(--green)', fontWeight: 700, fontFamily: 'var(--mono)' }}>
              ₺{(Number(form.baseSalary) + Number(form.bonus) - Number(form.deductions)).toLocaleString()}
            </span>
          </div>
        )}
        {error && <div style={{ marginTop: '12px', color: 'var(--red)', fontSize: '13px' }}>{error}</div>}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
          <Btn variant="ghost" onClick={() => setModal(false)}>İptal</Btn>
          <Btn onClick={handleCreate} disabled={saving}>{saving ? 'Oluşturuluyor...' : 'Oluştur'}</Btn>
        </div>
      </Modal>
    </div>
  );
}
