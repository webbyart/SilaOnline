import React, { useState, useEffect } from 'react';
import { BackendService } from '../services/backendService';
import { UserProfile, UserRole, UserStatus, Project } from '../types';
import { UserCheck, UserX, Shield, ShieldAlert, CheckCircle2, XCircle, AlertCircle, Database } from 'lucide-react';
import { populateSampleData } from '../services/sampleData';
import { GoogleSheetsService } from '../services/googleSheetsService';

export default function AdminPanel() {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const handlePopulateSampleData = async () => {
    if (confirm('คุณต้องการเพิ่มข้อมูลตัวอย่างใช่หรือไม่? ข้อมูลจะถูกเพิ่มลงในระบบโดยตรง')) {
      await populateSampleData();
      fetchUsers();
    }
  };

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const userList = await BackendService.getUsers();
      setUsers(userList);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleStatusChange = async (uid: string, status: UserStatus) => {
    await BackendService.updateUser(uid, { status });
    fetchUsers();
  };

  const handleRoleChange = async (uid: string, role: UserRole) => {
    await BackendService.updateUser(uid, { role });
    fetchUsers();
  };

  if (error) return (
    <div className="rounded-3xl bg-red-50 p-8 text-center border border-red-100">
      <AlertCircle size={48} className="mx-auto text-red-500 mb-4" />
      <h3 className="text-lg font-bold text-red-900">เกิดข้อผิดพลาดในการดึงข้อมูล</h3>
      <p className="text-red-600 mt-2 text-sm max-w-md mx-auto overflow-hidden text-ellipsis">
        {error}
      </p>
    </div>
  );

  if (loading) return <div className="animate-pulse space-y-4">
    <div className="h-10 bg-stone-200 rounded-xl"></div>
    <div className="h-64 bg-stone-200 rounded-2xl"></div>
  </div>;

  const [spreadsheetId, setSpreadsheetId] = useState(GoogleSheetsService.getSpreadsheetId() || '');
  const [scriptUrl, setScriptUrl] = useState(GoogleSheetsService.getScriptUrl() || '');
  const [syncing, setSyncing] = useState(false);

  const handleSaveConfig = () => {
    GoogleSheetsService.setSpreadsheetId(spreadsheetId);
    GoogleSheetsService.setScriptUrl(scriptUrl);
    alert('บันทึกการตั้งค่าเรียบร้อยแล้ว');
  };

  const handleCreateNewSheet = async () => {
    try {
      setSyncing(true);
      const id = await GoogleSheetsService.createNewSpreadsheet();
      setSpreadsheetId(id);
      alert(`สร้าง Spreadsheet ใหม่เรียบร้อยแล้ว: ${id}`);
    } catch (err: any) {
      alert('ไม่สามารถสร้าง Spreadsheet ได้: ' + err.message);
    } finally {
      setSyncing(false);
    }
  };

  const handleSyncAllToSheets = async () => {
    try {
      setSyncing(true);
      const projects = await BackendService.getProjects();
      await GoogleSheetsService.syncAllProjects(projects);
      alert('ซิงค์ข้อมูลทั้งหมดไปยัง Google Sheets เรียบร้อยแล้ว');
    } catch (err: any) {
      alert('ไม่สามารถซิงค์ข้อมูลได้: ' + err.message);
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">จัดการผู้ดูแลระบบ</h1>
          <p className="text-stone-500">จัดการสิทธิ์ผู้ใช้งานและการเชื่อมต่อ Google Sheets</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={handlePopulateSampleData}
            className="flex items-center gap-2 rounded-xl bg-stone-100 px-4 py-2.5 text-sm font-semibold text-stone-600 shadow-sm transition-all hover:bg-stone-200"
          >
            <Database size={18} />
            เพิ่มข้อมูลตัวอย่าง
          </button>
        </div>
      </div>

      {/* Google Sheets Integration */}
      <div className="rounded-3xl bg-white p-8 shadow-sm border border-stone-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
            <Database size={20} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-stone-900">การเชื่อมต่อ Google Sheets</h2>
            <p className="text-sm text-stone-500">ซิงค์ข้อมูลโครงการทั้งหมดไปยัง Google Sheets เพื่อการจัดการที่ง่ายขึ้น</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-stone-700">Spreadsheet ID</label>
              <input 
                type="text" 
                value={spreadsheetId}
                onChange={(e) => setSpreadsheetId(e.target.value)}
                placeholder="กรอก Spreadsheet ID จาก URL"
                className="mt-1 w-full rounded-xl border-stone-200 bg-stone-50 px-4 py-2.5 text-sm focus:ring-emerald-500"
              />
              <p className="mt-1 text-[10px] text-stone-400">ตัวอย่าง: 1abc123... (จาก URL ของ Google Sheets)</p>
            </div>
            
            <div>
              <label className="text-sm font-semibold text-stone-700">Google Apps Script URL (Web App)</label>
              <input 
                type="text" 
                value={scriptUrl}
                onChange={(e) => setScriptUrl(e.target.value)}
                placeholder="https://script.google.com/macros/s/.../exec"
                className="mt-1 w-full rounded-xl border-stone-200 bg-stone-50 px-4 py-2.5 text-sm focus:ring-emerald-500"
              />
              <p className="mt-1 text-[10px] text-stone-400">URL ของ Web App ที่ Deploy จาก Apps Script</p>
            </div>

            <button 
              onClick={handleSaveConfig}
              className="w-full rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-bold text-white hover:bg-stone-800 transition-all"
            >
              บันทึกการตั้งค่าทั้งหมด
            </button>
          </div>

          <div className="flex flex-col justify-end gap-3">
            <div className="flex gap-3">
              <button 
                onClick={handleCreateNewSheet}
                disabled={syncing}
                className="flex-1 rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm font-bold text-stone-700 hover:bg-stone-50 transition-all disabled:opacity-50"
              >
                {syncing ? 'กำลังสร้าง...' : 'สร้าง Sheet ใหม่'}
              </button>
              <button 
                onClick={handleSyncAllToSheets}
                disabled={syncing || !spreadsheetId}
                className="flex-1 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white shadow-md hover:bg-emerald-700 transition-all disabled:opacity-50"
              >
                {syncing ? 'กำลังซิงค์...' : 'ซิงค์ข้อมูลทั้งหมด'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm border border-stone-100">
        <table className="w-full text-left text-sm">
          <thead className="bg-stone-50 text-stone-500 uppercase text-[10px] tracking-wider font-bold">
            <tr>
              <th className="px-6 py-4">ผู้ใช้งาน</th>
              <th className="px-6 py-4">กอง/สำนัก</th>
              <th className="px-6 py-4">บทบาท</th>
              <th className="px-6 py-4">สถานะ</th>
              <th className="px-6 py-4">จัดการ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {users.map((user) => (
              <tr key={user.uid} className="hover:bg-stone-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-semibold text-stone-900">{user.displayName}</div>
                  <div className="text-xs text-stone-400">{user.email}</div>
                </td>
                <td className="px-6 py-4 text-stone-500">{user.department}</td>
                <td className="px-6 py-4">
                  <select 
                    value={user.role}
                    onChange={(e) => handleRoleChange(user.uid, e.target.value as UserRole)}
                    className="rounded-lg border-stone-200 bg-stone-50 text-xs focus:ring-emerald-500"
                  >
                    <option value="staff">เจ้าหน้าที่</option>
                    <option value="director">ผอ.กอง</option>
                    <option value="strategy">กองยุทธศาสตร์</option>
                    <option value="executive">ผู้บริหาร</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
                <td className="px-6 py-4">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    user.status === 'approved' ? 'bg-emerald-100 text-emerald-600' : 
                    user.status === 'pending' ? 'bg-amber-100 text-amber-600' : 'bg-red-100 text-red-600'
                  }`}>
                    {user.status === 'approved' ? 'อนุมัติแล้ว' : user.status === 'pending' ? 'รออนุมัติ' : 'ปฏิเสธ'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    {user.status !== 'approved' && (
                      <button 
                        onClick={() => handleStatusChange(user.uid, 'approved')}
                        className="flex items-center gap-1 rounded-lg bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-600 hover:bg-emerald-100"
                      >
                        <CheckCircle2 size={14} /> อนุมัติ
                      </button>
                    )}
                    {user.status !== 'rejected' && (
                      <button 
                        onClick={() => handleStatusChange(user.uid, 'rejected')}
                        className="flex items-center gap-1 rounded-lg bg-red-50 px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-100"
                      >
                        <XCircle size={14} /> ปฏิเสธ
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
