import React, { useEffect, useState } from 'react';
import { getEmployees, createEmployee, updateEmployee, deactivateEmployee } from '../services/api';
import { Badge, Btn, Table, Modal, Input, Select, FormGrid, Spinner } from '../components/UI';

const ROLES = ['ROLE_ADMIN', 'ROLE_HR', 'ROLE_EMPLOYEE'];
const DEPTS = ['Engineering', 'HR', 'Finance', 'Marketing', 'Operations', 'Sales', 'Legal'];

const empty = { firstName:'', lastName:'', email:'', password:'', department:'Engineering', position:'', salary:'', hireDate:'', role:'ROLE_EMPLOYEE' };

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // 'create' | 'edit'
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  const load = async () => {
    try { const res = await getEmployees(); setEmployees(res.data); }
    catch { setEmployees([]); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => { setForm(empty); setError(''); setModal('create'); };
  const openEdit = (emp) => {
    setSelected(emp);
    setForm({ firstName: emp.firstName, lastName: emp.lastName, department: emp.department, position: emp.position, salary: emp.salary });
    setError('');
    setModal('edit');
  };

  const handleSave = async () => {
    setSaving(true); setError('');
    try {
      if (modal === 'create') {
        await createEmployee({ ...form, salary: Number(form.salary) });
      } else {
        await updateEmployee(selected.id, { ...form, salary: Number(form.salary) });
      }
      await load();
      setModal(null);
    } catch (e) {
      setError(e.response?.data?.message || 'Bir hata oluştu.');
    } finally { setSaving(false); }
  };

  const handleDeactivate = async (id) => {
    if (!window.confirm('Çalışanı devre dışı bırakmak istediğinize emin misiniz?')) return;
    try { await deactivateEmployee(id); await load(); } catch {}
  };

  const f = form;
  const set = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));

  const filtered = employees.filter(e =>
    `${e.firstName} ${e.lastName} ${e.email} ${e.department}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: '28px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h1 style={{ fontSize: '20px', fontWeight: 700 }}>Çalışanlar</h1>
          <div style={{ color: 'var(--muted)', fontSize: '13px', marginTop: '2px' }}>{employees.length} çalışan</div>
        </div>
        <Btn onClick={openCreate}>+ Çalışan Ekle</Btn>
      </div>

      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', overflow: 'hidden' }}>
        <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)' }}>
          <input
            placeholder="İsim, e-posta veya departman ara..."
            value={search} onChange={e => setSearch(e.target.value)}
            style={{ width: '280px', padding: '7px 12px', background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: '6px', color: 'var(--text)', fontSize: '13px', outline: 'none' }}
          />
        </div>

        {loading ? <Spinner /> : (
          <Table
            columns={['Ad Soyad', 'E-posta', 'Departman', 'Pozisyon', 'Maaş', 'Rol', 'Durum', 'İşlemler']}
            data={filtered}
            renderRow={emp => [
              <td key="n" style={{ padding: '10px 14px', fontWeight: 500 }}>{emp.firstName} {emp.lastName}</td>,
              <td key="e" style={{ padding: '10px 14px', color: 'var(--muted)', fontSize: '13px' }}>{emp.email}</td>,
              <td key="d" style={{ padding: '10px 14px' }}>{emp.department}</td>,
              <td key="p" style={{ padding: '10px 14px', color: 'var(--muted)' }}>{emp.position}</td>,
              <td key="s" style={{ padding: '10px 14px', fontFamily: 'var(--mono)', fontSize: '13px' }}>₺{emp.salary?.toLocaleString()}</td>,
              <td key="r" style={{ padding: '10px 14px' }}><Badge status={emp.role} /></td>,
              <td key="a" style={{ padding: '10px 14px' }}><Badge status={emp.active} /></td>,
              <td key="x" style={{ padding: '10px 14px' }}>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <Btn variant="ghost" style={{ padding: '4px 10px', fontSize: '12px' }} onClick={() => openEdit(emp)}>Düzenle</Btn>
                  {emp.active && <Btn variant="danger" style={{ padding: '4px 10px', fontSize: '12px' }} onClick={() => handleDeactivate(emp.id)}>Devre Dışı</Btn>}
                </div>
              </td>,
            ]}
          />
        )}
      </div>

      <Modal open={!!modal} onClose={() => setModal(null)} title={modal === 'create' ? 'Yeni Çalışan' : 'Çalışanı Düzenle'}>
        <FormGrid>
          <Input label="Ad" value={f.firstName} onChange={set('firstName')} />
          <Input label="Soyad" value={f.lastName} onChange={set('lastName')} />
          {modal === 'create' && <>
            <Input label="E-posta" type="email" value={f.email} onChange={set('email')} />
            <Input label="Şifre" type="password" value={f.password} onChange={set('password')} />
          </>}
          <Select label="Departman" value={f.department} onChange={set('department')}>
            {DEPTS.map(d => <option key={d}>{d}</option>)}
          </Select>
          <Input label="Pozisyon" value={f.position} onChange={set('position')} />
          <Input label="Maaş (₺)" type="number" value={f.salary} onChange={set('salary')} />
          {modal === 'create' && <>
            <Input label="İşe Başlama" type="date" value={f.hireDate} onChange={set('hireDate')} />
            <Select label="Rol" value={f.role} onChange={set('role')}>
              {ROLES.map(r => <option key={r}>{r}</option>)}
            </Select>
          </>}
        </FormGrid>
        {error && <div style={{ marginTop: '12px', color: 'var(--red)', fontSize: '13px' }}>{error}</div>}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
          <Btn variant="ghost" onClick={() => setModal(null)}>İptal</Btn>
          <Btn onClick={handleSave} disabled={saving}>{saving ? 'Kaydediliyor...' : 'Kaydet'}</Btn>
        </div>
      </Modal>
    </div>
  );
}
