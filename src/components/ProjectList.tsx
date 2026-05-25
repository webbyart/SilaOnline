import React, { useState, useEffect } from 'react';
import { BackendService } from '../services/backendService';
import { Project, ProjectType, ProjectLifeCycleStatus } from '../types';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Edit2, 
  Trash2, 
  Eye,
  CheckCircle,
  XCircle,
  FileText,
  AlertCircle,
  Download
} from 'lucide-react';
import { exportProjectToPDF, exportProjectListToPDF } from '../services/pdfService';

export default function ProjectList() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');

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
  }, []);

  const handleDelete = async (id: string) => {
    if (window.confirm('คุณแน่ใจหรือไม่ว่าต้องการลบโครงการนี้?')) {
      try {
        await BackendService.deleteProject(id);
        fetchProjects();
      } catch (err: any) {
        setError(err.message);
      }
    }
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

  const getStatusBadge = (status: string) => {
    const styles: any = {
      draft: 'bg-stone-100 text-stone-600 border border-stone-200',
      submitted: 'bg-amber-100 text-amber-700 border border-amber-200',
      approved: 'bg-emerald-100 text-emerald-850 border border-emerald-200',
      rejected: 'bg-red-100 text-red-700 border border-red-200',
    };
    return <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase ${styles[status] || styles.draft}`}>{status === 'approved' ? 'อนุมัติแล้ว' : status === 'submitted' ? 'รอตรวจสอบ' : status === 'rejected' ? 'ปฏิเสธ' : 'ฉบับร่าง'}</span>;
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'initial': return 'ฉบับแรก';
      case 'additional': return 'เพิ่มเติม';
      case 'changed': return 'เปลี่ยนแปลง';
      case 'corrected': return 'แก้ไข';
      default: return 'ฉบับแรก';
    }
  };

  const filteredProjects = projects.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = !selectedType || p.type === selectedType;
    const matchesStatus = !selectedStatus || p.status === selectedStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-stone-900 font-prompt border-l-4 border-amber-500 pl-3">บัญชีโครงการพัฒนา (แบบ ผ.01 & ผ.02)</h1>
          <p className="text-stone-500 text-xs mt-1">ทะเบียนแปลงแผนยุทธศาสตร์สู่โครงการพัฒนาท้องถิ่นและประมาณงบประมาณสะสม</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => exportProjectListToPDF(filteredProjects)}
            className="flex items-center gap-2 rounded-xl bg-stone-100 border border-stone-200 px-4 py-2 text-xs font-bold text-stone-600 shadow-sm transition-all hover:bg-stone-200"
          >
            <Download size={14} />
            ส่งออก PDF หน้าปัจจุบัน
          </button>
          <button 
            onClick={() => { setEditingProject(null); setShowForm(true); }}
            className="flex items-center gap-2 rounded-xl bg-stone-900 border border-stone-950 px-4 py-2 text-xs font-black text-white shadow-md transition-all hover:bg-stone-850"
          >
            <Plus size={14} />
            เพิ่มโครงการใหม่
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 rounded-2xl bg-white p-3 border border-stone-200/50 shadow-xs">
        <div className="relative md:col-span-2">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-stone-400">
            <Search size={16} />
          </span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="ค้นหาโครงการ / รหัส / กองเจ้าของงาน..."
            className="block w-full rounded-xl border border-stone-200/85 bg-stone-50/50 py-1.5 pl-9 pr-3 text-xs focus:border-stone-400 focus:bg-white outline-none font-medium"
          />
        </div>
        <select 
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
          className="rounded-xl border border-stone-200 bg-stone-50/50 py-1.5 text-xs font-bold focus:outline-none cursor-pointer text-stone-700"
        >
          <option value="">ทุกประเภทแบบ</option>
          <option value="ผ.01">แบบ ผ.01 (บัญชีสรุป)</option>
          <option value="ผ.02">แบบ ผ.02 (รายละเอียด)</option>
        </select>
        <select 
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="rounded-xl border border-stone-200 bg-stone-50/50 py-1.5 text-xs font-bold focus:outline-none cursor-pointer text-stone-700"
        >
          <option value="">สถานะพิจารณา</option>
          <option value="draft">ฉบับร่าง</option>
          <option value="submitted">รอตรวจสอบ</option>
          <option value="approved">อนุมัติแล้ว</option>
          <option value="rejected">ปฏิเสธ</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-2xl bg-white shadow-xs border border-stone-200/60 font-medium">
        <table className="w-full text-left text-xs border-collapse">
          <thead className="bg-stone-50 text-stone-600 font-bold border-b border-stone-200/80 uppercase">
            <tr>
              <th className="px-6 py-3.5">ชื่อแผนงาน/โครงการพัฒนา</th>
              <th className="px-6 py-3.5">ประเภทแบบ</th>
              <th className="px-6 py-3.5">ลักษณะแผ่น</th>
              <th className="px-6 py-3.5">กองรับผิดชอบ</th>
              <th className="px-6 py-3.5 text-right">งบประมาณรวม 5 ปี (บาท)</th>
              <th className="px-6 py-3.5">สถานะ</th>
              <th className="px-6 py-3.5">จัดการ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100 font-medium text-stone-600">
            {filteredProjects.length === 0 && (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-stone-400 font-bold">
                  📭 ไม่พบข้อมูลโครงการสอดคล้องกับที่ระบุ
                </td>
              </tr>
            )}
            {filteredProjects.map((project) => (
              <tr key={project.id} className="hover:bg-stone-50/50 transition-colors">
                <td className="px-6 py-3">
                  <div className="font-extrabold text-stone-900 pl-1 leading-snug">{project.title}</div>
                  <div className="text-[10px] text-stone-400 font-mono mt-0.5 pl-1">ID: {project.id}</div>
                </td>
                <td className="px-6 py-3">
                  <span className="inline-flex items-center gap-1 rounded bg-stone-100 text-stone-700 text-[10px] font-black px-2 py-0.5 border border-stone-200">
                    <FileText size={10} />
                    {project.type}
                  </span>
                </td>
                <td className="px-6 py-3 text-stone-500 font-bold text-[10px]">
                  {getStatusLabel(project.projectStatus)}
                </td>
                <td className="px-6 py-3 text-stone-500 font-bold text-[10px]">{project.department}</td>
                <td className="px-6 py-3 text-right font-mono font-extrabold text-stone-900 bg-stone-50/20">
                  {project.budgetRequested.toLocaleString()}
                </td>
                <td className="px-6 py-3">{getStatusBadge(project.status)}</td>
                <td className="px-6 py-3">
                  <div className="flex items-center gap-1">
                    <button 
                      onClick={() => exportProjectToPDF(project)}
                      className="p-1.5 text-stone-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                      title="ส่งออก PDF"
                    >
                      <Download size={16} />
                    </button>
                    <button 
                      onClick={() => { setEditingProject(project); setShowForm(true); }}
                      className="p-1.5 text-stone-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button 
                      onClick={() => handleDelete(project.id)}
                      className="p-1.5 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showForm && (
        <ProjectForm 
          project={editingProject} 
          onClose={() => setShowForm(false)} 
          onSuccess={() => { setShowForm(false); fetchProjects(); }} 
        />
      )}
    </div>
  );
}

import { getStrategiesByOrg } from '../services/planTemplatesData';

function ProjectForm({ project, onClose, onSuccess }: { project: Project | null, onClose: () => void, onSuccess: () => void }) {
  const activeOrg = localStorage.getItem('sila_active_org') || 'sila';
  const strategies = getStrategiesByOrg(activeOrg as 'sila' | 'chaiyaphum');
  
  const [formData, setFormData] = useState<Partial<Project>>(
    project || {
      title: '',
      type: 'ผ.02',
      status: 'draft',
      projectStatus: 'initial',
      department: '',
      strategyId: strategies[0]?.id || '',
      budgetRequested: 0,
      fiscalYear: 2571,
      description: '',
      kpi: '',
      target: '',
      b71: 0,
      b72: 0,
      b73: 0,
      b74: 0,
      b75: 0,
      objective: '',
      expectedResults: '',
      isContinuous: false,
      sourceOfBudget: 'งบ อปท.'
    }
  );

  const handleBudgetChange = (yearKey: string, val: number) => {
    const updated = { ...formData, [yearKey]: val };
    const total = (updated.b71 || 0) + (updated.b72 || 0) + (updated.b73 || 0) + (updated.b74 || 0) + (updated.b75 || 0);
    updated.budgetRequested = total;
    setFormData(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const currentUser = BackendService.getCurrentUser();
    
    // Auto populate non-entered budget years
    const data = {
      ...formData,
      id: project?.id || 'proj_' + Date.now(),
      status: formData.status || 'draft',
      type: formData.type || 'ผ.02',
      b71: Number(formData.b71 || 0),
      b72: Number(formData.b72 || 0),
      b73: Number(formData.b73 || 0),
      b74: Number(formData.b74 || 0),
      b75: Number(formData.b75 || 0),
      budgetRequested: Number(formData.budgetRequested || 0),
      updatedAt: new Date().toISOString(),
      createdBy: currentUser?.uid || 'system',
      createdAt: project?.createdAt || new Date().toISOString(),
    } as Project;

    try {
      await BackendService.saveProject(data);
      onSuccess();
    } catch (err) {
      console.error('Failed to save project:', err);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-stone-900/60 backdrop-blur-sm p-4 animate-fade-in">
      <div className="w-full max-w-2xl rounded-3xl bg-white shadow-2xl overflow-hidden border border-stone-200">
        <div className="flex items-center justify-between border-b border-stone-100 px-8 py-5">
          <div>
            <h2 className="text-lg font-black text-stone-900 font-prompt">{project ? '📝 แก้ไขรายละเอียดโครงงาน (แบบ ผ.02)' : '➕ เสนอโครงการใหม่ (แบบ ผ.02)'}</h2>
            <p className="text-stone-400 text-[10px] uppercase font-bold tracking-wider mt-0.5">ระเบียนแผนพัฒนาท้องถิ่นดิจิทัล</p>
          </div>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-600 transition-colors"><XCircle size={22} /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-8 space-y-5 max-h-[75vh] overflow-y-auto">
          
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-stone-700">ชื่อชื่อแผนงาน / โครงการพัฒนา</label>
              <input
                type="text"
                required
                placeholder="ระบุชื่อโครงการอย่างเป็นกลาง เช่น โครงการก่อสร้างถนน คสล. บ้าน..."
                className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50/50 px-4 py-2 text-xs font-bold text-stone-850 outline-none focus:border-stone-400 focus:bg-white"
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-700">ประเด็นยุทธศาสตร์หลักหลัก</label>
                <select
                  className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-100 px-3 py-2 text-xs font-bold text-stone-700 focus:outline-none"
                  value={formData.strategyId}
                  onChange={e => setFormData({...formData, strategyId: e.target.value})}
                >
                  {strategies.map(s => (
                    <option key={s.id} value={s.id}>{s.title}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700">กอง/สำนักเจ้าของงาน</label>
                <input
                  type="text"
                  required
                  placeholder="เช่น กองช่าง, กองสาธารณสุขฯ"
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
                  <option value="ผ.01">แบบ ผ.01 (บัญชีสรุป)</option>
                  <option value="ผ.02">แบบ ผ.02 (รายละเอียด)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700">ลักษณะโครงงาน</label>
                <select
                  className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-bold focus:outline-none"
                  value={formData.projectStatus}
                  onChange={e => setFormData({...formData, projectStatus: e.target.value as ProjectLifeCycleStatus})}
                >
                  <option value="initial">ฉบับแรก</option>
                  <option value="additional">เพิ่มเติม</option>
                  <option value="changed">เปลี่ยนแปลง</option>
                  <option value="corrected">แก้ไข</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700">แหล่งงบประมาณ</label>
                <select
                  className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-bold focus:outline-none"
                  value={formData.sourceOfBudget}
                  onChange={e => setFormData({...formData, sourceOfBudget: e.target.value})}
                >
                  <option value="งบ อปท.">งบ อปท.</option>
                  <option value="เงินอุดหนุนทั่วไป">เงินอุดหนุนทั่วไป</option>
                  <option value="เงินสมทบภายนอก">เงินสมทบภายนอก</option>
                </select>
              </div>
            </div>
          </div>

          <div className="bg-amber-50/30 border border-amber-500/10 rounded-2xl p-4 space-y-4">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-800 font-prompt block">💰 ประมาณการจัดสรรงบประมาณรายปี (พ.ศ. 2571 - 2575)</span>
            
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {[
                { year: '2571', key: 'b71' },
                { year: '2572', key: 'b72' },
                { year: '2573', key: 'b73' },
                { year: '2574', key: 'b74' },
                { year: '2575', key: 'b75' }
              ].map(y => (
                <div key={y.key}>
                  <label className="block text-[10px] font-bold text-stone-500 text-center">ปี {y.year} (บาท)</label>
                  <input
                    type="number"
                    className="mt-1 block w-full rounded-lg border border-stone-200 bg-white px-2 py-1.5 text-center text-xs font-bold text-stone-900 outline-none focus:border-amber-400"
                    value={formData[y.key as 'b71' | 'b72' | 'b73' | 'b74' | 'b75'] || 0}
                    onChange={e => handleBudgetChange(y.key, Number(e.target.value))}
                  />
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-stone-200/50 pt-2 font-black text-xs text-stone-700">
              <span>งบกรรวมสะสม 5 ปี:</span>
              <span className="text-amber-800 font-mono text-sm">{(formData.budgetRequested || 0).toLocaleString()} บาท</span>
            </div>
          </div>

          <div className="space-y-4 pt-1">
            <div>
              <label className="block text-xs font-bold text-stone-700">วัตถุประสงค์โครงการ</label>
              <textarea
                rows={2}
                placeholder="ระบุเป้าหมายหลักของการดำเนินการ..."
                className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-2 text-xs text-stone-800 outline-none focus:border-stone-400"
                value={formData.objective}
                onChange={e => setFormData({...formData, objective: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 font-prompt">ผลผลิตของโครงการ (เป้าหมายเชิงกายภาพ)</label>
              <textarea
                rows={2}
                placeholder="เช่น การสร้างเสาไฟ 60 จุด หรือ คสล. กว้าง 5 เมตร ยาว 1,000 เมตร..."
                className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-2 text-xs text-stone-800 outline-none focus:border-stone-400"
                value={formData.target}
                onChange={e => setFormData({...formData, target: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700">ผลที่คาดว่าจะได้รับหลังเสร็จสิ้นสิ้น</label>
              <textarea
                rows={2}
                placeholder="ผลประโยชน์เชิงคุณภาพต่อประชาชนในระยะยาว..."
                className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-2 text-xs text-stone-800 outline-none focus:border-stone-400"
                value={formData.expectedResults}
                onChange={e => setFormData({...formData, expectedResults: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-700">สูตรการคิดตัวชี้วัด (KPI)</label>
                <input
                  type="text"
                  placeholder="ระบุตัวคูณชี้วัดความเจริญ..."
                  className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-2 text-xs text-stone-800 outline-none focus:border-stone-400"
                  value={formData.kpi}
                  onChange={e => setFormData({...formData, kpi: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700">คำอธิบายสังเขป / หมายเหตุ</label>
                <input
                  type="text"
                  placeholder="ข้อคิดเห็นเพิ่มเติม..."
                  className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-2 text-xs text-stone-800 outline-none focus:border-stone-400"
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                />
              </div>
            </div>
          </div>
        </form>
        <div className="flex items-center justify-end gap-3 border-t border-stone-100 bg-stone-50 px-8 py-5">
          <button onClick={onClose} className="rounded-xl px-4 py-2 text-xs font-bold text-stone-500 hover:bg-stone-200/50 transition-colors">ยกเลิก</button>
          <button onClick={handleSubmit} className="rounded-xl bg-stone-900 hover:bg-stone-800 px-6 py-2 text-xs font-black text-white shadow-md transition-colors">บันทึกโครงการ</button>
        </div>
      </div>
    </div>
  );
}
