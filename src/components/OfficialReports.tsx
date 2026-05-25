import React, { useState, useEffect } from 'react';
import { BackendService } from '../services/backendService';
import { Project } from '../types';
import { FileText, Download, Printer, Award, Calendar, Search, Sparkles, Filter, ChevronUp, ChevronDown } from 'lucide-react';
import { getStrategiesByOrg } from '../services/planTemplatesData';

/* Official government reports layout structure */

// Report 1: แบบ ผ.01 (บัญชีสรุปยุทธศาสตร์และโครงการพัฒนา ๕ ปี)
export function Pha01Report() {
  const activeOrg = localStorage.getItem('sila_active_org') || 'sila';
  const strategies = getStrategiesByOrg(activeOrg as 'sila' | 'chaiyaphum');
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

  // Group projects by strategy to form beautiful ผ.01 sum statistics
  const summaryRows = strategies.map(strat => {
    const stratProjects = projects.filter(p => p.strategyId === strat.id);
    const count = stratProjects.length;
    const b71 = stratProjects.reduce((sum, p) => sum + (p.b71 || 0), 0);
    const b72 = stratProjects.reduce((sum, p) => sum + (p.b72 || 0), 0);
    const b73 = stratProjects.reduce((sum, p) => sum + (p.b73 || 0), 0);
    const b74 = stratProjects.reduce((sum, p) => sum + (p.b74 || 0), 0);
    const b75 = stratProjects.reduce((sum, p) => sum + (p.b75 || 0), 0);
    const total = b71 + b72 + b73 + b74 + b75;
    return {
      stratName: strat.title,
      count,
      b71, b72, b73, b74, b75,
      total
    };
  });

  const grandTotal = summaryRows.reduce((acc, r) => ({
    count: acc.count + r.count,
    b71: acc.b71 + r.b71,
    b72: acc.b72 + r.b72,
    b73: acc.b73 + r.b73,
    b74: acc.b74 + r.b74,
    b75: acc.b75 + r.b75,
    total: acc.total + r.total
  }), { count: 0, b71: 0, b72: 0, b73: 0, b74: 0, b75: 0, total: 0 });

  return (
    <div className="space-y-6">
      {/* Official DLA header banner */}
      <div className="border border-stone-300 rounded-3xl bg-white p-8 space-y-4 shadow-xs">
        <div className="flex flex-col items-center justify-center text-center space-y-2 border-b border-stone-200 pb-5">
          <div className="h-16 w-16 bg-stone-100 rounded-full flex items-center justify-center border border-stone-200 shadow-inner">
            <span className="text-xl font-bold font-prompt text-stone-700">ผ.๐๑</span>
          </div>
          <h2 className="text-sm font-black text-stone-900 font-prompt">แบบ ผ.๐๑ : บัญชีสรุปโครงการพัฒนาท้องถิ่น (๕ ปี)</h2>
          <p className="text-stone-500 text-xs font-semibold">
            แผนพัฒนา {activeOrg === 'sila' ? 'เทศบาลเมืองศิลา ประจำปี ค.ศ. 2026-2030 (พ.ศ. ๒๕๗๑ - ๒๕๗๕)' : 'องค์การบริหารส่วนจังหวัดชัยภูมิ พ.ศ. ๒๕๗๑ - ๒๕๗๕'}
          </p>
        </div>

        <div className="flex justify-between items-center text-xs text-stone-400 font-bold">
          <span>ความมั่นคงของแบบ: ระดับจังหวัด อนุมัติแล้ว</span>
          <button 
            onClick={() => window.print()} 
            className="flex items-center gap-1.5 bg-stone-900 text-white rounded-lg px-3 py-1.5 text-[10px] font-black"
          >
            <Printer size={12} />
            พิมพ์เอกสาร ผ.01
          </button>
        </div>

        {/* Table content */}
        <div className="overflow-x-auto border border-stone-200 rounded-2xl">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-stone-50 border-b border-stone-200">
              <tr className="text-stone-700 font-black text-center text-[10px]">
                <th rowSpan={2} className="px-3 py-3 w-10 border-r border-stone-200">ที่</th>
                <th rowSpan={2} className="px-4 py-3 border-r border-stone-200 text-left">ประเด็นยุทธศาสตร์หลัก</th>
                <th rowSpan={2} className="px-3 py-3 w-16 border-r border-stone-200">จำนวน โครงการ</th>
                <th colSpan={5} className="py-2 border-b border-stone-200">ประมาณการงบประมาณประจำปี (บาท)</th>
                <th rowSpan={2} className="px-4 py-2 w-28 bg-stone-100 text-stone-900 font-prompt border-l border-stone-200">รวม ๕ ปี (บาท)</th>
              </tr>
              <tr className="bg-stone-50/50 text-[9px] text-stone-500 text-right">
                <th className="px-2 py-2 border-r border-stone-200 w-24">๒๕๗๑</th>
                <th className="px-2 py-2 border-r border-stone-200 w-24">๒๕๗๒</th>
                <th className="px-2 py-2 border-r border-stone-200 w-24">๒๕๗๓</th>
                <th className="px-2 py-2 border-r border-stone-200 w-24">๒๕๗๔</th>
                <th className="px-2 py-2 border-r border-stone-200 w-24">๒๕๗๕</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 font-medium text-[11px] text-stone-600">
              {summaryRows.map((row, idx) => (
                <tr key={idx} className="hover:bg-stone-50/40">
                  <td className="px-3 py-3 text-center border-r border-stone-150 font-bold text-stone-400">{idx + 1}</td>
                  <td className="px-4 py-3 border-r border-stone-150 font-prompt font-extrabold text-stone-850 leading-tight">{row.stratName}</td>
                  <td className="px-3 py-3 border-r border-stone-150 text-center font-bold text-stone-900">{row.count}</td>
                  <td className="px-2 py-3 border-r border-stone-150 text-right font-mono">{row.b71.toLocaleString()}</td>
                  <td className="px-2 py-3 border-r border-stone-150 text-right font-mono">{row.b72.toLocaleString()}</td>
                  <td className="px-2 py-3 border-r border-stone-150 text-right font-mono">{row.b73.toLocaleString()}</td>
                  <td className="px-2 py-3 border-r border-stone-150 text-right font-mono">{row.b74.toLocaleString()}</td>
                  <td className="px-2 py-3 border-r border-stone-150 text-right font-mono">{row.b75.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right font-mono font-black text-[#1b1b1b] bg-stone-50">{row.total.toLocaleString()}</td>
                </tr>
              ))}
              {/* Grand Total Row */}
              <tr className="bg-stone-100/80 font-black border-t-2 border-stone-300 text-stone-900">
                <td colSpan={2} className="px-4 py-4.5 text-right border-r border-stone-200 uppercase font-prompt text-[11px]">สรุปรวมทั้งหมดหน่วย (ล้านบาท)</td>
                <td className="px-3 py-4.5 border-r border-stone-200 text-center font-black text-xs text-emerald-800">{grandTotal.count}</td>
                <td className="px-2 py-4.5 border-r border-stone-200 text-right font-mono text-[11px]">{grandTotal.b71.toLocaleString()}</td>
                <td className="px-2 py-4.5 border-r border-stone-200 text-right font-mono text-[11px]">{grandTotal.b72.toLocaleString()}</td>
                <td className="px-2 py-4.5 border-r border-stone-200 text-right font-mono text-[11px]">{grandTotal.b73.toLocaleString()}</td>
                <td className="px-2 py-4.5 border-r border-stone-200 text-right font-mono text-[11px]">{grandTotal.b74.toLocaleString()}</td>
                <td className="px-2 py-4.5 border-r border-stone-200 text-right font-mono text-[11px]">{grandTotal.b75.toLocaleString()}</td>
                <td className="px-4 py-4.5 text-right font-mono text-xs text-stone-950 bg-stone-200/90">{grandTotal.total.toLocaleString()}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Report 2: แบบ ผ.02 (รายละเอียดโครงการพัฒนาท้องถิ่นแบบละเอียด)
export function Pha02Report() {
  const activeOrg = localStorage.getItem('sila_active_org') || 'sila';
  const [projects, setProjects] = useState<Project[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchProj = async () => {
      try {
        const list = await BackendService.getProjects();
        setProjects(list);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProj();
  }, [activeOrg]);

  const filtered = projects.filter(p => p.title.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="border border-stone-300 rounded-3xl bg-white p-8 space-y-4 shadow-xs">
        <div className="flex flex-col items-center justify-center text-center space-y-2 border-b border-stone-200 pb-5">
          <div className="h-16 w-16 bg-stone-100 rounded-full flex items-center justify-center border border-stone-200 shadow-inner">
            <span className="text-xl font-bold font-prompt text-stone-700">ผ.๐๒</span>
          </div>
          <h2 className="text-sm font-black text-stone-900 font-prompt">แบบ ผ.๐๒ : รายละเอียดโครงการพัฒนาแผนรายย่อย ๕ ปี</h2>
          <p className="text-stone-500 text-xs font-semibold">
            บัญชีระเบียบข้อบัญญัติและประการจัดสรรงบสะสมรายกอง {activeOrg === 'sila' ? 'เทศบาลเมืองศิลา' : 'อบจ.ชัยภูมิ'}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-between items-center text-xs">
          <div className="flex bg-stone-50 border border-stone-200 rounded-xl px-2.5 py-1 text-xs w-full sm:max-w-xs font-bold gap-1">
            <Search size={14} className="text-stone-400 self-center" />
            <input 
              type="text" 
              placeholder="กรองชื่อแบบหรือกอง..." 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="outline-none bg-transparent w-full text-[10px]"
            />
          </div>
          <button 
            onClick={() => window.print()} 
            className="flex items-center gap-1.5 bg-stone-900 text-white rounded-lg px-3 py-1.5 text-[10px] font-black w-full justify-center sm:w-auto"
          >
            <Printer size={12} />
            พิมพ์เอกสาร ผ.02
          </button>
        </div>

        <div className="overflow-x-auto border border-stone-200 rounded-2xl">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-stone-50 border-b border-stone-200 text-[10px] text-stone-700 font-bold uppercase">
              <tr>
                <th className="px-4 py-3.5 w-12 text-center">ที่</th>
                <th className="px-4 py-3.5 w-44">โครงการ / วัตถุประสงค์</th>
                <th className="px-4 py-3.5 w-36">ผลผลิตหลัก / KPI สรุป</th>
                <th className="px-4 py-3.5 w-24 text-right">งบประมาณอนุมัติสะสม</th>
                <th className="px-4 py-3.5">กองรับผิดชอบ</th>
                <th className="px-4 py-3.5 w-20">สถานะระเบียน</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 font-medium text-[11px] text-stone-500">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-stone-400 font-bold font-prompt">ไม่พอข้อมูลงวดโครงการ ผ.02</td>
                </tr>
              ) : (
                filtered.map((proj, idx) => (
                  <tr key={proj.id} className="hover:bg-stone-50/40">
                    <td className="px-4 py-3 text-center text-stone-400 font-bold">{idx + 1}</td>
                    <td className="px-4 py-3 space-y-1">
                      <div className="text-stone-900 font-extrabold font-prompt leading-tight">{proj.title}</div>
                      <div className="text-[10px] text-stone-400 leading-normal">{proj.objective || 'ไม่มีข้อมูลวัตถุประสงค์'}</div>
                    </td>
                    <td className="px-4 py-3 space-y-1 text-[10px]">
                      <div className="text-stone-700 font-bold leading-normal">เป้า: {proj.target || 'ไม่ระบุ'}</div>
                      <div className="text-stone-400">KPI: {proj.kpi || 'ไม่ระบุ'}</div>
                    </td>
                    <td className="px-4 py-3 text-right font-mono font-black text-amber-900 bg-stone-50/20">{proj.budgetRequested.toLocaleString()}</td>
                    <td className="px-4 py-3 text-[10px] font-bold text-stone-600">{proj.department}</td>
                    <td className="px-4 py-3">
                      <span className="bg-emerald-50 text-emerald-800 text-[9px] font-black px-2 py-0.5 rounded border border-emerald-150">ผ่านอนุมัติ</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Report 3: แบบ ผด.01 (บัญชีสรุปเสนอดำเนินงานโครงการประจำปี)
export function Phad01Report() {
  const activeOrg = localStorage.getItem('sila_active_org') || 'sila';
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const fetchProj = async () => {
      try {
        const list = await BackendService.getProjects();
        setProjects(list);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProj();
  }, [activeOrg]);

  return (
    <div className="space-y-6">
      <div className="border border-stone-300 rounded-3xl bg-white p-8 space-y-4 shadow-xs">
        <div className="flex flex-col items-center justify-center text-center space-y-2 border-b border-stone-200 pb-5">
          <div className="h-16 w-16 bg-stone-100 rounded-full flex items-center justify-center border border-stone-200 shadow-inner">
            <span className="text-xl font-bold font-prompt text-stone-700">ผด.๐๑</span>
          </div>
          <h2 className="text-sm font-black text-stone-900 font-prompt">แบบ ผด.๐๑ : บัญชีแผนการดำเนินงานประจำปี (สรุป)</h2>
          <p className="text-stone-500 text-xs font-semibold">
            ความสอดคล้องความสำเร็จและความคืบหน้าการทำงานเบิกจริงประจำปี {activeOrg === 'sila' ? 'เทศบาลเมืองศิลา' : 'อบจ.ชัยภูมิ'}
          </p>
        </div>

        <div className="flex justify-between items-center text-xs">
          <span className="text-stone-400 font-bold">ปีงบประมาณ พ.ศ. ๒๕๗๑</span>
          <button 
            onClick={() => window.print()} 
            className="flex items-center gap-1.5 bg-stone-900 text-white rounded-lg px-3 py-1.5 text-[10px] font-black"
          >
            <Printer size={12} />
            พิมพ์เอกสาร ผด.01
          </button>
        </div>

        <div className="overflow-x-auto border border-stone-200 rounded-2xl">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-stone-50 border-b border-stone-200 text-[10px] text-stone-700 font-bold uppercase">
              <tr>
                <th className="px-4 py-3 text-center">ที่</th>
                <th className="px-4 py-3">แผนงานหลัก</th>
                <th className="px-4 py-3 text-center">จำนวนโครงการเสนอ</th>
                <th className="px-4 py-3 text-[10px] text-right">งบประมาณรวมตามโครงการ</th>
                <th className="px-4 py-3">ระดับดัชนีคณิต</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 font-medium text-[11px] text-stone-500">
              <tr className="hover:bg-stone-50/40">
                <td className="px-4 py-3 text-center font-bold">1</td>
                <td className="px-4 py-3 font-bold font-prompt text-stone-850">แผนงานโครงสร้างพื้นฐานและการโยธา</td>
                <td className="px-4 py-3 text-center">4</td>
                <td className="px-4 py-3 text-right font-mono font-black text-stone-800">4,500,000 บาท</td>
                <td className="px-4 py-3 text-emerald-700 font-bold">ดีมาก (94%)</td>
              </tr>
              <tr className="hover:bg-stone-50/40">
                <td className="px-4 py-3 text-center font-bold">2</td>
                <td className="px-4 py-3 font-bold font-prompt text-stone-850">แผนงานการศาสนา วัฒนธรรม และนันทนาการ</td>
                <td className="px-4 py-3 text-center">2</td>
                <td className="px-4 py-3 text-right font-mono font-black text-stone-800">950,000 บาท</td>
                <td className="px-4 py-3 text-emerald-700 font-bold">ดี (87%)</td>
              </tr>
              <tr className="hover:bg-stone-50/40">
                <td className="px-4 py-3 text-center font-bold">3</td>
                <td className="px-4 py-3 font-bold font-prompt text-stone-850">แผนงานการเกษตรและทรัพยากรธรรมชาติ</td>
                <td className="px-4 py-3 text-center">2</td>
                <td className="px-4 py-3 text-right font-mono font-black text-stone-800">1,200,000 บาท</td>
                <td className="px-4 py-3 text-stone-400">ตามเป้า (80%)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Report 4: แบบ ผด.02 (รายงานความก้าวหน้าโครงการประจำงวด / เชิงลึก)
export function Phad02Report() {
  const activeOrg = localStorage.getItem('sila_active_org') || 'sila';

  return (
    <div className="space-y-6">
      <div className="border border-stone-300 rounded-3xl bg-white p-8 space-y-4 shadow-xs">
        <div className="flex flex-col items-center justify-center text-center space-y-2 border-b border-stone-200 pb-5">
          <div className="h-16 w-16 bg-stone-100 rounded-full flex items-center justify-center border border-stone-200 shadow-inner">
            <span className="text-xl font-bold font-prompt text-stone-700">ผด.๐๒</span>
          </div>
          <h2 className="text-sm font-black text-stone-900 font-prompt">แบบ ผด.๐๒ : รายงานความเสียหาย / ล่าช้า ของการเบิกงบบัญชีแบบเชิงประจักษ์</h2>
          <p className="text-stone-500 text-xs font-semibold">
            บัญชีคัดกรองเบิกจริง ติดตามความโปร่งใสรายปีงวด อปท. {activeOrg === 'sila' ? 'เทศบาลเมืองศิลา' : 'อบจ.ชัยภูมิ'}
          </p>
        </div>

        <div className="flex justify-between items-center text-xs">
          <span className="text-stone-400 font-bold">ข้อมูลสรุป ณ ไตรมาสแรกของปีงบประเมิน 2026/2571</span>
          <button 
            onClick={() => window.print()} 
            className="flex items-center gap-1.5 bg-stone-900 text-white rounded-lg px-3 py-1.5 text-[10px] font-black"
          >
            <Printer size={12} />
            พิมพ์เอกสาร ผด.02
          </button>
        </div>

        <div className="overflow-x-auto border border-stone-200 rounded-2xl">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-stone-50 border-b border-stone-200 text-[10px] text-stone-700 font-bold uppercase">
              <tr>
                <th className="px-4 py-3 text-center w-12">ที่</th>
                <th className="px-4 py-3">โครงการเป้าสัญญา</th>
                <th className="px-4 py-3 text-right">งบประมาณจัดจ้าง (บาท)</th>
                <th className="px-4 py-3 text-right">สัดส่วนที่เบิกจ่ายแล้ว</th>
                <th className="px-4 py-3">คะแนนตรวจตรวจรับ</th>
                <th className="px-4 py-3 w-32">วันที่อนุมัติกองพัสดุ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 font-medium text-[11px] text-stone-500">
              <tr className="hover:bg-stone-50/40">
                <td className="px-4 py-3 text-center font-bold">1</td>
                <td className="px-4 py-3 font-bold font-prompt text-stone-850">โครงการขุดเจาะน้ำบาดาลเพื่อเกษตรกรรม หมู่บ้านที่หก</td>
                <td className="px-4 py-3 text-right font-mono">150,000</td>
                <td className="px-4 py-3 text-right font-mono text-emerald-700">100%</td>
                <td className="px-4 py-3 text-emerald-800 font-black">ดีเลิศ (ผู้ตรวจประเมินลงนาม)</td>
                <td className="px-4 py-3 text-stone-400">2026-05-10</td>
              </tr>
              <tr className="hover:bg-stone-50/40">
                <td className="px-4 py-3 text-center font-bold">2</td>
                <td className="px-4 py-3 font-bold font-prompt text-stone-850">โครงการปรับปรุงสนามกีฬาฟุตซอลพิกัดหลังเทศบาล</td>
                <td className="px-4 py-3 text-right font-mono">450,000</td>
                <td className="px-4 py-3 text-right font-mono text-amber-700">45%</td>
                <td className="px-4 py-3 text-amber-800">ล่าช้าเล็กน้อย (ขั้นตอนตากแบบ คสล.)</td>
                <td className="px-4 py-3 text-stone-400">2026-05-24</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
