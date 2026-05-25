import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { BackendService } from '../services/backendService';
import { LogIn, UserPlus, ShieldCheck, Mail, Lock } from 'lucide-react';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const userData = await BackendService.login(email, password);
      if (userData) {
        if (userData.status === 'approved') {
          navigate('/');
        } else {
          navigate('/pending');
        }
      } else {
        setError('อีเมลหรือรหัสผ่านไม่ถูกต้อง');
      }
    } catch (err: any) {
      setError('เกิดข้อผิดพลาดในการเข้าสู่ระบบ');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-stone-50 p-4">
      <div className="w-full max-w-md space-y-8 rounded-3xl bg-white p-10 shadow-xl">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-lg">
            <ShieldCheck size={32} />
          </div>
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-stone-900">Sila Digital Plan</h2>
          <p className="mt-2 text-sm text-stone-500">เข้าสู่ระบบเพื่อบริหารแผนพัฒนาเทศบาล</p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-stone-700">อีเมล</label>
              <div className="relative mt-1">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-stone-400">
                  <Mail size={18} />
                </span>
                <input
                  type="email"
                  required
                  className="block w-full rounded-xl border border-stone-200 bg-stone-50 py-3 pl-10 pr-3 text-stone-900 focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm transition-all"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700">รหัสผ่าน</label>
              <div className="relative mt-1">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-stone-400">
                  <Lock size={18} />
                </span>
                <input
                  type="password"
                  required
                  className="block w-full rounded-xl border border-stone-200 bg-stone-50 py-3 pl-10 pr-3 text-stone-900 focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm transition-all"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>
          </div>

          {error && <p className="text-center text-sm text-red-500">{error}</p>}

          <button
            type="submit"
            className="flex w-full justify-center rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
          >
            <LogIn className="mr-2 h-5 w-5" />
            เข้าสู่ระบบ
          </button>
        </form>

        <div className="text-center">
          <p className="text-sm text-stone-500">
            ยังไม่มีบัญชี?{' '}
            <Link to="/register" className="font-semibold text-emerald-600 hover:text-emerald-500">
              ลงทะเบียนใหม่
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('รหัสผ่านไม่ตรงกัน');
      return;
    }
    try {
      await BackendService.register(email, password, {});
      navigate('/register-profile');
    } catch (err: any) {
      setError('ไม่สามารถลงทะเบียนได้: ' + err.message);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-stone-50 p-4">
      <div className="w-full max-w-md space-y-8 rounded-3xl bg-white p-10 shadow-xl">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-500 text-white shadow-lg">
            <UserPlus size={32} />
          </div>
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-stone-900">ลงทะเบียนใหม่</h2>
          <p className="mt-2 text-sm text-stone-500">สร้างบัญชีเพื่อเข้าใช้งานระบบ Sila Digital</p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleRegister}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-stone-700">อีเมล</label>
              <input
                type="email"
                required
                className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-3 text-stone-900 focus:border-sky-500 focus:ring-sky-500 sm:text-sm transition-all"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700">รหัสผ่าน</label>
              <input
                type="password"
                required
                className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-3 text-stone-900 focus:border-sky-500 focus:ring-sky-500 sm:text-sm transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700">ยืนยันรหัสผ่าน</label>
              <input
                type="password"
                required
                className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-3 text-stone-900 focus:border-sky-500 focus:ring-sky-500 sm:text-sm transition-all"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          </div>

          {error && <p className="text-center text-sm text-red-500">{error}</p>}

          <button
            type="submit"
            className="flex w-full justify-center rounded-xl bg-sky-600 px-4 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
          >
            ลงทะเบียน
          </button>
        </form>

        <div className="text-center">
          <p className="text-sm text-stone-500">
            มีบัญชีอยู่แล้ว?{' '}
            <Link to="/login" className="font-semibold text-sky-600 hover:text-sky-500">
              เข้าสู่ระบบ
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
