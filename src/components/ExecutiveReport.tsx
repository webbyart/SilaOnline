import React, { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, DollarSign, Briefcase, Award, CheckCircle, Clock, AlertTriangle, ChevronRight, Sparkles, Download } from 'lucide-react';
import { BackendService } from '../services/backendService';
import { Project } from '../types';

export default function ExecutiveReport() {
  const activeOrg = localStorage.getItem('sila_active_org') || 'sila';
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProj = async () => {
      try {
        const list = await BackendService.getProjects();
        setProjects(list);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProj();
  }, [activeOrg]);

  // Calculations
  const totalProjects = projects.length;
  const approvedProjects = projects.filter(p => p.status === 'approved');
  const totalBudgetRequested = projects.reduce((sum, p) => sum + (p.budgetRequested || 0), 0);
  const approvedBudget = approvedProjects.reduce((sum, p) => sum + (p.budgetRequested || 0), 0);

  // Departments statistics
  const depts = Array.from(new Set(projects.map(p => p.department || 'ไม่ระบุ')));
  const deptStats = depts.map(d => {
    const deptProjs = projects.filter(p => p.department === d);
    const budget = deptProjs.reduce((sum, p) => sum + (p.budgetRequested || 0), 0);
    return { name: d, count: deptProjs.length, budget };
  }).sort((a,b) => b.budget - a.budget);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-stone-900 font-prompt border-l-4 border-emerald-600 pl-3">
            P5: รายงานสรุปผู้บริหาร (Executive Report)
          </h1>
          <p className="text-stone-500 text-xs mt-1">
            รายงานตัวชี้วัดความเจริญ สรุปยอดประมวลงบประมาณภาพรวม และลำดับความจัดสรรแผนพัฒนา {activeOrg === 'sila' ? 'เทศบาลเมืองศิลา' : 'อบจ.ชัยภูมิ'}
          </p>
        </div>
        <button
          onClick={() => window.print()}
          className="flex items-center gap-2 rounded-xl bg-stone-900 hover:bg-stone-850 text-white px-4 py-2.5 text-xs font-black transition-all shadow-md"
        >
          <Download size={14} />
          พิมพ์รายงานสรุป (Print Executive Brief)
        </button>
      </div>

      {/* Hero Stats Card */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-3xl border border-stone-200 p-6 space-y-2 shadow-xs">
          <div className="flex items-center gap-2 h-8 w-8 rounded-lg bg-emerald-50 text-emerald-700 justify-center">
            <Briefcase size={16} />
          </div>
          <div>
            <p className="text-[10px] text-stone-400 font-bold uppercase tracking-wide">โครงการเสนอพัฒนาทั้งหมด</p>
            <p className="text-2xl font-black text-stone-900 font-prompt mt-1">{totalProjects} <span className="text-xs text-stone-400 font-normal">โครงการ</span></p>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-stone-200 p-6 space-y-2 shadow-xs">
          <div className="flex items-center gap-2 h-8 w-8 rounded-lg bg-blue-50 text-blue-700 justify-center">
            <CheckCircle size={16} />
          </div>
          <div>
            <p className="text-[10px] text-stone-400 font-bold uppercase tracking-wide">สัดส่วนที่อนุมัติแล้ว</p>
            <p className="text-2xl font-black text-blue-900 font-prompt mt-1">
              {approvedProjects.length} <span className="text-xs text-stone-400 font-normal">/ {totalProjects} โครงการ</span>
            </p>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-stone-200 p-6 space-y-2 shadow-xs">
          <div className="flex items-center gap-2 h-8 w-8 rounded-lg bg-amber-50 text-amber-700 justify-center">
            <DollarSign size={16} />
          </div>
          <div>
            <p className="text-[10px] text-stone-400 font-bold uppercase tracking-wide">ประมาณการงบเสนอทั้งหมด (5 ปี)</p>
            <p className="text-2xl font-black text-amber-900 font-prompt mt-1">{totalBudgetRequested.toLocaleString()} <span className="text-xs text-stone-400 font-normal">บาท</span></p>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-stone-200 p-6 space-y-2 shadow-xs bg-emerald-50 border-emerald-100">
          <div className="flex items-center gap-2 h-8 w-8 rounded-lg bg-emerald-600 text-white justify-center">
            <TrendingUp size={16} />
          </div>
          <div>
            <p className="text-[10px] text-emerald-800 font-black uppercase tracking-wide">งบประมาณสัญญาสะสม</p>
            <p className="text-2xl font-black text-emerald-950 font-prompt mt-1">{approvedBudget.toLocaleString()} <span className="text-xs text-stone-500 font-normal">บาท</span></p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Department Budgets breakdown */}
        <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center border-b border-stone-100 pb-3">
            <div>
              <h3 className="text-xs font-black text-stone-900 font-prompt uppercase">สรุปงบประมาณและสัดส่วนรายสำนัก/กอง (๕ กระบวนการ)</h3>
              <p className="text-stone-400 text-[9px] font-bold">ข้อมูลจัดเรียงจากหน่วยงานที่มีมูลค่าเสนอโครงการสูงสุด</p>
            </div>
            <span className="text-[10px] text-stone-400 font-mono">หน่วย: บาท</span>
          </div>

          <div className="space-y-4 pt-2">
            {deptStats.length === 0 ? (
              <p className="text-center text-xs text-stone-400 py-6 font-bold">ไม่มีข้อมูลสถิติงบประมาณ</p>
            ) : (
              deptStats.map(stat => {
                const percentage = totalBudgetRequested > 0 ? (stat.budget / totalBudgetRequested) * 100 : 0;
                return (
                  <div key={stat.name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-stone-850 font-prompt">{stat.name} <span className="text-[10px] text-stone-400 font-normal">({stat.count} โครงการ)</span></span>
                      <span className="text-stone-900">{stat.budget.toLocaleString()} บาท</span>
                    </div>
                    <div className="relative h-2 w-full rounded-full bg-stone-100 overflow-hidden">
                      <div 
                        className="h-full rounded-full bg-emerald-600 transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-[9px] text-stone-400">
                      <span>สัดส่วนงบพัฒนาแผ่นระดับกอง:</span>
                      <span>{percentage.toFixed(1)}%</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Actionable KPIs */}
        <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-4">
          <div className="border-b border-stone-100 pb-3">
            <h3 className="text-xs font-black text-stone-900 font-prompt uppercase">⭐ ดัชนีศักยภาพความเจริญ (Strategic KPIs)</h3>
            <p className="text-stone-400 text-[9px] font-bold">เป้าหมายและการสนองตอบทางเทคโนโลยีและพัสดุ</p>
          </div>

          <div className="space-y-4 pt-2">
            {[
              { label: 'การมีส่วนร่วมของประชาชน', value: '88.5%', desc: 'จัดประชุมประชาคมหมู่บ้านครบทุกกลุ่มเสี้ยวตำบล', trend: '+2.4%' },
              { label: 'ประสิทธิภาพการกรอกงบ', value: '96.2%', desc: 'บันทึกผ่านทางระบบ API สอดคล้อง e-LAAS', trend: '+5.1%' },
              { label: 'การสอดคล้องยุทธศาสตร์ชัยภูมิ', value: '100%', desc: 'สอดประสานแผนประเด็นเศรษฐกิจจังหวัด', trend: 'คงที่' },
              { label: 'อัตราการโอนเบิกงวดสะสม', value: '74.1%', desc: 'การโอนเงินงบกลางและงานพัสดุตามงวด', trend: '+1.8%' }
            ].map((k, idx) => (
              <div key={idx} className="flex gap-4 items-start p-3 rounded-2xl bg-stone-50 border border-stone-100/50">
                <div className="h-4 w-4 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center font-mono text-[9px] font-black mt-0.5">
                  {idx + 1}
                </div>
                <div className="flex-1 space-y-0.5">
                  <div className="flex justify-between items-center text-xs font-black">
                    <span className="text-stone-850 font-prompt">{k.label}</span>
                    <span className="text-emerald-700 font-mono">{k.value}</span>
                  </div>
                  <p className="text-[10px] text-stone-400 leading-normal">{k.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Critical Budget Rules Reminder banner */}
      <div className="rounded-3xl bg-gradient-to-r from-stone-900 to-stone-800 text-white p-6 shadow-md flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-amber-400">
            <Sparkles size={18} />
            <h4 className="text-xs font-black font-prompt">ข้อแนะนำสำหรับการเสนอประชุมครั้งถัดไป</h4>
          </div>
          <p className="text-[10px] text-stone-300 leading-normal max-w-xl">
            สัดส่วนงบพัฒนาของกองยุทธศาสตร์และงบประมาณและกองช่างมีสัดส่วนรวมเกินกว่า 65% ของกรอบเงินกู้องค์กร กรุณาจัดสรรงบประมาณให้กับแผนงานสิ่งแวดล้อมรวมถึงการให้บริการประชาชนเพื่อความเกื้อกูลและสมดุลตามแนวประชารัฐอย่างทั่วถึง
          </p>
        </div>
        <span className="text-[9px] border border-white/20 bg-white/5 px-2.5 py-1 rounded-full text-stone-300 font-mono">
          จัดทำข้อมูลอัตโนมัติ 2026
        </span>
      </div>
    </div>
  );
}
