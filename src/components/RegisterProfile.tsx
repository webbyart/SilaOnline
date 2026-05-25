import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BackendService } from '../services/backendService';
import { UserProfile } from '../types';
import { UserCheck, Building2, Briefcase } from 'lucide-react';

export function RegisterProfile() {
  const [displayName, setDisplayName] = useState('');
  const [department, setDepartment] = useState('');
  const [position, setPosition] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const departments = [
    'สำนักปลัดเทศบาล',
    'กองคลัง',
    'กองช่าง',
    'กองสาธารณสุขและสิ่งแวดล้อม',
    'กองการศึกษา',
    'กองสวัสดิการสังคม',
    'กองการเจ้าหน้าที่',
    'กองยุทธศาสตร์และงบประมาณ',
    'หน่วยตรวจสอบภายใน'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const currentUser = BackendService.getCurrentUser();
    if (!currentUser) return;

    setLoading(true);
    try {
      const profile: UserProfile = {
        uid: currentUser.uid,
        email: currentUser.email || '',
        displayName,
        role: 'staff', // Default role
        department,
        position,
        status: 'pending',
        createdAt: new Date().toISOString()
      };

      await BackendService.updateUser(currentUser.uid, profile);
      navigate('/pending');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-stone-50 p-4">
      <div className="w-full max-w-lg space-y-8 rounded-3xl bg-white p-10 shadow-xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-stone-900">ข้อมูลส่วนตัว</h2>
          <p className="mt-2 text-sm text-stone-500">กรุณากรอกข้อมูลเพื่อขออนุมัติเข้าใช้งานระบบ</p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-stone-700">ชื่อ-นามสกุล</label>
              <div className="relative mt-1">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-stone-400">
                  <UserCheck size={18} />
                </span>
                <input
                  type="text"
                  required
                  className="block w-full rounded-xl border border-stone-200 bg-stone-50 py-3 pl-10 pr-3 text-stone-900 focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm transition-all"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700">กอง/สำนัก</label>
              <div className="relative mt-1">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-stone-400">
                  <Building2 size={18} />
                </span>
                <select
                  required
                  className="block w-full rounded-xl border border-stone-200 bg-stone-50 py-3 pl-10 pr-3 text-stone-900 focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm transition-all"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                >
                  <option value="">เลือกกอง/สำนัก</option>
                  {departments.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700">ตำแหน่ง</label>
              <div className="relative mt-1">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-stone-400">
                  <Briefcase size={18} />
                </span>
                <input
                  type="text"
                  required
                  className="block w-full rounded-xl border border-stone-200 bg-stone-50 py-3 pl-10 pr-3 text-stone-900 focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm transition-all"
                  value={position}
                  onChange={(e) => setPosition(e.target.value)}
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full justify-center rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-emerald-700 disabled:opacity-50"
          >
            {loading ? 'กำลังบันทึก...' : 'ส่งข้อมูลขออนุมัติ'}
          </button>
        </form>
      </div>
    </div>
  );
}

export function PendingApproval() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-stone-50 p-4">
      <div className="w-full max-w-md text-center space-y-6 rounded-3xl bg-white p-10 shadow-xl">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-amber-100 text-amber-600">
          <UserCheck size={40} />
        </div>
        <h2 className="text-2xl font-bold text-stone-900">รอการอนุมัติ</h2>
        <p className="text-stone-500">
          บัญชีของคุณอยู่ระหว่างการตรวจสอบโดยผู้ดูแลระบบ 
          กรุณารอการอนุมัติผ่านทางอีเมลหรือลองเข้าสู่ระบบใหม่อีกครั้งในภายหลัง
        </p>
        <button
          onClick={() => BackendService.logout()}
          className="text-sm font-semibold text-emerald-600 hover:text-emerald-500"
        >
          กลับไปหน้าเข้าสู่ระบบ
        </button>
      </div>
    </div>
  );
}
