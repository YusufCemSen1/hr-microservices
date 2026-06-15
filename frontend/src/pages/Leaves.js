import React, { useEffect, useState } from 'react';
import { getLeaves, createLeave, processLeave } from '../services/api';
import { Badge, Btn, Table, Modal, Input, Select, FormGrid, Spinner } from '../components/UI';

const TYPES = ['ANNUAL', 'SICK', 'MATERNITY', 'PATERNITY', 'UNPAID', 'OTHER'];
const TYPE_TR = { ANNUAL: 'Yıllık', SICK: 'Hastalık', MATERNITY: 'Doğum', PATERNITY: 'Babalık', UNPAID: 'Ücretsiz', OTHER: 'Diğer' };

export default function Leaves() {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ employeeId: '', leaveType: 'ANNUAL', startDate: '', endDate: '', reason: '' });
  const [approvalForm, setApprovalForm] = useState({ status: 'APPROVED', approvedBy: '', rejectionReason: '' });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('ALL');

  const load = async () => {
    try { const res = await getLeaves(); setLeaves(res.data); }
    catch { setLeaves([]); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async () => {
    setSaving(true); setError('');
    try {
      await createLeave({ ...form, employeeId: Number(form.employeeId) });
      await load(); setModal(null);
    } catch (e) { setError(e.response?.data?.message || 'Hata oluştu.'); }
    finally { setSaving(false); }
  };

  const handleProcess = async () => {
    setSaving(true); setError('');
    try {
      await processLeave(selected.id, { ...approvalForm, approvedBy: Number(approvalForm.approvedBy) });
      await load(); setModal(null);
    } catch (e) { setError(e.response?.data?.message || 'Hata oluştu.'); }
    finally { setSaving(false); }
  };

  const set = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));
  const setA = (k) => (e) => setApprovalForm(p => ({ ...p, [k]: e.target.value }));

  const filtered = filter === 'ALL' ? leaves : leaves.filter(l => l.status === filter);

  return (
    <div style={{ padding: '28px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h1 style={{ fontSize: '20px', fontWeight: 700 }}>İzin Yönetimi</h1>
          <div style={{ color: 'var(--muted)', fontSize: '13px', marginTop: '2px' }}>
            {leaves.filter(l => l.status === 'PENDING').length} bekleyen talep
          </div>
        </div>
        <Btn onClick={() => { setForm({ employeeId:'', leaveType:'ANNUAL', startDate:'', endDate:'', reason:'' }); setError(''); setModal('create'); }}>
          + İzin Talebi
        </Btn>
      </div>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: '6px', marginBottom: '16px' }}>
        {['ALL', 'PENDING', 'APPROVED', 'REJECTED'].map(s => (
          <button key={s} onClick={() => setFilter(s)} style={{
            padding: '6px 14px', borderRadius: '6px', border: '1px solid',
            borderColor: filter === s ? 'var(--accent)' : 'var(--border)',
            background: filter === s ? 'rgba(47,129,247,.1)' : 'transparent',
            color: filter === s ? 'var(--accent2)' : 'var(--muted)',
            fontSize: '12px', cursor: 'pointer', fontWeight: filter === s ? 600 : 400,
          }}>
            {s === 'ALL' ? 'Tümü' : s} {s !== 'ALL' && `(${leaves.filter(l => l.status === s).length})`}
          </button>
        ))}
      </div>

      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', overflow: 'hidden' }}>
        {loading ? <Spinner /> : (
          <Table
            columns={['Çalışan ID', 'İzin Türü', 'Başlangıç', 'Bitiş', 'Gün', 'Durum', 'İşlemler']}
            data={filtered}
            renderRow={leave => [
              <td key="e" style={{ padding: '10px 14px', fontFamily: 'var(--mono)' }}>#{leave.employeeId}</td>,
              <td key="t" style={{ padding: '10px 14px' }}><Badge status={leave.leaveType} /> <span style={{ color: 'var(--muted)', fontSize: '12px', marginLeft: '4px' }}>{TYPE_TR[leave.leaveType]}</span></td>,
              <td key="s" style={{ padding: '10px 14px', fontFamily: 'var(--mono)', fontSize: '13px' }}>{leave.startDate}</td>,
              <td key="en" style={{ padding: '10px 14px', fontFamily: 'var(--mono)', fontSize: '13px' }}>{leave.endDate}</td>,
              <td key="d" style={{ padding: '10px 14px', fontFamily: 'var(--mono)' }}>{leave.totalDays}</td>,
              <td key="st" style={{ padding: '10px 14px' }}><Badge status={leave.status} /></td>,
              <td key="x" style={{ padding: '10px 14px' }}>
                {leave.status === 'PENDING' && (
                  <Btn variant="ghost" style={{ padding: '4px 10px', fontSize: '12px' }}
                    onClick={() => { setSelected(leave); setApprovalForm({ status: 'APPROVED', approvedBy: '', rejectionReason: '' }); setError(''); setModal('process'); }}>
                    İşlem Yap
                  </Btn>
                )}
              </td>,
            ]}
          />
        )}
      </div>

      {/* Create modal */}
      <Modal open={modal === 'create'} onClose={() => setModal(null)} title="Yeni İzin Talebi">
        <FormGrid>
          <Input label="Çalışan ID" type="number" value={form.employeeId} onChange={set('employeeId')} />
          <Select label="İzin Türü" value={form.leaveType} onChange={set('leaveType')}>
            {TYPES.map(t => <option key={t} value={t}>{TYPE_TR[t]}</option>)}
          </Select>
          <Input label="Başlangıç" type="date" value={form.startDate} onChange={set('startDate')} />
          <Input label="Bitiş" type="date" value={form.endDate} onChange={set('endDate')} />
          <div style={{ gridColumn: '1/-1' }}>
            <label style={{ display: 'block', fontSize: '12px', color: 'var(--muted)', marginBottom: '4px' }}>Açıklama</label>
            <textarea value={form.reason} onChange={set('reason')} rows={3}
              style={{ width: '100%', padding: '8px 12px', background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: '6px', color: 'var(--text)', fontSize: '14px', outline: 'none', resize: 'vertical' }} />
          </div>
        </FormGrid>
        {error && <div style={{ marginTop: '12px', color: 'var(--red)', fontSize: '13px' }}>{error}</div>}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
          <Btn variant="ghost" onClick={() => setModal(null)}>İptal</Btn>
          <Btn onClick={handleCreate} disabled={saving}>{saving ? 'Kaydediliyor...' : 'Oluştur'}</Btn>
        </div>
      </Modal>

      {/* Process modal */}
      <Modal open={modal === 'process'} onClose={() => setModal(null)} title="İzin Talebini İşle">
        {selected && (
          <div style={{ marginBottom: '16px', padding: '12px', background: 'var(--surface2)', borderRadius: '6px', fontSize: '13px' }}>
            <div style={{ color: 'var(--muted)', marginBottom: '4px' }}>Çalışan #{selected.employeeId} — {TYPE_TR[selected.leaveType]}</div>
            <div>{selected.startDate} → {selected.endDate} ({selected.totalDays} gün)</div>
            {selected.reason && <div style={{ color: 'var(--muted)', marginTop: '4px' }}>{selected.reason}</div>}
          </div>
        )}
        <FormGrid>
          <Select label="Karar" value={approvalForm.status} onChange={setA('status')}>
            <option value="APPROVED">Onayla</option>
            <option value="REJECTED">Reddet</option>
          </Select>
          <Input label="Onaylayan ID" type="number" value={approvalForm.approvedBy} onChange={setA('approvedBy')} />
          {approvalForm.status === 'REJECTED' && (
            <div style={{ gridColumn: '1/-1' }}>
              <Input label="Red Nedeni" value={approvalForm.rejectionReason} onChange={setA('rejectionReason')} />
            </div>
          )}
        </FormGrid>
        {error && <div style={{ marginTop: '12px', color: 'var(--red)', fontSize: '13px' }}>{error}</div>}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
          <Btn variant="ghost" onClick={() => setModal(null)}>İptal</Btn>
          <Btn variant={approvalForm.status === 'APPROVED' ? 'success' : 'danger'} onClick={handleProcess} disabled={saving}>
            {saving ? '...' : approvalForm.status === 'APPROVED' ? 'Onayla' : 'Reddet'}
          </Btn>
        </div>
      </Modal>
    </div>
  );
}
