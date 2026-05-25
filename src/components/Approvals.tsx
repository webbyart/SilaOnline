import React, { useState, useEffect } from 'react';
import { BackendService } from '../services/backendService';
import { Project, BudgetLog } from '../types';
import { CheckCircle, XCircle, MessageSquare, Banknote, AlertCircle } from 'lucide-react';
import { GoogleSheetsService } from '../services/googleSheetsService';

export default function Approvals() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [comment, setComment] = useState('');
  const [adjustedBudget, setAdjustedBudget] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const projectList = await BackendService.getProjects();
      setProjects(projectList.filter(p => p.status === 'submitted'));
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleApproval = async (status: 'approved' | 'rejected') => {
    if (!selectedProject) return;

    const budgetChanged = adjustedBudget !== selectedProject.budgetRequested;

    const updatedProject = {
      ...selectedProject,
      status,
      comment,
      budgetApproved: status === 'approved' ? (budgetChanged ? adjustedBudget : selectedProject.budgetRequested) : 0,
      updatedAt: new Date().toISOString()
    };

    await BackendService.saveProject(updatedProject as Project);

    if (budgetChanged && status === 'approved') {
      const currentUser = BackendService.getCurrentUser();
      const log: Partial<BudgetLog> = {
        projectId: selectedProject.id,
        previousAmount: selectedProject.budgetRequested,
        newAmount: adjustedBudget,
        changeType: 'adjust',
        reason: comment || 'ปรับลดงบประมาณตามความเหมาะสม',
        updatedBy: currentUser?.uid,
        timestamp: new Date().toISOString()
      };
      await BackendService.saveLog(log as BudgetLog);
    }

    setSelectedProject(null);
    setComment('');
    fetchProjects();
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

  if (loading) return <div className="animate-pulse space-y-4"><div className="h-64 bg-stone-200 rounded-2xl"></div></div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-stone-900">ตรวจสอบและอนุมัติโครงการ</h1>
        <p className="text-stone-500">พิจารณาโครงการที่เสนอขอรับงบประมาณ</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          {projects.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-stone-200 bg-white p-12 text-center">
              <div className="rounded-full bg-stone-50 p-4 text-stone-300">
                <CheckCircle size={48} />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-stone-900">ไม่มีโครงการรออนุมัติ</h3>
              <p className="text-stone-500">โครงการทั้งหมดได้รับการตรวจสอบเรียบร้อยแล้ว</p>
            </div>
          ) : (
            projects.map(project => (
              <div 
                key={project.id} 
                onClick={() => { setSelectedProject(project); setAdjustedBudget(project.budgetRequested); }}
                className={`cursor-pointer rounded-2xl border-2 p-6 transition-all ${
                  selectedProject?.id === project.id ? 'border-emerald-500 bg-emerald-50/30' : 'border-white bg-white hover:border-stone-200 shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-stone-900">{project.title}</h3>
                    <p className="text-sm text-stone-500">{project.department} • {project.type}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-emerald-600">{project.budgetRequested.toLocaleString()} ฿</div>
                    <div className="text-xs text-stone-400">งบที่เสนอ</div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="lg:col-span-1">
          {selectedProject ? (
            <div className="sticky top-6 rounded-3xl bg-white p-6 shadow-lg border border-stone-100 space-y-6">
              <h3 className="text-lg font-bold text-stone-900">พิจารณาโครงการ</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-400">ปรับงบประมาณ (ถ้ามี)</label>
                  <div className="relative mt-1">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-stone-400">
                      <Banknote size={18} />
                    </span>
                    <input
                      type="number"
                      className="block w-full rounded-xl border border-stone-200 bg-stone-50 py-3 pl-10 pr-3 text-sm font-bold text-emerald-600 focus:ring-emerald-500"
                      value={adjustedBudget}
                      onChange={e => setAdjustedBudget(Number(e.target.value))}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-400">ความเห็น / เหตุผล</label>
                  <textarea
                    rows={4}
                    className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 p-3 text-sm focus:ring-emerald-500"
                    placeholder="ระบุเหตุผลการอนุมัติหรือปฏิเสธ..."
                    value={comment}
                    onChange={e => setComment(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-4">
                <button 
                  onClick={() => handleApproval('rejected')}
                  className="flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-600 hover:bg-red-100 transition-all"
                >
                  <XCircle size={18} /> ปฏิเสธ
                </button>
                <button 
                  onClick={() => handleApproval('approved')}
                  className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-md hover:bg-emerald-700 transition-all"
                >
                  <CheckCircle size={18} /> อนุมัติ
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl bg-stone-100/50 p-8 text-center border-2 border-dashed border-stone-200">
              <AlertCircle size={32} className="mx-auto text-stone-300" />
              <p className="mt-4 text-sm text-stone-400">เลือกโครงการเพื่อเริ่มการพิจารณา</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
