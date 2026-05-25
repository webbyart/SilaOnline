import React, { useState, useEffect } from 'react';
import { ShieldCheck, Plus, Sparkles, Edit3, CheckCircle2, ChevronRight, Save, LayoutGrid } from 'lucide-react';
import { getStrategiesByOrg } from '../services/planTemplatesData';

interface StrategyAlignment {
  id: string;
  title: string;
  nationalStrategy: string;
  ecoPlan13: string;
  sdg: string;
}

interface Tactic {
  id: string;
  strategyId: string;
  title: string;
  workType: string;
}

export default function StrategicAlignment() {
  const activeOrg = localStorage.getItem('sila_active_org') || 'sila';
  const orgStrategies = getStrategiesByOrg(activeOrg as 'sila' | 'chaiyaphum');
  
  const [activeTab, setActiveTab] = useState<'strategies' | 'tactics'>('strategies');
  
  // Custom alignment store state
  const [alignments, setAlignments] = useState<StrategyAlignment[]>([]);
  const [editingAlignment, setEditingAlignment] = useState<StrategyAlignment | null>(null);

  // Tactics store state
  const [tactics, setTactics] = useState<Tactic[]>([]);
  const [showAddTactic, setShowAddTactic] = useState(false);
  const [targetStrategyId, setTargetStrategyId] = useState('');
  const [tacticTitle, setTacticTitle] = useState('');
  const [tacticWorkType, setTacticWorkType] = useState('งานก่อสร้าง');

  // National options matching government e-plan standards
  const nationalStrategies = [
    '1. ยุทธศาสตร์ด้านความมั่นคง',
    '2. ยุทธศาสตร์ด้านการสร้างความสามารถในการแข่งขัน',
    '3. ยุทธศาสตร์ด้านการพัฒนาและเสริมสร้างศักยภาพทรัพยากรมนุษย์',
    '4. ยุทธศาสตร์ด้านการสร้างโอกาสและความเสมอภาคทางสังคม',
    '5. ยุทธศาสตร์ด้านการสร้างการเติบโตบนคุณภาพชีวิตที่เป็นมิตรต่อสิ่งแวดล้อม',
    '6. ยุทธศาสตร์ด้านการปรับสมดุลและพัฒนาระบบการบริหารจัดการภาครัฐ'
  ];

  const ecoPlan13Options = [
    'หมุดหมายที่ 1 เกษตรและเกษตรแปรรูปมูลค่าสูง',
    'หมุดหมายที่ 2 ท่องเที่ยวเน้นคุณค่าและยั่งยืน',
    'หมุดหมายที่ 5 ประตูการค้าการลงทุนและโลจิสติกส์',
    'หมุดหมายที่ 8 พลเมืองมีความมั่นคงทางสังคม อาหาร และสุขภาพ',
    'หมุดหมายที่ 10 เมืองอัจฉริยะน่าอยู่และมีความปลอดภัย',
    'หมุดหมายที่ 13 ภาครัฐที่มีประสิทธิภาพสูงและทันสมัย'
  ];

  const sdgOptions = [
    'SDG 1: ขจัดความยากจนทุกรูปแบบในทุกพื้นที่',
    'SDG 3: การมีสุขภาพดีและสุขภาวะที่ดีของทุกคน',
    'SDG 4: บูรณาการการศึกษาเพื่อประชากรมีทักษะ',
    'SDG 6: จัดการน้ำและการสุขาภิบาลอย่างยั่งยืน',
    'SDG 11: เมืองและชุมชนที่ยั่งยืน ปลอดภัย ทั่วถึง',
    'SDG 13: มาตรการเร่งด่วนในการรับมือการเปลี่ยนแปลงสภาพภูมิอากาศ'
  ];

  useEffect(() => {
    // Load alignments from localStorage
    const key = `sila_strat_aligns_${activeOrg}`;
    const cached = localStorage.getItem(key);
    if (cached) {
      setAlignments(JSON.parse(cached));
    } else {
      const initial = orgStrategies.map((s, i) => {
        // Mock standard starter mappings
        const natIndex = i % nationalStrategies.length;
        const ecoIndex = i % ecoPlan13Options.length;
        const sdgIndex = i % sdgOptions.length;
        return {
          id: s.id,
          title: s.title,
          nationalStrategy: nationalStrategies[natIndex],
          ecoPlan13: ecoPlan13Options[ecoIndex],
          sdg: sdgOptions[sdgIndex],
        };
      });
      setAlignments(initial);
      localStorage.setItem(key, JSON.stringify(initial));
    }

    // Load tactics from localStorage
    const tKey = `sila_strat_tactics_${activeOrg}`;
    const tCached = localStorage.getItem(tKey);
    if (tCached) {
      setTactics(JSON.parse(tCached));
    } else {
      const initialTactics: Tactic[] = [
        { id: 'tac_1', strategyId: orgStrategies[0]?.id || 'strat_1', title: 'พัฒนาเส้นทางคมนาคม ถนน คสล., สะพาน และทางเท้าให้มีประสิทธิภาพสากล', workType: 'งานก่อสร้าง' },
        { id: 'tac_2', strategyId: orgStrategies[0]?.id || 'strat_1', title: 'ติดตั้ง ซ่อมบำรุง และขยายเขตโคมไฟฟ้าสาธารณะส่องสว่างริมทางอย่างทั่วถึง', workType: 'งานไฟฟ้าและประปา' },
        { id: 'tac_3', strategyId: orgStrategies[1]?.id || 'strat_2', title: 'ส่งเสริมการส่งออกสินค้า OTOP และส่งเสริมการค้าชุมชนผ่านแพลตฟอร์มดิจิทัล', workType: 'งานบริการทั่วไป' },
        { id: 'tac_4', strategyId: orgStrategies.find(s => s.title.includes('สิ่งแวดล้อม'))?.id || orgStrategies[1]?.id, title: 'ส่งเสริมการคัดแยกขยะเปียก ขยะรีไซเคิล และขยะอันตรายในชุมชน', workType: 'งานสาธารณสุข' },
      ];
      setTactics(initialTactics);
      localStorage.setItem(tKey, JSON.stringify(initialTactics));
    }

    if (orgStrategies.length > 0) {
      setTargetStrategyId(orgStrategies[0].id);
    }
  }, [activeOrg]);

  const handleEditAlignment = (align: StrategyAlignment) => {
    setEditingAlignment({ ...align });
  };

  const handleSaveAlignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAlignment) return;

    const updated = alignments.map(a => a.id === editingAlignment.id ? editingAlignment : a);
    setAlignments(updated);
    localStorage.setItem(`sila_strat_aligns_${activeOrg}`, JSON.stringify(updated));
    setEditingAlignment(null);
    alert('บันทึกความเชื่อมโยง ยุทธศาสตร์ อปท. เข้าสู่แผนยุทธศาสตร์ชาติและเป้าหมายสากล (SDGs) สำเร็จ!');
  };

  const handleAddTactic = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tacticTitle) return;

    const newTactic: Tactic = {
      id: 'tac_' + Date.now(),
      strategyId: targetStrategyId,
      title: tacticTitle,
      workType: tacticWorkType
    };

    const updated = [...tactics, newTactic];
    setTactics(updated);
    localStorage.setItem(`sila_strat_tactics_${activeOrg}`, JSON.stringify(updated));
    setShowAddTactic(false);
    setTacticTitle('');
  };

  const handleDeleteTactic = (id: string) => {
    if (!confirm('ต้องการลบแนวทางการพัฒนากลยุทธ์ย่อยนี้?')) return;
    const filtered = tactics.filter(t => t.id !== id);
    setTactics(filtered);
    localStorage.setItem(`sila_strat_tactics_${activeOrg}`, JSON.stringify(filtered));
  };

  const getStrategyTitle = (id: string) => {
    return orgStrategies.find(s => s.id === id)?.title || 'ยุทธศาสตร์หลัก';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-stone-900 font-prompt border-l-4 border-amber-500 pl-3">
            เชื่อมโยงยุทธศาสตร์ อปท. กับเป้าหมายสากล
          </h1>
          <p className="text-stone-500 text-xs mt-1">
            ระเบียนความเชื่อมโยงเป้าประสงค์ยุทธศาสตร์ อปท. สู่ แผนยุทธศาสตร์ชาติ 20 ปี และ เป้าหมายการพัฒนาที่ยั่งยืน (SDGs)
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-stone-200">
        <button
          onClick={() => setActiveTab('strategies')}
          className={`px-5 py-3 text-xs font-black border-b-2 font-prompt transition-all ${
            activeTab === 'strategies'
              ? 'border-stone-900 text-stone-900 bg-white'
              : 'border-transparent text-stone-400 hover:text-stone-600'
          }`}
        >
          🛡️ 1. ความสอดคล้องยุทธศาสตร์ อปท. (National Strategy Alignment)
        </button>
        <button
          onClick={() => setActiveTab('tactics')}
          className={`px-5 py-3 text-xs font-black border-b-2 font-prompt transition-all ${
            activeTab === 'tactics'
              ? 'border-stone-900 text-stone-900 bg-white'
              : 'border-transparent text-stone-400 hover:text-stone-600'
          }`}
        >
          ⚙️ 2. ทะเบียนแผนกลยุทธ์ & ลักษณะงาน ({tactics.length} ข้อย่อย)
        </button>
      </div>

      {activeTab === 'strategies' ? (
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-emerald-850 bg-emerald-500/10 px-4 py-2.5 rounded-xl border border-emerald-500/20 text-xs font-bold">
            <Sparkles size={16} className="text-emerald-700" />
            <span>คำแนะนำ: การวิเคราะห์ความเชื่อมโยงยุทธศาสตร์เป็นเงื่อนไขบังคับในการออกรายงาน ผ.01 และ รายงานระเบียบมหาดไทย</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* List */}
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-4">
                <span className="text-[10px] font-black uppercase text-stone-500 tracking-wider font-prompt">ประเด็นยุทธศาสตร์ทั้งหมดขององค์กร</span>
                
                <div className="divide-y divide-stone-100">
                  {alignments.map((a, i) => (
                    <div key={a.id} className="py-4 first:pt-0 last:pb-0 flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="space-y-1.5 flex-1">
                        <div className="flex items-start gap-2">
                          <span className="bg-stone-100 text-stone-800 text-[10px] px-2 py-0.5 rounded-md font-bold mt-0.5">
                            ยุทธศาสตร์ {i + 1}
                          </span>
                          <h4 className="text-xs font-black text-stone-900 font-prompt leading-tight">{a.title}</h4>
                        </div>

                        {/* Badges of alignment */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 pt-1 font-medium text-[10px]">
                          <div className="bg-blue-50/70 text-blue-800 border border-blue-100 px-2 py-1 rounded-lg">
                            <span className="font-bold text-stone-400 block mb-0.5">ยุทธศาสตร์ชาติ 20 ปี:</span>
                            <span className="font-bold">{a.nationalStrategy}</span>
                          </div>
                          <div className="bg-amber-50/70 text-amber-800 border border-amber-100 px-2 py-1 rounded-lg">
                            <span className="font-bold text-stone-400 block mb-0.5">แผนพัฒนาฯ ฉบับ 13:</span>
                            <span className="font-bold">{a.ecoPlan13}</span>
                          </div>
                          <div className="bg-stone-50 text-stone-800 border border-stone-150 px-2 py-1 rounded-lg">
                            <span className="font-bold text-stone-400 block mb-0.5">เป้าหมาย SDGs:</span>
                            <span className="font-bold">{a.sdg}</span>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => handleEditAlignment(a)}
                        className="flex items-center gap-1 border border-stone-200 hover:bg-stone-50 rounded-xl px-3 py-1.5 text-[10px] font-black text-stone-700 transition"
                      >
                        <Edit3 size={12} />
                        แก้ไขเป้าหมาย
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Editor Sidebar */}
            <div className="lg:col-span-1">
              {editingAlignment ? (
                <form onSubmit={handleSaveAlignment} className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-4 sticky top-6">
                  <div className="border-b border-stone-100 pb-3">
                    <span className="text-[10px] font-black text-emerald-600 block uppercase">⚙️ Alignment Manager</span>
                    <h3 className="text-xs font-black text-stone-900 font-prompt mt-1 leading-snug">
                      เชื่อมโยง: {editingAlignment.title}
                    </h3>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-500">ความสอดคล้อง แผนยุทธศาสตร์ชาติ 20 ปี</label>
                    <select
                      value={editingAlignment.nationalStrategy}
                      onChange={(e) => setEditingAlignment({ ...editingAlignment, nationalStrategy: e.target.value })}
                      className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-bold text-stone-750 outline-none"
                    >
                      {nationalStrategies.map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-500">ความสอดคล้อง แผนพัฒนาเศรษฐกิจฯ ฉบับที่ 13</label>
                    <select
                      value={editingAlignment.ecoPlan13}
                      onChange={(e) => setEditingAlignment({ ...editingAlignment, ecoPlan13: e.target.value })}
                      className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-bold text-stone-750 outline-none"
                    >
                      {ecoPlan13Options.map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-500">เป้าหมายเพื่อการพัฒนาที่ยั่งยืน (SDGs)</label>
                    <select
                      value={editingAlignment.sdg}
                      onChange={(e) => setEditingAlignment({ ...editingAlignment, sdg: e.target.value })}
                      className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-bold text-stone-750 outline-none"
                    >
                      {sdgOptions.map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex gap-2 pt-3 border-t border-stone-100">
                    <button
                      type="button"
                      onClick={() => setEditingAlignment(null)}
                      className="flex-1 rounded-xl px-3 py-2 text-xs font-bold text-stone-500 hover:bg-stone-50 border border-stone-200"
                    >
                      ยกเลิก
                    </button>
                    <button
                      type="submit"
                      className="flex-1 flex items-center justify-center gap-1 rounded-xl bg-stone-900 hover:bg-stone-850 px-3 py-2 text-xs font-black text-white"
                    >
                      <Save size={13} />
                      บันทึกเป้าหมาย
                    </button>
                  </div>
                </form>
              ) : (
                <div className="bg-stone-50 border-2 border-dashed border-stone-200/80 rounded-3xl p-6 text-center space-y-2">
                  <ShieldCheck className="mx-auto text-stone-300" size={36} />
                  <h4 className="text-xs font-black text-stone-600 font-prompt">แก้ไขความสอดคล้องยุทธศาสตร์</h4>
                  <p className="text-[10px] text-stone-400">คลิก "แก้ไขเป้าหมาย" ข้างๆ ประเด็นยลรัฐธรรมนูญ เพื่อเชื่อมเกณฑ์ความมั่นคงและข้อบังคับวิเศษ</p>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Tactics lists (กลยุทธ์ อปท.) */
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-black text-stone-900 font-prompt">📋 ทะเบียนกลยุทธ์ / แนวทางการพัฒนาย่อย</h3>
              <p className="text-stone-400 text-[10px] font-bold uppercase">กลยุทธ์ระดับปฏิบัติผูกโยงกับกองช่างและสำนักงานต่างๆ</p>
            </div>
            <button
              onClick={() => setShowAddTactic(true)}
              className="flex items-center gap-1 bg-stone-900 hover:bg-stone-850 text-white rounded-xl px-4 py-2 text-xs font-black transition-all"
            >
              <Plus size={14} />
              เพิ่มกลยุทธ์ย่อย
            </button>
          </div>

          <div className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-stone-50 text-stone-600 font-bold border-b border-stone-200/80">
                <tr>
                  <th className="px-6 py-3.5 w-16 text-center">#</th>
                  <th className="px-6 py-3.5 text-left style={{minWidth: '220px'}}">ประเด็นยุทธศาสตร์หลักหลัก</th>
                  <th className="px-6 py-3.5">หัวข้อกลยุทธ์ย่อย</th>
                  <th className="px-6 py-3.5 w-36 text-center">ประเภทลักษณะงาน</th>
                  <th className="px-6 py-3.5 w-24 text-center">จัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 font-medium text-stone-600">
                {tactics.map((t, i) => (
                  <tr key={t.id} className="hover:bg-stone-50/50 transition-colors">
                    <td className="px-6 py-3.5 text-center font-bold text-stone-400">{i + 1}</td>
                    <td className="px-6 py-3.5 text-stone-700 font-black font-prompt text-[11px] leading-snug w-[32%]">
                      {getStrategyTitle(t.strategyId)}
                    </td>
                    <td className="px-6 py-3.5 font-bold text-stone-900">
                      {t.title}
                    </td>
                    <td className="px-6 py-3.5 text-center">
                      <span className="inline-flex items-center gap-1 rounded-full bg-stone-100 text-stone-700 text-[10px] font-black px-2.5 py-0.5 border border-stone-200">
                        {t.workType}
                      </span>
                    </td>
                    <td className="px-6 py-3.5 text-center">
                      <button
                        onClick={() => handleDeleteTactic(t.id)}
                        className="text-red-500 hover:text-red-700 text-[10px] font-bold"
                      >
                        ลบออก
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {showAddTactic && (
            <div className="fixed inset-0 z-[60] flex items-center justify-center bg-stone-900/60 backdrop-blur-sm p-4 animate-fade-in">
              <div className="w-full max-w-md rounded-3xl bg-white shadow-2xl overflow-hidden border border-stone-200">
                <div className="flex items-center justify-between border-b border-stone-100 px-8 py-5">
                  <div>
                    <h2 className="text-sm font-black text-stone-900 font-prompt">➕ รายการความกลยุทธ์ย่อยยิว</h2>
                    <p className="text-stone-400 text-[10px] font-bold mt-0.5">ระเบียนสำหรับโยงเข้าส่วนโยธา/ฝาย</p>
                  </div>
                  <button onClick={() => setShowAddTactic(false)} className="text-stone-400 hover:text-stone-600 font-bold">✕</button>
                </div>
                <form onSubmit={handleAddTactic} className="p-8 space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-stone-500">เลือกยุทธศาสตร์หลักหลัก</label>
                    <select
                      value={targetStrategyId}
                      onChange={e => setTargetStrategyId(e.target.value)}
                      className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-bold outline-none"
                    >
                      {orgStrategies.map(s => (
                        <option key={s.id} value={s.id}>{s.title}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-500 font-prompt">ระบุหัวข้อกลยุทธ์ย่อยย่อย</label>
                    <textarea
                      required
                      rows={2}
                      placeholder="เช่น ขยายแนวท่อประปาและบ่อดักน้ำคันคลองห้วยเสลา"
                      className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs text-stone-800 outline-none"
                      value={tacticTitle}
                      onChange={e => setTacticTitle(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-500">ประเภทลักษณะกระแสงาน (ตามเกณฑ์ LAAS)</label>
                    <select
                      value={tacticWorkType}
                      onChange={e => setTacticWorkType(e.target.value)}
                      className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-bold outline-none"
                    >
                      <option value="งานก่อสร้าง">งานก่อสร้าง</option>
                      <option value="งานไฟฟ้าและประปา">งานไฟฟ้าและประปา</option>
                      <option value="งานสาธารณสุข">งานสาธารณสุข</option>
                      <option value="งานบริการทั่วไป">งานบริการทั่วไป</option>
                      <option value="งานสวัสดิการสังคม">งานสวัสดิการสังคม</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-4 border-t border-stone-100">
                    <button
                      type="button"
                      onClick={() => setShowAddTactic(false)}
                      className="rounded-xl px-4 py-2 text-[10px] font-bold text-stone-500 hover:bg-stone-50"
                    >
                      ยกเลิก
                    </button>
                    <button
                      type="submit"
                      className="rounded-xl bg-stone-900 hover:bg-stone-850 px-5 py-2 text-[10px] font-black text-white"
                    >
                      บันทึกข้อมูลกลยุทธ์
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
