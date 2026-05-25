import React, { useState, useEffect } from 'react';
import { ClipboardList, Plus, Search, Trash2, Edit3, X, Download, Save } from 'lucide-react';

interface Asset {
  id: string;
  planName: string;      // แผนงาน
  assetType: string;     // ประเภทครุภัณฑ์
  objective: string;     // วัตถุประสงค์
  target: string;        // เป้าหมาย
  b71: number;
  b72: number;
  b73: number;
  b74: number;
  b75: number;
  department: string;    // หน่วยรับผิดชอบหลัก
  purchaseType: string;  // ประเภทโครงการ (เช่น จัดซื้อตรง, ประมูล)
}

export default function AssetRegister() {
  const activeOrg = localStorage.getItem('sila_active_org') || 'sila';
  const [assets, setAssets] = useState<Asset[]>([]);
  const [filterPlan, setFilterPlan] = useState('');
  const [filterType, setFilterType] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  // Form states
  const [planName, setPlanName] = useState('แผนงานบริหารงานทั่วไป');
  const [assetType, setAssetType] = useState('ครุภัณฑ์สำนักงาน');
  const [objective, setObjective] = useState('');
  const [target, setTarget] = useState('');
  const [b71, setB71] = useState(0);
  const [b72, setB72] = useState(0);
  const [b73, setB73] = useState(0);
  const [b74, setB74] = useState(0);
  const [b75, setB75] = useState(0);
  const [department, setDepartment] = useState('กองคลัง');
  const [purchaseType, setPurchaseType] = useState('จัดซื้อโดยตรง');

  useEffect(() => {
    const key = `sila_assets_${activeOrg}`;
    const cached = localStorage.getItem(key);
    if (cached) {
      setAssets(JSON.parse(cached));
    } else {
      const initialAssets: Asset[] = activeOrg === 'sila' ? [
        {
          id: 'as_1',
          planName: 'แผนงานบริหารงานทั่วไป',
          assetType: 'ครุภัณฑ์คอมพิวเตอร์',
          objective: 'เพื่อใช้งานในระบบสารสนเทศและการบันทึกระเบียบท้องถิ่นแอปพลิเคชัน',
          target: 'เครื่องคอมพิวเตอร์แบบ All-in-One จำนวน 12 เครื่อง',
          b71: 240000, b72: 120000, b73: 0, b74: 0, b75: 0,
          department: 'กองคลัง',
          purchaseType: 'จัดซื้อสายตรง'
        },
        {
          id: 'as_2',
          planName: 'แผนงานการรักษาความสงบภายใน',
          assetType: 'ครุภัณฑ์ยานพาหนะและขนส่ง',
          objective: 'เพื่อใช้ในการลาดตระเวนช่วยเหลือและบรรเทาสาธารณภัยในเขตเมือง',
          target: 'รถบรรทุกน้ำดับเพลิง ขนาดความจุไม่น้อยกว่า 6,000 ลิตร จำนวน 1 คัน',
          b71: 2800000, b72: 0, b73: 0, b74: 0, b75: 0,
          department: 'สำนักปลัดเทศบาล',
          purchaseType: 'จัดซื้อสายตรง'
        },
        {
          id: 'as_3',
          planName: 'แผนงานอุตสาหกรรมและการโยธา',
          assetType: 'ครุภัณฑ์สำรวจ',
          objective: 'เพื่อใช้ในงานรังวัดจัดแบ่งเขตโครงการสร้างระบบระบายน้ำ',
          target: 'กล้องสำรวจระดับอัตโนมัติพร้อมชุดขาตั้งกล้อง จำนวน 2 ชุด',
          b71: 4800000, b72: 0, b73: 0, b74: 0, b75: 0,
          department: 'กองช่าง',
          purchaseType: 'จัดซื้อสายตรง'
        }
      ] : [
        {
          id: 'as_1',
          planName: 'แผนงานบริการงานทั่วไป',
          assetType: 'ครุภัณฑ์ยานพาหนะและขนส่ง',
          objective: 'เพื่อใช้ในการคมนาคมขนส่งเครื่องมือซ่อมบำรุงทางโยธาของอบจ.',
          target: 'รถยนต์บรรทุกดีเซลขับเคลื่อน 4 ล้อ จำนวน 2 คัน',
          b71: 1600000, b72: 0, b73: 0, b74: 0, b75: 0,
          department: 'กองช่าง',
          purchaseType: 'จัดซื้อสายตรง'
        },
        {
          id: 'as_2',
          planName: 'แผนงานสาธารณสุข',
          assetType: 'ครุภัณฑ์การแพทย์และอนามัย',
          objective: 'เพื่อติดตั้งให้กับโรงพยาบาลส่งเสริมสุขภาพระดับตำบลในอำเภอเฉลิมพระเกียรติ',
          target: 'เตียงผู้ป่วยระบบไฟฟ้าพร้อมเบาะลมป้องกันแผลกดทับ จำนวน 30 ชุด',
          b71: 900000, b72: 900000, b73: 900000, b74: 900000, b75: 900000,
          department: 'กองสาธารณสุข',
          purchaseType: 'จัดซื้อสายตรง'
        }
      ];
      setAssets(initialAssets);
      localStorage.setItem(key, JSON.stringify(initialAssets));
    }
  }, [activeOrg]);

  const handleCreateAsset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!objective || !target) {
      alert('กรุณากรอกข้อมูลเป้าหมายและวัตถุประสงค์');
      return;
    }
    const newAsset: Asset = {
      id: 'as_' + Date.now(),
      planName,
      assetType,
      objective,
      target,
      b71: Number(b71) || 0,
      b72: Number(b72) || 0,
      b73: Number(b73) || 0,
      b74: Number(b74) || 0,
      b75: Number(b75) || 0,
      department,
      purchaseType
    };

    const updated = [...assets, newAsset];
    setAssets(updated);
    localStorage.setItem(`sila_assets_${activeOrg}`, JSON.stringify(updated));
    setShowAddModal(false);
    
    // reset
    setObjective('');
    setTarget('');
    setB71(0); setB72(0); setB73(0); setB74(0); setB75(0);
    alert('บันทึกระเบียนบัญชีครุภัณฑ์ (แบบ ผ.03) เรียบร้อย!');
  };

  const handleDeleteAsset = (id: string) => {
    if (!confirm('ยืนยันลบระเบียนครุภัณฑ์ชิ้นนี้?')) return;
    const filtered = assets.filter(a => a.id !== id);
    setAssets(filtered);
    localStorage.setItem(`sila_assets_${activeOrg}`, JSON.stringify(filtered));
  };

  const filteredAssets = assets.filter(a => {
    const matchesPlan = !filterPlan || a.planName === filterPlan;
    const matchesType = !filterType || a.assetType === filterType;
    return matchesPlan && matchesType;
  });

  const totalSum5Years = filteredAssets.reduce((sum, a) => {
    return sum + (a.b71 + a.b72 + a.b73 + a.b74 + a.b75);
  }, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-stone-900 font-prompt border-l-4 border-amber-500 pl-3">
            บัญชีครุภัณฑ์และผลิตภัณฑ์จัดจ้าง (แบบ ผ.03)
          </h1>
          <p className="text-stone-500 text-xs mt-1">
            ระเบียบจัดเก็บข้อมูลครุภัณฑ์ อุปกรณ์เครื่องมือ ยานพาหนะ และพัสดุพึ่งลงทุนข้ามวัฏจักรประจำปีงบประมาณ
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => {
              alert('ส่งออกรายงานบัญชีครุภัณฑ์ (แบบ ผ.03) สำเร็จ มุ่งเน้นการส่งข้อมูลงบพัฒนาท้องถิ่นสากล!');
            }}
            className="flex items-center gap-1.5 rounded-xl bg-stone-100 border border-stone-200 px-4 py-2 text-xs font-bold text-stone-600 shadow-sm transition hover:bg-stone-200"
          >
            <Download size={14} />
            ส่งออกทะเบียน Excel (ผ.03)
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1 bg-stone-900 hover:bg-stone-850 text-white rounded-xl px-4 py-2 text-xs font-black transition-all"
          >
            <Plus size={14} />
            เพิ่มครุภัณฑ์ใหม่
          </button>
        </div>
      </div>

      {/* Filter panel */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 rounded-2xl bg-white p-3 border border-stone-200/50 shadow-xs">
        <div>
          <label className="block text-[10px] font-black text-stone-500 font-prompt uppercase">ตัวกรองแผนงาน</label>
          <select
            value={filterPlan}
            onChange={(e) => setFilterPlan(e.target.value)}
            className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50/50 py-1.5 text-xs font-bold outline-none"
          >
            <option value="">ทั้งหมดทุกแผนงาน</option>
            <option value="แผนงานบริหารงานทั่วไป">แผนงานบริหารงานทั่วไป</option>
            <option value="แผนงานการรักษาความสงบภายใน">แผนงานการรักษาความสงบภายใน</option>
            <option value="แผนงานอุตสาหกรรมและการโยธา">แผนงานอุตสาหกรรมและการโยธา</option>
            <option value="แผนงานสาธารณสุข">แผนงานสาธารณสุข</option>
          </select>
        </div>
        <div>
          <label className="block text-[10px] font-black text-stone-500 font-prompt uppercase">ตัวกรองประเภทครุภัณฑ์</label>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50/50 py-1.5 text-xs font-bold outline-none"
          >
            <option value="">ทั้งหมดทุกประเภทครุภัณฑ์</option>
            <option value="ครุภัณฑ์คอมพิวเตอร์">ครุภัณฑ์คอมพิวเตอร์</option>
            <option value="ครุภัณฑ์ยานพาหนะและขนส่ง">ครุภัณฑ์ยานพาหนะและขนส่ง</option>
            <option value="ครุภัณฑ์สำรวจ">ครุภัณฑ์สำรวจ</option>
            <option value="ครุภัณฑ์การแพทย์และอนามัย">ครุภัณฑ์การแพทย์และอนามัย</option>
          </select>
        </div>
      </div>

      {/* Main Table grid */}
      <div className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-[#1a2332] text-white font-bold text-center">
              <tr className="border-b border-stone-700">
                <th rowSpan={2} className="px-4 py-3.5 text-center w-12 border-r border-stone-700/50">ที่</th>
                <th rowSpan={2} className="px-4 py-3.5 text-left border-r border-stone-700/50 w-36">แผนงานหลัก</th>
                <th rowSpan={2} className="px-4 py-3.5 text-left border-r border-stone-700/50 w-32">ประเภทสัญญลักษณ์</th>
                <th rowSpan={2} className="px-4 py-3.5 text-left border-r border-stone-700/50 w-[240px]">วัตถุประสงค์ & เป้าหมาย</th>
                <th colSpan={5} className="py-2 border-b border-stone-700 border-r border-stone-700/50 font-black text-amber-300">ประมาณการจัดสรรงบประมาณสะสม (บาท)</th>
                <th rowSpan={2} className="px-4 py-3.5 text-right font-black text-emerald-400 border-r border-stone-700/50 w-32">งบรวม 5 ปี</th>
                <th rowSpan={2} className="px-4 py-3.5 text-center w-20">จัดการ</th>
              </tr>
              <tr className="bg-[#243144]">
                <th className="px-2 py-1.5 text-center text-[10px] text-stone-300 border-r border-stone-700/30">ปี 2571</th>
                <th className="px-2 py-1.5 text-center text-[10px] text-stone-300 border-r border-stone-700/30">ปี 2572</th>
                <th className="px-2 py-1.5 text-center text-[10px] text-stone-300 border-r border-stone-700/30">ปี 2573</th>
                <th className="px-2 py-1.5 text-center text-[10px] text-stone-300 border-r border-stone-700/30">ปี 2574</th>
                <th className="px-2 py-1.5 text-center text-[10px] text-stone-300 border-r border-stone-700/30">ปี 2575</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 font-medium text-stone-600">
              {filteredAssets.length === 0 ? (
                <tr>
                  <td colSpan={11} className="px-6 py-12 text-center text-stone-400 font-bold">
                    📭 ไม่พบรายการข้อมูลครุภัณฑ์ภายใต้เงื่อนไขดังกล่าว
                  </td>
                </tr>
              ) : (
                filteredAssets.map((a, i) => {
                  const lineSum = a.b71 + a.b72 + a.b73 + a.b74 + a.b75;
                  return (
                    <tr key={a.id} className="hover:bg-stone-50/50 transition-colors">
                      <td className="px-4 py-3 text-center border-r border-stone-100 font-bold text-stone-400">{i + 1}</td>
                      <td className="px-4 py-3 border-r border-stone-100 text-stone-850 font-black font-prompt text-[11px] leading-snug">{a.planName}</td>
                      <td className="px-4 py-3 border-r border-stone-100 text-stone-700 font-semibold">{a.assetType}</td>
                      <td className="px-4 py-3 border-r border-stone-100 space-y-1">
                        <div className="text-stone-900 font-extrabold leading-snug">{a.target}</div>
                        <div className="text-[10px] text-stone-400 leading-snug">วัตถุประสงค์: {a.objective}</div>
                        <div className="flex gap-2 text-[10px] font-bold text-stone-400">
                          <span>หน่วยงาน: <span className="text-stone-700">{a.department}</span></span>
                          <span>|</span>
                          <span>วิธีการ: <span className="text-amber-700">{a.purchaseType}</span></span>
                        </div>
                      </td>
                      <td className="px-2 py-3 text-right font-mono text-[11px] text-stone-700 border-r border-stone-100">{a.b71 ? a.b71.toLocaleString() : '-'}</td>
                      <td className="px-2 py-3 text-right font-mono text-[11px] text-stone-700 border-r border-stone-100">{a.b72 ? a.b72.toLocaleString() : '-'}</td>
                      <td className="px-2 py-3 text-right font-mono text-[11px] text-stone-700 border-r border-stone-100">{a.b73 ? a.b73.toLocaleString() : '-'}</td>
                      <td className="px-2 py-3 text-right font-mono text-[11px] text-stone-700 border-r border-stone-100">{a.b74 ? a.b74.toLocaleString() : '-'}</td>
                      <td className="px-2 py-3 text-right font-mono text-[11px] text-stone-700 border-r border-stone-100">{a.b75 ? a.b75.toLocaleString() : '-'}</td>
                      <td className="px-4 py-3 text-right font-mono font-black text-emerald-700 bg-emerald-500/2 border-r border-stone-100">{lineSum.toLocaleString()}</td>
                      <td className="px-4 py-3 text-center">
                        <button
                          onClick={() => handleDeleteAsset(a.id)}
                          className="text-red-500 hover:text-red-700 text-[10px] font-bold"
                        >
                          ลบสะสม
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="bg-stone-50 px-8 py-4 border-t border-stone-100 flex items-center justify-between text-xs font-black text-stone-700">
          <span>รวมยอดงบประมาณสะสมความต้องการจัดหาจัดสร้างครุภัณฑ์:</span>
          <span className="text-amber-800 font-mono text-sm">{totalSum5Years.toLocaleString()} บาท</span>
        </div>
      </div>

      {/* Add Asset Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-stone-900/60 backdrop-blur-sm p-4 animate-fade-in">
          <div className="w-full max-w-2xl rounded-3xl bg-white shadow-2xl overflow-hidden border border-stone-200">
            <div className="flex items-center justify-between border-b border-stone-100 px-8 py-5">
              <div>
                <h2 className="text-lg font-black text-stone-900 font-prompt">➕ บันทึกข้อมูลบัญชีครุภัณฑ์คัดสรร (ผ.03)</h2>
                <p className="text-stone-400 text-[10px] uppercase font-bold tracking-wider mt-0.5">แผนงานพัสดุและระเบียนครุภัณฑ์ อปท.</p>
              </div>
              <button onClick={() => setShowAddModal(false)} className="text-stone-400 hover:text-stone-600 transition-colors">
                <X size={22} />
              </button>
            </div>
            
            <form onSubmit={handleCreateAsset} className="p-8 space-y-4 max-h-[70vh] overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700">ระบุแผนงาน (Work Plan)</label>
                  <select
                    value={planName}
                    onChange={e => setPlanName(e.target.value)}
                    className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-bold outline-none"
                  >
                    <option value="แผนงานบริหารงานทั่วไป">แผนงานบริหารงานทั่วไป</option>
                    <option value="แผนงานการรักษาความสงบภายใน">แผนงานการรักษาความสงบภายใน</option>
                    <option value="แผนงานอุตสาหกรรมและการโยธา">แผนงานอุตสาหกรรมและการโยธา</option>
                    <option value="แผนงานสาธารณสุข">แผนงานสาธารณสุข</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700">ประเภทครุภัณฑ์</label>
                  <select
                    value={assetType}
                    onChange={e => setAssetType(e.target.value)}
                    className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-bold outline-none"
                  >
                    <option value="ครุภัณฑ์สำนักงาน">ครุภัณฑ์สำนักงาน</option>
                    <option value="ครุภัณฑ์คอมพิวเตอร์">ครุภัณฑ์คอมพิวเตอร์</option>
                    <option value="ครุภัณฑ์ยานพาหนะและขนส่ง">ครุภัณฑ์ยานพาหนะและขนส่ง</option>
                    <option value="ครุภัณฑ์สำรวจ">ครุภัณฑ์สำรวจ</option>
                    <option value="ครุภัณฑ์การแพทย์และอนามัย">ครุภัณฑ์การแพทย์และอนามัย</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700">วัตถุประสงค์ของการจัดซื้อจัดหา</label>
                <textarea
                  required
                  rows={2}
                  placeholder="เพื่อส่งเสริมความสะดวกในการทำงาน จัดเก็บเอกสารราชการอิเล็กทรอนิกส์..."
                  className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-2 text-xs outline-none"
                  value={objective}
                  onChange={e => setObjective(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 font-prompt">รายละเอียดเป้าหมาย (เป้าหมายผลผลิดเชิงปริมาณ)</label>
                <textarea
                  required
                  rows={2}
                  placeholder="เช่น เครื่องฟื้นคืนคลื่นระบบหัวใจสมองไฟฟ้าและชุดกู้ภัย จำนวน 12 ชุด..."
                  className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-2 text-xs outline-none"
                  value={target}
                  onChange={e => setTarget(e.target.value)}
                />
              </div>

              <div className="bg-amber-50/30 border border-amber-500/10 rounded-2xl p-4 space-y-4">
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-800 font-prompt block">💰 ประมาณการจัดสรรรายปี (2571 - 2575)</span>
                <div className="grid grid-cols-5 gap-2">
                  {[
                    { year: '2571', val: b71, set: setB71 },
                    { year: '2572', val: b72, set: setB72 },
                    { year: '2573', val: b73, set: setB73 },
                    { year: '2574', val: b74, set: setB74 },
                    { year: '2575', val: b75, set: setB75 }
                  ].map(y => (
                    <div key={y.year}>
                      <label className="block text-[9px] font-bold text-stone-500 text-center">ปี {y.year}</label>
                      <input
                        type="number"
                        className="mt-1 block w-full rounded-lg border border-stone-200 bg-white px-1.5 py-1 text-center text-xs outline-none focus:border-amber-400"
                        value={y.val || ''}
                        placeholder="0"
                        onChange={e => y.set(Number(e.target.value))}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700">สำนัก/ส่วนที่รับผิดชอบ</label>
                  <input
                    type="text"
                    className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-2 text-xs font-bold"
                    value={department}
                    onChange={e => setDepartment(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700">ประเภทระเบียนจัดจ้างสากล</label>
                  <select
                    value={purchaseType}
                    onChange={e => setPurchaseType(e.target.value)}
                    className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-bold outline-none"
                  >
                    <option value="จัดซื้อโดยตรง">จัดซื้อโดยตรง (Direct Purchase)</option>
                    <option value="วิธีประกวดราคาอิเล็กทรอนิกส์">วิธีประกวดราคาอิเล็กทรอนิกส์ (e-bidding)</option>
                    <option value="วิธีคัดเลือกเฉพาะเจาะจง">วิธีคัดเลือกเฉพาะเจาะจง (Selective Tender)</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="rounded-xl px-4 py-2 text-xs font-bold text-stone-500 hover:bg-stone-50"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-stone-900 hover:bg-stone-850 px-6 py-2 text-xs font-black text-white"
                >
                  บันทึกครุภัณฑ์ (ผ.03)
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
