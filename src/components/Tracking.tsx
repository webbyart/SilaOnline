import React, { useState, useEffect } from 'react';
import { BackendService } from '../services/backendService';
import { Project, ProgressReport } from '../types';
import { 
  BarChart3, 
  Search, 
  Filter, 
  Plus, 
  CheckCircle2, 
  Clock, 
  XOctagon, 
  AlertTriangle,
  FileText,
  TrendingUp,
  User,
  Calendar
} from 'lucide-react';

export default function Tracking() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [reports, setReports] = useState<ProgressReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('');
  const [selectedYear, setSelectedYear] = useState('');

  // Report Modal states
  const [showModal, setShowModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState('');
  const [reportPeriod, setReportPeriod] = useState('2571-Q1');
  const [reportStatus, setReportStatus] = useState<'not_started' | 'ongoing' | 'completed' | 'cancelled' | 'no_budget'>('ongoing');
  const [reportPercent, setReportPercent] = useState(50);
  const [reportDetails, setReportDetails] = useState('');

  const fetchData = async () => {
    try {
      const projList = await BackendService.getProjects();
      setProjects(projList);
      const repList = await BackendService.getProgressReports();
      setReports(repList);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSaveReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProject) return;

    try {
      const currentUser = BackendService.getCurrentUser();
      await BackendService.saveProgressReport({
        projectId: selectedProject,
        period: reportPeriod,
        status: reportStatus,
        percentage: Number(reportPercent),
        details: reportDetails,
        reportedBy: currentUser?.displayName || 'User'
      });

      // Update project progress
      const targetProj = projects.find(p => p.id === selectedProject);
      if (targetProj) {
        targetProj.budgetApproved = targetProj.budgetApproved || 0; // retain status or variables
        // We can locally update state as well
      }

      setShowModal(false);
      setSelectedProject('');
      setReportDetails('');
      setReportPercent(50);
      fetchData();
    } catch (err: any) {
      alert(err.message);
    }
  };

  if (loading) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-10 bg-stone-200 rounded-xl w-1/4"></div>
        <div className="h-32 bg-stone-200 rounded-3xl"></div>
        <div className="h-64 bg-stone-200 rounded-3xl"></div>
      </div>
    );
  }

  // Filters
  const depts = Array.from(new Set(projects.map(p => p.department)));
  const years = Array.from(new Set(projects.map(p => p.fiscalYear))).sort((a,b)=>a-b);

  const filteredProjects = projects.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = !selectedDept || p.department === selectedDept;
    const matchesYear = !selectedYear || p.fiscalYear === Number(selectedYear);
    return matchesSearch && matchesDept && matchesYear;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle2 className="text-emerald-500" size={18} />;
      case 'ongoing': return <Clock className="text-blue-500 animate-pulse" size={18} />;
      case 'cancelled': return <XOctagon className="text-red-500" size={18} />;
      case 'no_budget': return <AlertTriangle className="text-stone-400" size={18} />;
      default: return <Clock className="text-stone-400" size={18} />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-900\">ติดตามและประเมินผลโครงการ</h1>
          <p className="text-stone-500 text-sm">ตรวจสอบสถานะความก้าวหน้าและการคัดกรองงบประมาณรายจ่าย</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-600/10 hover:bg-emerald-500 transition-all"
        >
          <Plus size={18} />
          <span>บันทึกความก้าวหน้า</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4 bg-white p-4 rounded-3xl border border-stone-100 shadow-sm">
        <div className="relative">
          <Search className="absolute left-3 top-3 text-stone-400" size={18} />
          <input
            type="text"
            placeholder="ค้นหาชื่อแผนงาน/รหัสโครงการ..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-2xl border border-stone-200 pl-10 pr-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
          />
        </div>
        <div>
          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="w-full rounded-2xl border border-stone-200 px-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
          >
            <option value="">กอง/สำนักทั้งหมด</option>
            {depts.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
        <div>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="w-full rounded-2xl border border-stone-200 px-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
          >
            <option value="">ปีงบประมาณทั้งหมด</option>
            {years.map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-2 text-stone-400 text-xs pl-2">
          <Filter size={14} />
          <span>กรองโครงการแล้ว {filteredProjects.length} รายการ</span>
        </div>
      </div>

      {/* Projects Timeline Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filteredProjects.map((p) => {
          const matchedReports = reports.filter(r => r.projectId === p.id).sort((a,b) => b.timestamp.localeCompare(a.timestamp));
          const latestReport = matchedReports[0];
          const calculatedPct = latestReport ? latestReport.percentage : (p.status === 'approved' ? 25 : 0);
          
          return (
            <div key={p.id} className="rounded-3xl bg-white border border-stone-100 p-6 shadow-sm hover:shadow-md transition-all space-y-4">
              <div className="flex items-start justify-between gap-2 border-b border-stone-50 pb-3">
                <div>
                  <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">
                    {p.type} / ลำดับสิทธิ์ {p.projectStatus}
                  </span>
                  <h3 className="font-bold text-stone-900 text-sm mt-1 leading-snug">{p.title}</h3>
                </div>
                <span className={`rounded-xl px-2.5 py-1 text-xs font-semibold ${
                  p.status === 'approved' ? 'bg-emerald-50 text-emerald-700' : 'bg-stone-50 text-stone-500'
                }`}>
                  {p.status === 'approved' ? 'อนุมัติงบ' : 'รอดำเนินงาน'}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1">
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-stone-500">ความคืบหน้าโครงการ</span>
                  <span className="text-emerald-600 font-bold">{calculatedPct}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-stone-100 overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 transition-all duration-500"
                    style={{ width: `${calculatedPct}%` }}
                  ></div>
                </div>
              </div>

              {/* Report Timeline inside Card */}
              <div className="bg-stone-50/70 border border-stone-100/50 rounded-2xl p-4 text-xs space-y-3">
                <div className="flex items-center justify-between font-bold border-b border-stone-200/50 pb-2 text-stone-400">
                  <span className="uppercase tracking-wider">บันทึกความก้าวหน้าล่าสุด</span>
                  <span>{latestReport ? latestReport.period : 'ไม่มีประวัติรายงาน'}</span>
                </div>
                {latestReport ? (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-stone-800">
                      {getStatusIcon(latestReport.status)}
                      <span className="font-semibold text-stone-900">
                        {latestReport.status === 'completed' ? 'เสร็จเรียบร้อยแล้ว' : 'อยู่ระหว่างดำเนินการ'}
                      </span>
                    </div>
                    <p className="text-stone-500 leading-relaxed italic">
                      "{latestReport.details || 'ไม่มีรายละเอียดเพิ่มเติม'}"
                    </p>
                    <div className="flex items-center gap-4 text-[10px] text-stone-400 font-semibold pt-1">
                      <span className="flex items-center gap-1">
                        <User size={12} /> {latestReport.reportedBy}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar size={12} /> {new Date(latestReport.timestamp).toLocaleDateString('th-TH')}
                      </span>
                    </div>
                  </div>
                ) : (
                  <p className="text-stone-400 italic text-center py-2">
                    โครงการยังไม่ได้บันทึกรายงานความคืบหน้ารายสัปดาห์
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* REPORT PROGRESS MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/60 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl p-6 sm:p-8 w-full max-w-lg border border-stone-100 shadow-xl max-h-[90vh] overflow-y-auto">
            <h3 className="font-extrabold text-stone-900 text-lg mb-6 flex items-center gap-2">
              <BarChart3 className="text-emerald-600" size={20} />
              <span>บันทึกความต้องการ / ความก้าวหน้าโครงการ</span>
            </h3>

            <form onSubmit={handleSaveReport} className="space-y-4 text-sm">
              <div className="space-y-1">
                <label className="font-bold text-stone-700 block">เลือกโครงการ:</label>
                <select
                  required
                  value={selectedProject}
                  onChange={(e) => setSelectedProject(e.target.value)}
                  className="w-full border border-stone-200 rounded-2xl px-4 py-3 outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 text-stone-900"
                >
                  <option value="">-- กรุณาเลือกโครงการ --</option>
                  {projects.filter(p => p.status === 'approved').map(p => (
                    <option key={p.id} value={p.id}>{p.title} ({p.id})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-stone-700 block">ระยะเวลารายงาน:</label>
                  <select
                    value={reportPeriod}
                    onChange={(e) => setReportPeriod(e.target.value)}
                    className="w-full border border-stone-200 rounded-2xl px-4 py-3 outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                  >
                    <option value="2571-Q1">ปี 2571 - ไตรมาส 1</option>
                    <option value="2571-Q2">ปี 2571 - ไตรมาส 2</option>
                    <option value="2571-Q3">ปี 2571 - ไตรมาส 3</option>
                    <option value="2571-Q4">ปี 2571 - ไตรมาส 4</option>
                    <option value="2572-Q1">ปี 2572 - ไตรมาส 1</option>
                    <option value="2572-Q2">ปี 2572 - ไตรมาส 2</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-stone-700 block">สถานะโครงการ:</label>
                  <select
                    value={reportStatus}
                    onChange={(e) => setReportStatus(e.target.value as any)}
                    className="w-full border border-stone-200 rounded-2xl px-4 py-3 outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                  >
                    <option value="not_started">ยังไม่เริ่มต้น</option>
                    <option value="ongoing">อยู่ระหว่างดำเนินงาน</option>
                    <option value="completed">เสร็จสมบูรณ์</option>
                    <option value="cancelled">ยกเลิกโครงการ</option>
                    <option value="no_budget">ไม่ได้รับงบประมาณ</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="font-bold text-stone-700">เปอร์เซ็นต์ความคืบหน้า:</label>
                  <span className="text-emerald-700 font-extrabold">{reportPercent}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={reportPercent}
                  onChange={(e) => setReportPercent(Number(e.target.value))}
                  className="w-full h-2 bg-stone-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-stone-700 block">รายละเอียดอัพเดต/ความเห็น:</label>
                <textarea
                  required
                  rows={3}
                  value={reportDetails}
                  onChange={(e) => setReportDetails(e.target.value)}
                  placeholder="เขียนอธิบายความคืบหน้า ปัญหา หรืออุปสรรคของการดำเนินโครงการ..."
                  className="w-full border border-stone-200 rounded-2xl px-4 py-3 outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-3 rounded-2xl bg-stone-100 text-stone-600 font-bold hover:bg-stone-200 transition-all text-xs"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-3 rounded-2xl bg-emerald-600 text-white font-bold hover:bg-emerald-500 transition-all text-xs shadow-lg shadow-emerald-500/10"
                >
                  บันทึกรายงาน
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
