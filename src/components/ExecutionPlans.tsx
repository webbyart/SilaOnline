import React, { useState, useEffect } from 'react';
import { BackendService } from '../services/backendService';
import { Project, ProjectType, ProjectLifeCycleStatus } from '../types';
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  Download, 
  Calendar,
  Check,
  TrendingUp,
  Sliders
} from 'lucide-react';
import { exportProjectToPDF, exportProjectListToPDF } from '../services/pdfService';
import { getStrategiesByOrg } from '../services/planTemplatesData';

export default function ExecutionPlans() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'pod01' | 'pod02'>('pod02'); // Defaults to pd.02 matrix
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStrategy, setSelectedStrategy] = useState('');
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const activeOrg = localStorage.getItem('sila_active_org') || 'sila';
  const strategies = getStrategiesByOrg(activeOrg as 'sila' | 'chaiyaphum');

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const projectList = await BackendService.getProjects();
      setProjects(projectList);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, [activeOrg]);

  const handleToggleQuarter = async (project: Project, qKey: 'q1' | 'q2' | 'q3' | 'q4') => {
    try {
      const updated = {
        ...project,
        [qKey]: !project[qKey],
        updatedAt: new Date().toISOString()
      };
      // Optimistic state update
      setProjects(prev => prev.map(p => p.id === project.id ? updated : p));
      await BackendService.saveProject(updated);
    } catch (err: any) {
      console.error('Failed to update quarter status:', err);
      fetchProjects(); // revert on failure
    }
  };

  const getStatusBadge = (status: string) => {
    const styles: any = {
      draft: 'bg-stone-100 text-stone-600 border border-stone-200',
      submitted: 'bg-amber-100 text-amber-700 border border-amber-205',
      approved: 'bg-emerald-100 text-emerald-850 border border-emerald-200',
      rejected: 'bg-red-100 text-red-700 border border-red-200',
    };
    return <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase ${styles[status] || styles.draft}`}>{status === 'approved' ? 'อนุมัติแล้ว' : status === 'submitted' ? 'รอตรวจ' : status === 'rejected' ? 'ระงับ' : 'ร่าง'}</span>;
  };

  if (error) return (
    <div className="rounded-3xl bg-red-50 p-8 text-center border border-red-100">
      <AlertCircle size={48} className="mx-auto text-red-500 mb-4" />
      <h3 className="text-lg font-bold text-red-900">เกิดข้อผิดพลาดในการดึงข้อมูลแผนดำเนินงาน</h3>
      <p className="text-red-600 mt-2 text-sm">{error}</p>
    </div>
  );

  // Grouping for แบบ ผด.01 summary report
  const summaryByStrategy = strategies.map(strat => {
    const stratProjects = projects.filter(p => p.strategyId === strat.id);
    const approvedProj = stratProjects.filter(p => p.status === 'approved');
    const totalBudget = stratProjects.reduce((sum, p) => sum + (p.budgetRequested || 0), 0);
    const approvedBudget = approvedProj.reduce((sum, p) => sum + (p.budgetRequested || 0), 0);

    return {
      strategyId: strat.id,
      title: strat.title,
      totalCount: stratProjects.length,
      approvedCount: approvedProj.length,
      totalBudget,
      approvedBudget
    };
  });

  const totalSummaryProjects = summaryByStrategy.reduce((sum, s) => sum + s.totalCount, 0);
  const totalSummaryBudget = summaryByStrategy.reduce((sum, s) => sum + s.totalBudget, 0);

  // Filter projects for แบบ ผด.02 detailed view
  const filteredProjects = projects.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStrategy = !selectedStrategy || p.strategyId === selectedStrategy;
    return matchesSearch && matchesStrategy;
  });

  return (
    <div className="space-y-6">
      {/* Header section with government title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-stone-900 font-prompt border-l-4 border-amber-500 pl-3">แผนดำเนินงานประจำปี (แบบ ผด.01 / ผด.02)</h1>
          <p className="text-stone-500 text-xs mt-1">เครื่องมือกรองเวลาจัดแบ่งงบประมาณสะสมรายไตรมาสตามระเบียบพัสดุและงบประมาณแผ่นดิน</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => exportProjectListToPDF(projects, 'Annual Action Plan Report')}
            className="flex items-center gap-2 rounded-xl bg-stone-100 border border-stone-200 px-4 py-2 text-xs font-bold text-stone-600 shadow-sm transition-all hover:bg-stone-200"
          >
            <Download size={14} />
            ส่งออกแผนทั้งหมด
          </button>
          <button 
            onClick={() => { setEditingProject(null); setShowForm(true); }}
            className="flex items-center gap-2 rounded-xl bg-stone-900 border border-stone-950 px-4 py-2 text-xs font-black text-white shadow-md transition-all hover:bg-stone-850"
          >
            <Plus size={14} />
            เพิ่มแผนดำเนินงานใหม่
          </button>
        </div>
      </div>

      {/* Government Template Selectors */}
      <div className="flex border-b border-stone-200/80">
        <button
          onClick={() => setActiveTab('pod02')}
          className={`px-5 py-3 text-xs font-black border-b-2 font-prompt transition-all ${
            activeTab === 'pod02'
              ? 'border-stone-900 text-stone-900 bg-white'
              : 'border-transparent text-stone-400 hover:text-stone-600'
          }`}
        >
          📁 แบบ ผด.02 (รายละเอียดแผนดำเนินงานรายไตรมาส)
        </button>
        <button
          onClick={() => setActiveTab('pod01')}
          className={`px-5 py-3 text-xs font-black border-b-2 font-prompt transition-all ${
            activeTab === 'pod01'
              ? 'border-stone-900 text-stone-900 bg-white'
              : 'border-transparent text-stone-400 hover:text-stone-600'
          }`}
        >
          📂 แบบ ผด.01 (บัญชีสรุปจำนวนและงบประมาณรวม)
        </button>
      </div>

      {activeTab === 'pod02' ? (
        <div className="space-y-4">
          {/* Timeline filters */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 rounded-2xl bg-white p-3 border border-stone-200/50 shadow-xs">
            <div className="relative md:col-span-2">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-stone-400">
                <Search size={16} />
              </span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="ค้นหาแผนดำเนินงาน / กองรับผิดชอบโครงการ..."
                className="block w-full rounded-xl border border-stone-200/85 bg-stone-50/50 py-1.5 pl-9 pr-3 text-xs focus:border-stone-400 focus:bg-white outline-none font-medium"
              />
            </div>
            <select
              value={selectedStrategy}
              onChange={(e) => setSelectedStrategy(e.target.value)}
              className="rounded-xl border border-stone-200 bg-stone-50/50 py-1.5 text-xs font-bold focus:outline-none cursor-pointer text-stone-700"
            >
              <option value="">ทุกยุทธศาสตร์การพัฒนา</option>
              {strategies.map(s => (
                <option key={s.id} value={s.id}>{s.title}</option>
              ))}
            </select>
          </div>

          {/* Interactive Quarterly Timeline Grid */}
          <div className="overflow-x-auto rounded-2xl bg-white shadow-xs border border-stone-200/60 font-medium">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-stone-50 text-stone-600 font-bold border-b border-stone-200/80">
                <tr className="border-b border-stone-200">
                  <th rowSpan={2} className="px-6 py-4 border-r border-stone-200/50">รายการโครงการพัฒนาท้องถิ่น (ตามแบบ ผด.02)</th>
                  <th rowSpan={2} className="px-4 py-4 border-r border-stone-200/50 text-right">งบประมาณแผน (บาท)</th>
                  <th rowSpan={2} className="px-4 py-4 border-r border-stone-200/50">หน่วยรับผิดชอบ</th>
                  <th colSpan={4} className="text-center bg-stone-100/60 py-2 border-r border-stone-200/50 font-black text-stone-700">ห้วงเวลาการดำเนินงาน (ปีงบประมาณ พ.ศ. {projects[0]?.fiscalYear || 2571})</th>
                  <th rowSpan={2} className="px-4 py-4 text-center">จัดการ</th>
                </tr>
                <tr className="bg-stone-50">
                  <th className="px-2 py-2 text-center border-r border-stone-200/30 text-[10px] text-amber-800 font-bold bg-amber-500/5">๑ (ต.ค.-ธ.ค.)</th>
                  <th className="px-2 py-2 text-center border-r border-stone-200/30 text-[10px] text-emerald-800 font-bold bg-emerald-500/5">๒ (ม.ค.-มี.ค.)</th>
                  <th className="px-2 py-2 text-center border-r border-stone-200/30 text-[10px] text-blue-800 font-bold bg-blue-500/5">๓ (เม.ย.-มิ.ย.)</th>
                  <th className="px-2 py-2 text-center border-r border-stone-200/30 text-[10px] text-purple-800 font-bold bg-purple-500/5">๔ (ก.ค.-ก.ย.)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 font-medium text-stone-600">
                {filteredProjects.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-6 py-12 text-center text-stone-400 font-bold">
                      📭 ไม่พบแผนโครงการสอดคล้องกับการค้นหา
                    </td>
                  </tr>
                )}
                {filteredProjects.map((project) => (
                  <tr key={project.id} className="hover:bg-stone-50/50 transition-colors">
                    <td className="px-6 py-3 border-r border-stone-200/35">
                      <div className="font-extrabold text-stone-900 pl-1 leading-snug">{project.title}</div>
                      <div className="text-[10px] text-stone-400 font-mono mt-0.5 pl-1">ID: {project.id} (แบบ {project.type})</div>
                    </td>
                    <td className="px-4 py-3 text-right font-mono font-extrabold text-stone-900 border-r border-stone-200/35">
                      {(project.budgetRequested || 0).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-stone-500 font-bold border-r border-stone-200/35 text-[10px]">{project.department || 'ไม่ระบุ'}</td>
                    
                    {/* Interactive Q1 */}
                    <td className="p-1 border-r border-stone-200/35 text-center bg-amber-500/2">
                      <button
                        type="button"
                        onClick={() => handleToggleQuarter(project, 'q1')}
                        className={`mx-auto flex h-6 w-6 items-center justify-center rounded-lg border transition-all ${
                          project.q1 
                            ? 'bg-amber-600 text-white border-amber-600 shadow-xs' 
                            : 'border-stone-200 hover:border-amber-400 hover:bg-amber-50/50 text-transparent'
                        }`}
                      >
                        <Check size={14} className="stroke-[3]" />
                      </button>
                    </td>

                    {/* Interactive Q2 */}
                    <td className="p-1 border-r border-stone-200/35 text-center bg-emerald-500/2">
                      <button
                        type="button"
                        onClick={() => handleToggleQuarter(project, 'q2')}
                        className={`mx-auto flex h-6 w-6 items-center justify-center rounded-lg border transition-all ${
                          project.q2 
                            ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs' 
                            : 'border-stone-200 hover:border-emerald-400 hover:bg-emerald-50/50 text-transparent'
                        }`}
                      >
                        <Check size={14} className="stroke-[3]" />
                      </button>
                    </td>

                    {/* Interactive Q3 */}
                    <td className="p-1 border-r border-stone-200/35 text-center bg-blue-500/2">
                      <button
                        type="button"
                        onClick={() => handleToggleQuarter(project, 'q3')}
                        className={`mx-auto flex h-6 w-6 items-center justify-center rounded-lg border transition-all ${
                          project.q3 
                            ? 'bg-blue-600 text-white border-blue-600 shadow-xs' 
                            : 'border-stone-200 hover:border-blue-400 hover:bg-blue-50/50 text-transparent'
                        }`}
                      >
                        <Check size={14} className="stroke-[3]" />
                      </button>
                    </td>

                    {/* Interactive Q4 */}
                    <td className="p-1 border-r border-stone-200/35 text-center bg-purple-500/2">
                      <button
                        type="button"
                        onClick={() => handleToggleQuarter(project, 'q4')}
                        className={`mx-auto flex h-6 w-6 items-center justify-center rounded-lg border transition-all ${
                          project.q4 
                            ? 'bg-purple-600 text-white border-purple-600 shadow-xs' 
                            : 'border-stone-200 hover:border-purple-400 hover:bg-purple-50/50 text-transparent'
                        }`}
                      >
                        <Check size={14} className="stroke-[3]" />
                      </button>
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-3 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <button 
                          onClick={() => { setEditingProject(project); setShowForm(true); }}
                          className="p-1 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded-lg transition-all"
                          title="แก้ไขรายละเอียด"
                        >
                          <Edit2 size={13} />
                        </button>
                        <button 
                          onClick={() => exportProjectToPDF(project)}
                          className="p-1 text-stone-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                          title="ดาวน์โหลด PDF"
                        >
                          <Download size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* แบบ ผด.01 สรุปยอดแผนประจำปี */
        <div className="space-y-4">
          <div className="rounded-2xl bg-stone-900 p-6 text-white flex justify-between items-center shadow-lg border border-stone-950 font-prompt">
            <div>
              <span className="text-[10px] bg-amber-500 text-stone-950 px-2 py-0.5 rounded font-black">ผด.01 บัญชีรวมสรุป</span>
              <h3 className="text-lg font-black mt-2">ภาพรวมแผนการจัดแบ่งงบประมาณสะสมจำแนกตามรายยุทธศาสตร์</h3>
              <p className="text-stone-400 text-xs mt-0.5 font-sans">จำนวนโครงการจดทะเบียนทั้งหมด: {totalSummaryProjects} โครงการ</p>
            </div>
            <div className="text-right">
              <span className="text-stone-400 text-[10px] block font-sans">มูลค่างบประมาณรวมพัฒนารอบปี</span>
              <span className="text-2xl font-mono font-black text-amber-400">{totalSummaryBudget.toLocaleString()} บาท</span>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl bg-white shadow-xs border border-stone-200/50 font-medium">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-stone-50 text-stone-600 font-bold border-b border-stone-200/80">
                <tr>
                  <th className="px-6 py-4 font-bold">ยุทธศาสตร์/แนวทางการพัฒนาหลัก</th>
                  <th className="px-4 py-4 text-center">จำนวนโครงงานลงทะเบียน</th>
                  <th className="px-4 py-4 text-center">จำนวนโครงการอนุมัติงบ</th>
                  <th className="px-4 py-4 text-right">งบประมาณที่เสนอขอรวมบ (บาท)</th>
                  <th className="px-4 py-4 text-right">งบประมาณอนุมัติสะสม (บาท)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 font-medium text-stone-600">
                {summaryByStrategy.map((row) => (
                  <tr key={row.strategyId} className="hover:bg-stone-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-extrabold text-stone-900 leading-snug">{row.title}</div>
                      <div className="text-[9px] text-stone-400 font-mono mt-0.5">ID: {row.strategyId}</div>
                    </td>
                    <td className="px-4 py-4 text-center font-bold text-stone-700 bg-stone-50/10">{row.totalCount}</td>
                    <td className="px-4 py-4 text-center font-bold text-emerald-700 bg-emerald-50/5">{row.approvedCount}</td>
                    <td className="px-4 py-4 text-right font-mono text-stone-900">{row.totalBudget.toLocaleString()}</td>
                    <td className="px-4 py-4 text-right font-mono font-extrabold text-emerald-800 bg-emerald-50/10">{row.totalBudget.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {showForm && (
        <ExecutionPlanForm 
          project={editingProject} 
          onClose={() => setShowForm(false)} 
          onSuccess={() => { setShowForm(false); fetchProjects(); }} 
        />
      )}
    </div>
  );
}

function ExecutionPlanForm({ project, onClose, onSuccess }: { project: Project | null, onClose: () => void, onSuccess: () => void }) {
  const activeOrg = localStorage.getItem('sila_active_org') || 'sila';
  const strategies = getStrategiesByOrg(activeOrg as 'sila' | 'chaiyaphum');

  const [formData, setFormData] = useState<Partial<Project>>(
    project || {
      title: '',
      type: 'ผด.02',
      status: 'approved',
      projectStatus: 'initial',
      department: '',
      strategyId: strategies[0]?.id || '',
      budgetRequested: 0,
      fiscalYear: 2571,
      description: '',
      kpi: '',
      target: '',
      q1: false,
      q2: false,
      q3: false,
      q4: false
    }
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const currentUser = BackendService.getCurrentUser();
    const data = {
      ...formData,
      id: project?.id || 'proj_' + Date.now(),
      status: formData.status || 'approved',
      type: formData.type || 'ผด.02',
      budgetRequested: Number(formData.budgetRequested || 0),
      updatedAt: new Date().toISOString(),
      createdBy: currentUser?.uid || 'system',
      createdAt: project?.createdAt || new Date().toISOString(),
    } as Project;

    try {
      await BackendService.saveProject(data);
      onSuccess();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-stone-900/60 backdrop-blur-sm p-4 animate-fade-in">
      <div className="w-full max-w-2xl rounded-3xl bg-white shadow-2xl overflow-hidden border border-stone-200">
        <div className="flex items-center justify-between border-b border-stone-100 px-8 py-5">
          <div>
            <h2 className="text-lg font-black text-stone-900 font-prompt">{project ? '📝 แก้ไขห้วงแผนดำเนินงาน (แบบ ผด.02)' : '➕ เพิ่มห้วงแผนดำเนินงานประจำปี (แบบ ผด.02)'}</h2>
            <p className="text-stone-400 text-[10px] uppercase font-bold tracking-wider mt-0.5">ระเบียนแผนงบประมาณรายจ่ายรายไตรมาส</p>
          </div>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-600 transition-colors"><XCircle size={22} /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-8 space-y-4 max-h-[70vh] overflow-y-auto">
          <div>
            <label className="block text-xs font-bold text-stone-700">ชื่อแผนงาน/โครงการจัดจ้างทางการส่งเสริมเมือง</label>
            <input
              type="text"
              required
              className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50/50 px-4 py-2 text-xs font-bold text-stone-850 outline-none focus:border-stone-400 focus:bg-white"
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-stone-700">ประเด็นหลักยุทธศาสตร์ร่วม</label>
              <select
                className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-100 px-3 py-2 text-xs font-bold focus:outline-none"
                value={formData.strategyId}
                onChange={e => setFormData({...formData, strategyId: e.target.value})}
              >
                {strategies.map(s => (
                  <option key={s.id} value={s.id}>{s.title}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700">สำนัก/ฝ่ายผู้รับผิดชอบงาน</label>
              <input
                type="text"
                required
                className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50/50 px-4 py-2 text-xs font-bold text-stone-850 outline-none focus:border-stone-400"
                value={formData.department}
                onChange={e => setFormData({...formData, department: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-stone-700">ประเภทแบบ</label>
              <select
                className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-bold focus:outline-none"
                value={formData.type}
                onChange={e => setFormData({...formData, type: e.target.value as ProjectType})}
              >
                <option value="ผด.01">แบบ ผด.01 บัญชีสรุป</option>
                <option value="ผด.02">แบบ ผด.02 รายละเอียด</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700">งบประมาณดำเนินงาน (บาท)</label>
              <input
                type="number"
                required
                className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50/50 px-4 py-2 text-xs font-mono font-bold text-stone-850 outline-none focus:border-stone-400"
                value={formData.budgetRequested}
                onChange={e => setFormData({...formData, budgetRequested: Number(e.target.value)})}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700">ปีงบประมาณแผ่นดิน (พ.ศ.)</label>
              <input
                type="number"
                required
                className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-100 px-4 py-2 text-xs font-bold text-stone-700 focus:outline-none"
                value={formData.fiscalYear}
                onChange={e => setFormData({...formData, fiscalYear: Number(e.target.value)})}
              />
            </div>
          </div>

          <div className="bg-amber-50/30 border border-amber-500/10 rounded-2xl p-4 space-y-3 pt-3">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-800 font-prompt block">🕒 ห้วงเวลาดำเนินงานประสานรายไตรมาส</span>
            <div className="grid grid-cols-2 gap-3 text-xs font-bold">
              {[
                { label: 'ไตรมาส ๑ (ต.ค. - ธ.ค.)', key: 'q1' },
                { label: 'ไตรมาส ๒ (ม.ค. - มี.ค.)', key: 'q2' },
                { label: 'ไตรมาส ๓ (เม.ย. - มิ.ย.)', key: 'q3' },
                { label: 'ไตรมาส ๔ (ก.ค. - ก.ย.)', key: 'q4' }
              ].map(q => (
                <label key={q.key} className="flex items-center gap-3 bg-white p-2.5 rounded-lg border border-stone-200 cursor-pointer hover:bg-stone-50 transition-colors select-none">
                  <input
                    type="checkbox"
                    checked={!!formData[q.key as 'q1' | 'q2' | 'q3' | 'q4']}
                    onChange={e => setFormData({...formData, [q.key]: e.target.checked})}
                    className="h-4 w-4 rounded border-stone-300 text-stone-900 focus:ring-stone-400 cursor-pointer"
                  />
                  <span className="text-[11px] text-stone-700">{q.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700">รายละเอียดแผนงาน / คำอธิบายสังเขป</label>
            <textarea
              rows={2}
              placeholder="เป้าหมายเชิงกายภาพหรือผลลัพธ์ห้วงไตรมาส..."
              className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-2 text-xs text-stone-800 outline-none focus:border-stone-400"
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
            />
          </div>
        </form>
        <div className="flex items-center justify-end gap-3 border-t border-stone-100 bg-stone-50 px-8 py-5">
          <button onClick={onClose} className="rounded-xl px-4 py-2 text-xs font-bold text-stone-500 hover:bg-stone-200/50 transition-colors">ยกเลิก</button>
          <button onClick={handleSubmit} className="rounded-xl bg-stone-900 hover:bg-stone-800 px-6 py-2 text-xs font-black text-white shadow-md transition-colors font-prompt">บันทึกแผนตามระเบียบ</button>
        </div>
      </div>
    </div>
  );
}
