import React, { useState, useEffect } from 'react';
import { History, Search, ArrowLeftRight, CheckCircle2, User, AlertCircle, Calendar, PlusCircle } from 'lucide-react';

interface BudgetAdjustment {
  id: string;
  date: string;
  sourceAccount: string;
  destAccount: string;
  amount: number;
  initiatedBy: string;
  status: 'approved' | 'pending' | 'rejected';
  reason: string;
}

export default function BudgetAdjustments() {
  const activeOrg = localStorage.getItem('sila_active_org') || 'sila';
  const [adjustments, setAdjustments] = useState<BudgetAdjustment[]>([]);
  const [filterText, setFilterText] = useState('');
  const [showLogModal, setShowLogModal] = useState(false);

  // Form State
  const [source, setSource] = useState('');
  const [dest, setDest] = useState('');
  const [amount, setAmount] = useState('');
  const [reason, setReason] = useState('');
  const [initiator, setInitiator] = useState('นายพิชิตพงศ์ สมรักษ์ (นักวิเคราะห์ส่วนกลาง)');

  useEffect(() => {
    const key = `sila_budget_adjustments_${activeOrg}`;
    const cached = localStorage.getItem(key);
    if (cached) {
      setAdjustments(JSON.parse(cached));
    } else {
      const initialAdjustments: BudgetAdjustment[] = [
        {
          id: 'ADJ-101',
          date: '2026-05-12 14:35',
          sourceAccount: 'เบี้ยยังชีพคนพิการตำบลศิลา',
          destAccount: 'เบี้ยวัดชำระสมทบกองพัฒนาสุขภาพตำบลศิลา',
          amount: 150000,
          initiatedBy: 'นางกานต์ชนก ชัยโชติ (นักบริหารการคลัง)',
          status: 'approved',
          reason: 'ปรับสมดุลสัดส่วนงบประมาณคนชรา เพื่อปันไปกองทุนสวัสดิการตำบลทดแทน'
        },
        {
          id: 'ADJ-102',
          date: '2026-05-18 09:15',
          sourceAccount: 'เงินสารสนเทศคลังท้องถิ่นจัดสรร',
          destAccount: 'ค่าซื้อเสาไฟและโคมไฟ LED ซ่อมบำรุง',
          amount: 120000,
          initiatedBy: 'นายพิชิตพงศ์ สมรักษ์ (ส่วนนโยบายและแผน)',
          status: 'approved',
          reason: 'จัดงบเสริมเพื่อการซ่อมแซมหลอดไฟส่องสว่างหมวดที่ 4 สังคมเมืองเดือดร้อนถ้วนหน้า'
        },
        {
          id: 'ADJ-103',
          date: '2026-05-24 11:40',
          sourceAccount: 'ค่าชำระดอกเบี้ยเงินกู้',
          destAccount: 'เบี้ยยังชีพผู้พิการในตำบลศิลา',
          amount: 50000,
          initiatedBy: 'นายสมเกียรติ พรเทวฤทธิ์ (ผอ. สำนักกองคลัง)',
          status: 'pending',
          reason: 'รองรับการขอสิทธิ์ความจำเป็นเร่งด่วน สำหรับผู้มีสิทธิ์ใหม่รอบปีงวดประเมินยี่สิบสี่ราย'
        }
      ];
      setAdjustments(initialAdjustments);
      localStorage.setItem(key, JSON.stringify(initialAdjustments));
    }
  }, [activeOrg]);

  const handleCreateAdjustment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!source || !dest || !amount || !reason) {
      alert('กรุณากรอกข้อมูลเพื่อปรับเปลี่ยนแปลงตัวเลขทางการเงินให้ครบถ้วน!');
      return;
    }

    const newAdj: BudgetAdjustment = {
      id: `ADJ-${Math.floor(100 + Math.random() * 900)}`,
      date: new Date().toISOString().replace('T', ' ').slice(0, 16),
      sourceAccount: source,
      destAccount: dest,
      amount: Number(amount),
      initiatedBy: initiator,
      status: 'pending',
      reason
    };

    const updated = [newAdj, ...adjustments];
    setAdjustments(updated);
    localStorage.setItem(`sila_budget_adjustments_${activeOrg}`, JSON.stringify(updated));
    setShowLogModal(false);
    
    // Also trigger update to e-LAAS accounts in background if applicable!
    const key = `sila_elaas_${activeOrg}`;
    const accountsCached = localStorage.getItem(key);
    if (accountsCached) {
      try {
        const parsed = JSON.parse(accountsCached);
        // Find if we can match any
        const updatedAccounts = parsed.map((a: any) => {
          if (a.expenseType === source || a.projectDescription === source) {
            return { ...a, reduceTransfer: (a.reduceTransfer || 0) + Number(amount) };
          }
          if (a.expenseType === dest || a.projectDescription === dest) {
            return { ...a, addTransfer: (a.addTransfer || 0) + Number(amount) };
          }
          return a;
        });
        localStorage.setItem(key, JSON.stringify(updatedAccounts));
      } catch (e) {
        console.error(e);
      }
    }

    setSource('');
    setDest('');
    setAmount('');
    setReason('');
    alert('ส่งเรื่องบันทึกขอโอนเปลี่ยนแปลงงบสำเร็จ! คำร้องถูกป้อนเข้าสู่ระบบ Ledger ตรวจสอบโดยผู้ควบคุม อปท.');
  };

  const filteredAdjustments = adjustments.filter(adj => {
    return adj.sourceAccount.toLowerCase().includes(filterText.toLowerCase()) || 
      adj.destAccount.toLowerCase().includes(filterText.toLowerCase()) ||
      adj.id.toLowerCase().includes(filterText.toLowerCase());
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-stone-900 font-prompt border-l-4 border-amber-600 pl-3">
            ประวัติการปรับงบประมาณ (Ledger Audit Log)
          </h1>
          <p className="text-stone-500 text-xs mt-1">
            บันทึกประวัติการปรับเงิน โอนเพิ่ม โอนลด และเปลี่ยนโครงสร้างหมวดรายจ่ายประจำปี {activeOrg === 'sila' ? 'เทศบาลเมืองศิลา' : 'อบจ.ชัยภูมิ'}
          </p>
        </div>
        <button
          onClick={() => setShowLogModal(true)}
          className="flex items-center gap-1 bg-stone-900 hover:bg-stone-850 text-white rounded-xl px-4 py-2.5 text-xs font-black transition-all shadow-md"
        >
          <PlusCircle size={14} />
          ยื่นคำร้องโอนงบใหม่
        </button>
      </div>

      {/* Info Warning Banner */}
      <div className="rounded-2xl border border-stone-200 bg-amber-500/10 p-4 flex gap-3 text-stone-850 items-start">
        <AlertCircle size={20} className="text-amber-700 font-bold shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="text-[11px] font-black uppercase tracking-wider text-amber-900 font-prompt block">ระเบียบวินัยการคลังแห่งรัฐพุทธศักราช ๒๕๖๑</span>
          <p className="text-[10px] text-stone-600 leading-normal font-semibold">
            การปรับระดับตัวเลขงบพัฒนาท้องถิ่นต้องสอดคล้องกับระเบียบราชการ การอนุมัติโอนลดจากงบที่ผูกพันสัญญาไปแล้วจะไม่ได้รับการคุ้มครองสิทธิ์ เว้นเสียแต่ว่าได้รับความยินยอมลายลักษณ์อักษรจากผู้ตรวจจังหวัด
          </p>
        </div>
      </div>

      {/* Filter and Table Info */}
      <div className="flex gap-2 rounded-2xl bg-white p-3 border border-stone-200/60 shadow-xs max-w-sm">
        <span className="text-stone-400 flex items-center pl-2">
          <Search size={16} />
        </span>
        <input
          type="text"
          placeholder="ค้นหาตามรหัส รหัสยื่นปรับงบ หรือบัญชี..."
          className="w-full text-xs font-bold outline-none border-none py-1 text-stone-850"
          value={filterText}
          onChange={e => setFilterText(e.target.value)}
        />
      </div>

      {/* Adjustments Timeline / List */}
      <div className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-stone-50 text-stone-600 font-bold border-b border-stone-200/80">
              <tr>
                <th className="px-5 py-4 w-28">รหัสรายการ</th>
                <th className="px-5 py-4 w-36">วันที่และเวลา</th>
                <th className="px-5 py-4">บัญชีต้นทาง (-)</th>
                <th className="px-5 py-4">บัญชีปลายทาง (+)</th>
                <th className="px-5 py-4 text-right w-28">จำนวนโอน (บาท)</th>
                <th className="px-5 py-4 w-32">ผู้ดำเนินการ</th>
                <th className="px-5 py-4 w-24">สถานะ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 font-medium text-stone-600 text-[11px]">
              {filteredAdjustments.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-stone-400 font-bold">
                    📭 ไม่พบประวัติการกรอก/โอนลด
                  </td>
                </tr>
              ) : (
                filteredAdjustments.map((adj) => {
                  const isApproved = adj.status === 'approved';
                  const isPending = adj.status === 'pending';
                  return (
                    <tr key={adj.id} className="hover:bg-stone-50/50 transition-colors">
                      <td className="px-5 py-3 border-r border-stone-100 font-mono font-black text-stone-800">{adj.id}</td>
                      <td className="px-5 py-3 border-r border-stone-100 text-stone-400 font-bold space-y-0.5">
                        <div className="flex items-center gap-1">
                          <Calendar size={12} />
                          <span>{adj.date}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3 border-r border-stone-100">
                        <div className="text-stone-850 font-black leading-snug">{adj.sourceAccount}</div>
                      </td>
                      <td className="px-5 py-3 border-r border-stone-100 text-emerald-800">
                        <div className="text-stone-850 font-black leading-snug">{adj.destAccount}</div>
                      </td>
                      <td className="px-5 py-3 text-right font-mono font-black border-r border-stone-100 text-amber-800 bg-amber-500/2">
                        {adj.amount.toLocaleString()}
                      </td>
                      <td className="px-5 py-3 border-r border-stone-100 text-[10px] text-stone-400 font-bold leading-normal">
                        <div className="flex items-center gap-1">
                          <User size={12} className="shrink-0" />
                          <span className="truncate w-24 block" title={adj.initiatedBy}>{adj.initiatedBy}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-center">
                        {isApproved ? (
                          <span className="bg-emerald-100 text-emerald-800 text-[9px] px-2 py-0.5 rounded-full font-black border border-emerald-200">
                            อนุมัติแล้ว
                          </span>
                        ) : isPending ? (
                          <span className="bg-amber-100 text-amber-800 text-[9px] px-2 py-0.5 rounded-full font-black border border-amber-200">
                            รออนุมัติ
                          </span>
                        ) : (
                          <span className="bg-red-100 text-red-800 text-[9px] px-2 py-0.5 rounded-full font-black border border-red-200">
                            ไม่อนุมัติ
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Request Modal */}
      {showLogModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-stone-900/60 backdrop-blur-sm p-4 animate-fade-in">
          <div className="w-full max-w-md rounded-3xl bg-white shadow-2xl overflow-hidden border border-stone-200">
            <div className="flex items-center justify-between border-b border-stone-100 px-8 py-5">
              <div>
                <h2 className="text-xs font-black text-stone-900 font-prompt">↔️ ยื่นขอโอนแผ่นเปลี่ยนแปลงรายจ่าย</h2>
                <p className="text-stone-400 text-[10px] font-bold mt-0.5">กรอกข้อบัญญัติงบประมาณสำนักคลัง อปท.</p>
              </div>
              <button onClick={() => setShowLogModal(false)} className="text-stone-400 hover:text-stone-600 font-bold">✕</button>
            </div>
            <form onSubmit={handleCreateAdjustment} className="p-8 space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-stone-500">พิมพ์ระบุโครงการ/กลุ่มรายจ่าย ต้นทาง (-)</label>
                <input
                  type="text"
                  required
                  placeholder="เช่น เบี้ยยังชีพคนชราตำบลศิลา"
                  className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-bold outline-none font-prompt text-stone-850"
                  value={source}
                  onChange={e => setSource(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-stone-500">พิมพ์ระบุโครงการ/กลุ่มรายจ่าย ปลายทาง (+)</label>
                <input
                  type="text"
                  required
                  placeholder="เช่น ซ่อมบำรุงจุดส่องสว่างหมู่บ้านที่สอง"
                  className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-bold outline-none font-prompt text-stone-850"
                  value={dest}
                  onChange={e => setDest(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-stone-500">มูลค่าที่ต้องการโอน (บาท)</label>
                <input
                  type="number"
                  required
                  min={1}
                  placeholder="เช่น 150000"
                  className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-mono font-bold outline-none"
                  value={amount}
                  onChange={e => setAmount(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-stone-500">เหตุผลความจำเป็นในการปรับ</label>
                <textarea
                  required
                  rows={2}
                  placeholder="ระบุข้อเท็จจริง เช่น เพื่อให้พอสำหรับเบี้ยส่วนเสริมเร่งด่วนประจำเดือนเมษายน"
                  className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-medium outline-none text-stone-800"
                  value={reason}
                  onChange={e => setReason(e.target.value)}
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setShowLogModal(false)}
                  className="rounded-xl px-4 py-2 text-[10px] font-bold text-stone-500 hover:bg-stone-50"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-stone-900 hover:bg-stone-850 px-5 py-2 text-[10px] font-black text-white"
                >
                  บันทึกขอโอนเปลี่ยนแปลงงบ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
