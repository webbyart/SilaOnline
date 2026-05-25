import React, { useState, useEffect } from 'react';
import { BackendService } from '../services/backendService';
import { Project, BudgetLog } from '../types';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from 'recharts';
import { 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  Banknote,
  FileStack,
  History
} from 'lucide-react';

export default function Dashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [logs, setLogs] = useState<BudgetLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const projectList = await BackendService.getProjects();
        setProjects(projectList);
        const logList = await BackendService.getLogs();
        setLogs(logList);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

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
    <div className="h-32 bg-stone-200 rounded-2xl"></div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="h-64 bg-stone-200 rounded-2xl"></div>
      <div className="h-64 bg-stone-200 rounded-2xl"></div>
    </div>
  </div>;

  const stats = [
    { label: 'โครงการทั้งหมด', value: projects.length, icon: FileStack, color: 'bg-blue-500' },
    { label: 'งบประมาณรวม', value: projects.reduce((sum, p) => sum + (p.budgetRequested || 0), 0).toLocaleString(), icon: Banknote, color: 'bg-emerald-500' },
    { label: 'อนุมัติแล้ว', value: projects.filter(p => p.status === 'approved').length, icon: CheckCircle2, color: 'bg-sky-500' },
    { label: 'รอการตรวจสอบ', value: projects.filter(p => p.status === 'submitted').length, icon: Clock, color: 'bg-amber-500' },
  ];

  const statusData = [
    { name: 'ฉบับแรก', value: projects.filter(p => p.projectStatus === 'initial').length },
    { name: 'เพิ่มเติม', value: projects.filter(p => p.projectStatus === 'additional').length },
    { name: 'เปลี่ยนแปลง', value: projects.filter(p => p.projectStatus === 'changed').length },
    { name: 'แก้ไข', value: projects.filter(p => p.projectStatus === 'corrected').length },
  ];

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444'];

  const deptBudgetComparison = projects.reduce((acc: any[], p) => {
    const existing = acc.find(item => item.name === p.department);
    if (existing) {
      existing.requested += p.budgetRequested;
      existing.approved += p.budgetApproved || 0;
    } else {
      acc.push({ 
        name: p.department, 
        requested: p.budgetRequested, 
        approved: p.budgetApproved || 0 
      });
    }
    return acc;
  }, []);

  const yoyData = projects.reduce((acc: any[], p) => {
    const year = p.fiscalYear;
    const existing = acc.find(item => item.year === year);
    if (existing) {
      existing.count += 1;
      existing.budget += p.budgetRequested;
    } else {
      acc.push({ year, count: 1, budget: p.budgetRequested });
    }
    return acc;
  }, []).sort((a, b) => a.year - b.year);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">ภาพรวมระบบ (Dashboard)</h1>
          <p className="text-stone-500">สรุปข้อมูลแผนพัฒนาและงบประมาณดิจิทัล</p>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-white p-2 shadow-sm">
          <span className="text-sm font-medium text-stone-500">ปีงบประมาณ:</span>
          <select className="rounded-lg border-none bg-stone-50 text-sm font-bold focus:ring-0">
            <option>2571</option>
            <option>2572</option>
            <option>2573</option>
            <option>2574</option>
            <option>2575</option>
          </select>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-3xl bg-white p-6 shadow-sm transition-all hover:shadow-md">
            <div className="flex items-center justify-between">
              <div className={`rounded-2xl ${stat.color} p-3 text-white shadow-lg`}>
                <stat.icon size={24} />
              </div>
              <span className="flex items-center text-xs font-medium text-emerald-600">
                <TrendingUp size={14} className="mr-1" /> +12%
              </span>
            </div>
            <div className="mt-4">
              <p className="text-sm font-medium text-stone-500">{stat.label}</p>
              <h3 className="text-2xl font-bold text-stone-900">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Status Chart */}
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <h3 className="mb-6 text-lg font-bold text-stone-900">สถานะโครงการ</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* YoY Project Count Chart */}
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <h3 className="mb-6 text-lg font-bold text-stone-900">จำนวนโครงการรายปี (YoY)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={yoyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                <Tooltip cursor={{fill: '#f8fafc'}} />
                <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} name="จำนวนโครงการ" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Budget Comparison Chart */}
        <div className="rounded-3xl bg-white p-6 shadow-sm lg:col-span-2">
          <h3 className="mb-6 text-lg font-bold text-stone-900">เปรียบเทียบงบประมาณที่เสนอ vs อนุมัติ ตามกอง/สำนัก</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptBudgetComparison}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                <Tooltip cursor={{fill: '#f8fafc'}} />
                <Legend />
                <Bar dataKey="requested" fill="#10b981" radius={[4, 4, 0, 0]} name="งบประมาณที่เสนอ" />
                <Bar dataKey="approved" fill="#3b82f6" radius={[4, 4, 0, 0]} name="งบประมาณที่อนุมัติ" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Budget Logs History Table */}
        <div className="rounded-3xl bg-white p-6 shadow-sm lg:col-span-2 border border-stone-100">
          <div className="flex items-center gap-2 mb-6">
            <History className="text-emerald-600" size={22} />
            <h3 className="text-lg font-bold text-stone-900">ประวัติการปรับปรุงงบประมาณ</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-stone-50 text-stone-500 uppercase text-[10px] tracking-wider font-bold">
                <tr>
                  <th className="px-6 py-4">วันที่/เวลา</th>
                  <th className="px-6 py-4">โครงการ</th>
                  <th className="px-6 py-4">ประเภท</th>
                  <th className="px-6 py-4 text-right">งบประมาณเดิม (บาท)</th>
                  <th className="px-6 py-4 text-right">งบประมาณใหม่ (บาท)</th>
                  <th className="px-6 py-4">ผู้ดำเนินการ</th>
                  <th className="px-6 py-4">หมายเหตุ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {logs.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-8 text-center text-stone-400">
                      ไม่พบประวัติการปรับลดหรือตัดงบประมาณ
                    </td>
                  </tr>
                ) : (
                  [...logs].reverse().map((log) => {
                    const matchedProject = projects.find(p => p.id === log.projectId);
                    return (
                      <tr key={log.id} className="hover:bg-stone-50/50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap text-stone-500 text-xs">
                          {new Date(log.timestamp).toLocaleString('th-TH')}
                        </td>
                        <td className="px-6 py-4 font-medium text-stone-900">
                          {matchedProject?.title || 'โครงการทั่วไป'}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${
                            log.changeType === 'cut' 
                              ? 'bg-red-50 text-red-700 ring-red-700/10' 
                              : log.changeType === 'adjust' 
                                ? 'bg-amber-50 text-amber-700 ring-amber-700/10'
                                : 'bg-blue-50 text-blue-700 ring-blue-700/10'
                          }`}>
                            {log.changeType === 'cut' ? 'ปรับลดงบประมาณ' : log.changeType === 'adjust' ? 'ปรับปรุง/อนุมัติ' : 'โอนย้ายงบ'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right font-mono text-stone-600">
                          {log.previousAmount.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 text-right font-mono text-emerald-600 font-semibold">
                          {log.newAmount.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 text-stone-500 text-xs">
                          {log.updatedBy === 'system' ? 'ระบบกลาง (System)' : 'ผู้บริหาร/เจ้าหน้าที่'}
                        </td>
                        <td className="px-6 py-4 text-stone-600">
                          {log.reason}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
