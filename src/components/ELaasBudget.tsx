import React, { useState, useEffect } from 'react';
import { Database, Search, ArrowLeftRight, Download, BarChart2, PlusCircle } from 'lucide-react';

interface ElaasAccount {
  id: string;
  planName: string;      // แผนงาน
  workName: string;      // งาน
  expenseCategory: string; // หมวดรายจ่าย
  expenseType: string;   // ประเภทรายจ่าย
  projectDescription: string; // โครงการ
  approved: number;      // งบประมาณอนุมัติ
  addTransfer: number;   // โอนเพิ่ม
  reduceTransfer: number; // โอนลด
  boundAmount: number;   // ผูกพัน
  disbursed: number;     // เบิกจ่าย
}

export default function ELaasBudget() {
  const activeOrg = localStorage.getItem('sila_active_org') || 'sila';
  const [accounts, setAccounts] = useState<ElaasAccount[]>([]);
  const [filterText, setFilterText] = useState('');
  const [showTransferModal, setShowTransferModal] = useState(false);

  // Transfer form state
  const [sourceId, setSourceId] = useState('');
  const [destId, setDestId] = useState('');
  const [transferAmount, setTransferAmount] = useState(0);

  useEffect(() => {
    const key = `sila_elaas_${activeOrg}`;
    const cached = localStorage.getItem(key);
    if (cached) {
      setAccounts(JSON.parse(cached));
    } else {
      const initialAccounts: ElaasAccount[] = activeOrg === 'sila' ? [
        {
          id: 'acc_1',
          planName: 'แผนงานงบกลาง',
          workName: 'งบกลาง',
          expenseCategory: 'งบกลาง',
          expenseType: 'เบี้ยยังชีพผู้สูงอายุ',
          projectDescription: 'เบี้ยยังชีพผู้สูงอายุและบริการสังคม',
          approved: 2940000, addTransfer: 0, reduceTransfer: 0, boundAmount: 0, disbursed: 1844100
        },
        {
          id: 'acc_2',
          planName: 'แผนงานงบกลาง',
          workName: 'งบกลาง',
          expenseCategory: 'งบกลาง',
          expenseType: 'เบี้ยยังชีพความพิการ',
          projectDescription: 'เบี้ยยังชีพผู้พิการในตำบลศิลา',
          approved: 7560000, addTransfer: 0, reduceTransfer: 150000, boundAmount: 0, disbursed: 444000
        },
        {
          id: 'acc_3',
          planName: 'แผนงานงบกลาง',
          workName: 'งบกลาง',
          expenseCategory: 'งบกลาง',
          expenseType: 'ค่าชำระดอกเบี้ยเงินกู้',
          projectDescription: 'จ่ายสมทบหนี้กองทุนเงินสะสม',
          approved: 2149500, addTransfer: 50000, reduceTransfer: 0, boundAmount: 0, disbursed: 214900
        },
        {
          id: 'acc_4',
          planName: 'แผนงานงบกลาง',
          workName: 'งบกลาง',
          expenseCategory: 'รายจ่ายตามข้อผูกพัน',
          expenseType: 'รายจ่ายตามข้อผูกพัน',
          projectDescription: 'ค่าบริการจัดการจัดการขยะสุขาภิบาล',
          approved: 40000, addTransfer: 0, reduceTransfer: 0, boundAmount: 18000, disbursed: 19700
        },
        {
          id: 'acc_5',
          planName: 'แผนงานเคหะและชุมชน',
          workName: 'งานไฟฟ้าถนน',
          expenseCategory: 'งบดำเนินงาน',
          expenseType: 'ค่าซื้อเสาไฟและโคมไฟ LED',
          projectDescription: 'ซ่อมบำรุงจุดส่องสว่างหมวดที่ 2 ถึง 6',
          approved: 568740, addTransfer: 120000, reduceTransfer: 0, boundAmount: 48000, disbursed: 511448
        }
      ] : [
        {
          id: 'acc_1',
          planName: 'แผนงานงบกลาง',
          workName: 'งบกลาง',
          expenseCategory: 'งบดำเนินงาน',
          expenseType: 'เงินสมทบกองทุนประกันสังคม',
          projectDescription: 'สมทบประกันสังคมกองสวัสดิการ อบจ. ชัยภูมิ',
          approved: 133000, addTransfer: 12000, reduceTransfer: 0, boundAmount: 0, disbursed: 74080
        },
        {
          id: 'acc_2',
          planName: 'แผนงานสาธารณสุข',
          workName: 'งานสวัสดิการผู้ป่วย',
          expenseCategory: 'งบกลาง',
          expenseType: 'เบี้ยยังชีพคนชราและติดเตียง',
          projectDescription: 'เบี้ยยังชีพผู้ป่วยเอดส์และติดเตียงในจังหวัด',
          approved: 12000, addTransfer: 30000, reduceTransfer: 0, boundAmount: 0, disbursed: 4000
        }
      ];
      setAccounts(initialAccounts);
      localStorage.setItem(key, JSON.stringify(initialAccounts));
    }
  }, [activeOrg]);

  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sourceId || !destId || sourceId === destId || transferAmount <= 0) {
      alert('กรุณากรอกข้อมูลบัญชีเพื่อทำการโอนงบและเลือกบัญชีต้นทางปลายทางตัวเลขที่ต่างกัน!');
      return;
    }

    const sourceAcc = accounts.find(a => a.id === sourceId);
    if (!sourceAcc) return;

    // Calc limit
    const remaining = sourceAcc.approved + sourceAcc.addTransfer - sourceAcc.reduceTransfer - sourceAcc.boundAmount - sourceAcc.disbursed;
    if (transferAmount > remaining) {
      alert(`ไม่สามารถโอนได้เนื่องจากมีงบประมาณคงเหลือไม่เพียงพอ (โอนได้สูงสุด: ${remaining.toLocaleString()} บาท)`);
      return;
    }

    // Update
    const updated = accounts.map(a => {
      if (a.id === sourceId) {
        return { ...a, reduceTransfer: a.reduceTransfer + transferAmount };
      }
      if (a.id === destId) {
        return { ...a, addTransfer: a.addTransfer + transferAmount };
      }
      return a;
    });

    setAccounts(updated);
    localStorage.setItem(`sila_elaas_${activeOrg}`, JSON.stringify(updated));
    setShowTransferModal(false);
    setTransferAmount(0);
    alert('บันทึกการโอนงบประมาณ (e-LAAS Transfer Ledger) สำเร็จ!');
  };

  const filteredAccounts = accounts.filter(a => {
    const text = filterText.toLowerCase();
    return a.planName.toLowerCase().includes(text) ||
      a.expenseType.toLowerCase().includes(text) ||
      a.projectDescription.toLowerCase().includes(text);
  });

  // Calculate totals
  const totalApproved = filteredAccounts.reduce((sum, a) => sum + a.approved, 0);
  const totalAdd = filteredAccounts.reduce((sum, a) => sum + a.addTransfer, 0);
  const totalReduce = filteredAccounts.reduce((sum, a) => sum + a.reduceTransfer, 0);
  const totalBound = filteredAccounts.reduce((sum, a) => sum + a.boundAmount, 0);
  const totalDisbursed = filteredAccounts.reduce((sum, a) => sum + a.disbursed, 0);

  const getRemaining = (a: ElaasAccount) => {
    return a.approved + a.addTransfer - a.reduceTransfer - a.boundAmount - a.disbursed;
  };

  const totalRemaining = totalApproved + totalAdd - totalReduce - totalBound - totalDisbursed;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-stone-900 font-prompt border-l-4 border-emerald-600 pl-3">
            รายงานงบประมาณคงเหลือระบบบัญชี (e-LAAS)
          </h1>
          <p className="text-stone-500 text-xs mt-1">
            รายงานความเคลื่อนไหวงบพัฒนาท้องถิ่นและงบพัสดุในทะเบียน e-LAAS คลังท้องถิ่นจังหวัดขอนแก่น/ชัยภูมิ
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowTransferModal(true)}
            className="flex items-center gap-1 bg-amber-600 hover:bg-amber-700 text-white rounded-xl px-4 py-2 text-xs font-bold transition-all"
          >
            <ArrowLeftRight size={14} />
            โอนเปลี่ยนแปลงงบ
          </button>
          <button
            onClick={() => alert('ส่งออกรายงานยอดเงินงวดบัญชี e-LAAS สำเร็จ!')}
            className="flex items-center gap-1 bg-stone-900 hover:bg-stone-850 text-white rounded-xl px-4 py-2 text-xs font-black transition-all"
          >
            <Download size={14} />
            รายงานพิมพ์ PDF
          </button>
        </div>
      </div>

      {/* Summary Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-stone-200/60 bg-white p-5 space-y-1">
          <span className="text-[10px] font-black text-stone-500 font-prompt uppercase">งบประมาณอนุมัติ</span>
          <div className="font-mono text-lg font-black text-stone-900">{totalApproved.toLocaleString()}</div>
          <span className="text-[9px] text-stone-400">ตามข้อบัญญัติงบประมาณประจำปี</span>
        </div>
        <div className="rounded-2xl border border-stone-200/60 bg-white p-5 space-y-1">
          <span className="text-[10px] font-black text-stone-500 font-prompt uppercase">สุทธิโอนเพิ่ม/โอนลด</span>
          <div className="font-mono text-lg font-black text-amber-700">
            {((totalAdd - totalReduce) >= 0 ? '+' : '')}{(totalAdd - totalReduce).toLocaleString()}
          </div>
          <span className="text-[9px] text-stone-400">ปรับเพิ่ม {totalAdd.toLocaleString()} | ปรับลด {totalReduce.toLocaleString()}</span>
        </div>
        <div className="rounded-2xl border border-stone-200/60 bg-white p-5 space-y-1">
          <span className="text-[10px] font-black text-stone-500 font-prompt uppercase">ผูกพัน & เบิกจ่ายและ</span>
          <div className="font-mono text-lg font-black text-blue-800">
            {(totalBound + totalDisbursed).toLocaleString()}
          </div>
          <span className="text-[9px] text-stone-400">ผูกพัน {totalBound.toLocaleString()} | เบิกจ่าย {totalDisbursed.toLocaleString()}</span>
        </div>
        <div className="rounded-2xl border border-stone-200/60 bg-white p-5 space-y-1 bg-emerald-500/5 border-emerald-100">
          <span className="text-[10px] font-black text-emerald-800 font-prompt uppercase">งบฯ คงเหลือรวม (Balance)</span>
          <div className="font-mono text-xl font-black text-emerald-700">{totalRemaining.toLocaleString()}</div>
          <span className="text-[9px] text-stone-400">พร้อมดำเนินการเบิกจ่ายตามจริง</span>
        </div>
      </div>

      {/* Search Input bar */}
      <div className="flex gap-2 rounded-2xl bg-white p-3 border border-stone-200/60 shadow-xs max-w-md">
        <span className="text-stone-400 flex items-center pl-2">
          <Search size={16} />
        </span>
        <input
          type="text"
          placeholder="ค้นหาแผนงาน ประเภทรายจ่าย หรือคำค้น..."
          className="w-full text-xs font-bold outline-none border-none py-1 text-stone-850"
          value={filterText}
          onChange={e => setFilterText(e.target.value)}
        />
      </div>

      {/* Main Account details Table */}
      <div className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-stone-50 text-stone-600 font-bold border-b border-stone-200/80">
              <tr className="border-b border-stone-150">
                <th rowSpan={2} className="px-3 py-3.5 text-center w-12 border-r border-stone-150">ที่</th>
                <th rowSpan={2} className="px-3 py-3.5 border-r border-stone-150 w-32">แผนงานหลัก</th>
                <th rowSpan={2} className="px-3 py-3.5 border-r border-stone-150 w-28">งาน</th>
                <th rowSpan={2} className="px-3 py-3.5 border-r border-stone-150 w-36">ประเภทรายจ่าย / โครงการ</th>
                <th colSpan={6} className="py-2 text-center border-b border-stone-150 font-black">งบประมาณและเวลาเบิกจ่ายบัญชี (บาท)</th>
              </tr>
              <tr className="bg-stone-50/50">
                <th className="px-2 py-2 text-right text-stone-500 border-r border-stone-150 w-24">งบอนุมัติ</th>
                <th className="px-2 py-2 text-right text-stone-500 border-r border-stone-150 w-20">โอนเพิ่ม (+)</th>
                <th className="px-2 py-2 text-right text-stone-500 border-r border-stone-150 w-20">โอนลด (-)</th>
                <th className="px-2 py-2 text-right text-stone-500 border-r border-stone-150 w-20">ผูกพันสัญญา</th>
                <th className="px-2 py-2 text-right text-stone-500 border-r border-stone-150 w-24">เบิกจ่ายจริง</th>
                <th className="px-3 py-2 text-right text-emerald-700 bg-emerald-500/5 font-black w-28">งบประมาณคงเหลือ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 font-medium text-stone-600 text-[11px]">
              {filteredAccounts.length === 0 ? (
                <tr>
                  <td colSpan={10} className="px-6 py-12 text-center text-stone-400 font-bold">
                    📭 ไม่พบฐานบัญชีงบ e-LAAS ค้นหาใหม่
                  </td>
                </tr>
              ) : (
                filteredAccounts.map((a, i) => {
                  const rem = getRemaining(a);
                  return (
                    <tr key={a.id} className="hover:bg-stone-50/50 transition-colors">
                      <td className="px-3 py-3 text-center border-r border-stone-100 font-bold text-stone-400">{i + 1}</td>
                      <td className="px-3 py-3 border-r border-stone-100 text-stone-850 font-black font-prompt leading-tight">{a.planName}</td>
                      <td className="px-3 py-3 border-r border-stone-100 text-stone-600 font-bold">{a.workName}</td>
                      <td className="px-3 py-3 border-r border-stone-100 space-y-0.5">
                        <div className="text-stone-900 font-extrabold leading-tight">{a.expenseType}</div>
                        <div className="text-[9px] text-stone-400 leading-snug">{a.projectDescription}</div>
                      </td>
                      <td className="px-2 py-3 text-right font-mono border-r border-stone-100 text-stone-800">{a.approved.toLocaleString()}</td>
                      <td className="px-2 py-3 text-right font-mono border-r border-stone-100 text-stone-600">{a.addTransfer ? `+${a.addTransfer.toLocaleString()}` : '-'}</td>
                      <td className="px-2 py-3 text-right font-mono border-r border-stone-100 text-stone-600">{a.reduceTransfer ? `-${a.reduceTransfer.toLocaleString()}` : '-'}</td>
                      <td className="px-2 py-3 text-right font-mono border-r border-stone-100 text-stone-700">{a.boundAmount ? a.boundAmount.toLocaleString() : '-'}</td>
                      <td className="px-2 py-3 text-right font-mono border-r border-stone-100 text-[#c23616]">{a.disbursed.toLocaleString()}</td>
                      <td className="px-3 py-3 text-right font-mono font-black text-emerald-800 bg-emerald-500/3">{rem.toLocaleString()}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Transfer ledger Modal */}
      {showTransferModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-stone-900/60 backdrop-blur-sm p-4 animate-fade-in">
          <div className="w-full max-w-md rounded-3xl bg-white shadow-2xl overflow-hidden border border-stone-200">
            <div className="flex items-center justify-between border-b border-stone-100 px-8 py-5">
              <div>
                <h2 className="text-sm font-black text-stone-900 font-prompt">↔️ รายละเอียดโอนงบประมาณ (e-LAAS Ledger)</h2>
                <p className="text-stone-400 text-[10px] font-bold mt-0.5">การอนุมัติโอนเปลี่ยนแปลงข้อบัญญัติงบกลางจังหวัด/ตำบล</p>
              </div>
              <button onClick={() => setShowTransferModal(false)} className="text-stone-400 hover:text-stone-600 font-bold">✕</button>
            </div>
            <form onSubmit={handleTransfer} className="p-8 space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-stone-500">บัญชีต้นทาง (หักงบประมาณออก -)</label>
                <select
                  required
                  value={sourceId}
                  onChange={e => setSourceId(e.target.value)}
                  className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-bold outline-none"
                >
                  <option value="">-- เลือกบัญชีต้นทาง --</option>
                  {accounts.map(a => (
                    <option key={a.id} value={a.id}>
                      {a.expenseType} (คงเหลือ: {getRemaining(a).toLocaleString()} บาท)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-stone-500">บัญชีปลายทาง (โอนเพิ่มงบประมาณเข้าไป +)</label>
                <select
                  required
                  value={destId}
                  onChange={e => setDestId(e.target.value)}
                  className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-bold outline-none"
                >
                  <option value="">-- เลือกบัญชีปลายทาง --</option>
                  {accounts.map(a => (
                    <option key={a.id} value={a.id}>{a.expenseType}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-stone-500">จำนวนเงินที่ต้องการโอน (บาท)</label>
                <input
                  type="number"
                  required
                  min={1}
                  placeholder="จำนวนเงิน"
                  className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-mono font-bold outline-none"
                  value={transferAmount || ''}
                  onChange={e => setTransferAmount(Number(e.target.value))}
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setShowTransferModal(false)}
                  className="rounded-xl px-4 py-2 text-[10px] font-bold text-stone-500 hover:bg-stone-50"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-stone-900 hover:bg-stone-850 px-5 py-2 text-[10px] font-black text-white"
                >
                  บันทึกโอนเปลี่ยนแปลงงบ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
