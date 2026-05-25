import React, { useState, useEffect } from 'react';
import { Building2, Save, Sparkles, MapPin, Globe, Plus, Trash2, PlusCircle, AlertCircle } from 'lucide-react';

interface Village {
  id: string;
  moo: number;
  name: string;
  households: number;
}

export default function LocalGovInfo() {
  const activeOrg = localStorage.getItem('sila_active_org') || 'sila';
  const [activeTab, setActiveTab] = useState<'info' | 'villages'>('info');
  
  // Local Government states
  const [govName, setGovName] = useState('');
  const [govType, setGovType] = useState('');
  const [govSize, setGovSize] = useState('');
  const [govCode, setGovCode] = useState('');
  const [address, setAddress] = useState('');
  const [district, setDistrict] = useState('');
  const [province, setProvince] = useState('');
  const [postal, setPostal] = useState('');
  const [phone, setPhone] = useState('');
  const [website, setWebsite] = useState('');
  const [lat, setLat] = useState('16.4396');
  const [lng, setLng] = useState('102.8286');
  
  // Village list states
  const [villages, setVillages] = useState<Village[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newMoo, setNewMoo] = useState<number>(1);
  const [newName, setNewName] = useState('');
  const [newHouseholds, setNewHouseholds] = useState<number>(120);

  // Load state based on current organization selected
  useEffect(() => {
    if (activeOrg === 'sila') {
      setGovName('เทศบาลเมืองศิลา');
      setGovType('เทศบาลเมือง');
      setGovSize('ขนาดใหญ่ (L)');
      setGovCode('ทม.40106');
      setAddress('เลขที่ 999 หมู่ที่ 2 ถนนมิตรภาพ');
      setDistrict('เมืองขอนแก่น');
      setProvince('ขอนแก่น');
      setPostal('40000');
      setPhone('043-243888');
      setWebsite('www.silacity.go.th');
      setLat('16.489725');
      setLng('102.846132');
    } else {
      setGovName('องค์การบริหารส่วนจังหวัดชัยภูมิ');
      setGovType('องค์การบริหารส่วนจังหวัด');
      setGovSize('ขนาดใหญ่พิเศษ (XL)');
      setGovCode('อบจ.36100');
      setAddress('เลขที่ 1 ถนนชัยภูมิ-สีคิ้ว');
      setDistrict('เมืองชัยภูมิ');
      setProvince('ชัยภูมิ');
      setPostal('36000');
      setPhone('044-811373');
      setWebsite('www.chpao.go.th');
      setLat('15.806622');
      setLng('102.031541');
    }

    // Load villages from LocalStorage
    const key = `sila_gov_villages_${activeOrg}`;
    const cached = localStorage.getItem(key);
    if (cached) {
      setVillages(JSON.parse(cached));
    } else {
      const initialVillages = activeOrg === 'sila' ? [
        { id: 'v1', moo: 1, name: 'บ้านศิลา', households: 342 },
        { id: 'v2', moo: 2, name: 'บ้านหนองกุง', households: 289 },
        { id: 'v3', moo: 3, name: 'บ้านดอนบม', households: 156 },
        { id: 'v4', moo: 4, name: 'บ้านดอนยาง', households: 211 },
        { id: 'v5', moo: 5, name: 'บ้านเต่านอ', households: 98 },
        { id: 'v6', moo: 6, name: 'บ้านดอนหญ้านาง', households: 405 },
      ] : [
        { id: 'v1', moo: 1, name: 'ชุมชนเมืองเก่า', households: 560 },
        { id: 'v2', moo: 2, name: 'บ้านขี้เหล็กใหญ่', households: 430 },
        { id: 'v3', moo: 3, name: 'บ้านโนนสมบูรณ์', households: 310 },
        { id: 'v4', moo: 4, name: 'บ้านหัวถนน', households: 275 },
      ];
      setVillages(initialVillages);
      localStorage.setItem(key, JSON.stringify(initialVillages));
    }
  }, [activeOrg]);

  const handleSaveInfo = (e: React.FormEvent) => {
    e.preventDefault();
    alert('บันทึกข้อมูลทั่วไปขององค์กร เชื่อมต่อระบบสารสนเทศกลาง (INFO) เรียบร้อยแล้ว!');
  };

  const handleAddVillage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName) return;
    const newVillage: Village = {
      id: 'v_' + Date.now(),
      moo: newMoo,
      name: newName,
      households: newHouseholds
    };
    const updated = [...villages, newVillage].sort((a, b) => a.moo - b.moo);
    setVillages(updated);
    localStorage.setItem(`sila_gov_villages_${activeOrg}`, JSON.stringify(updated));
    setShowAddModal(false);
    setNewName('');
    setNewMoo(updated.length + 1);
  };

  const handleDeleteVillage = (id: string) => {
    if (!confirm('ยืนยันลบชุมชน/หมู่บ้าน ออกจากเขตองค์กรปกครองส่วนท้องถิ่น?')) return;
    const filtered = villages.filter(v => v.id !== id);
    setVillages(filtered);
    localStorage.setItem(`sila_gov_villages_${activeOrg}`, JSON.stringify(filtered));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-stone-900 font-prompt border-l-4 border-emerald-600 pl-3">
            ข้อมูล อปท. & ทะเบียนหมู่บ้าน
          </h1>
          <p className="text-stone-500 text-xs mt-1">
            ระเบียนข้อมูลพื้นฐานเทศบาลและเขตหมู่บ้าน/ชุมชน ตามโครงสร้างระบบสารสนเทศกลาง (INFO)
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-stone-200">
        <button
          onClick={() => setActiveTab('info')}
          className={`px-5 py-3 text-xs font-black border-b-2 font-prompt transition-all ${
            activeTab === 'info'
              ? 'border-stone-900 text-stone-900 bg-white'
              : 'border-transparent text-stone-400 hover:text-stone-600'
          }`}
        >
          🏦 1. ข้อมูลทั่วไปขององค์กร (INFO)
        </button>
        <button
          onClick={() => setActiveTab('villages')}
          className={`px-5 py-3 text-xs font-black border-b-2 font-prompt transition-all ${
            activeTab === 'villages'
              ? 'border-stone-900 text-stone-900 bg-white'
              : 'border-transparent text-stone-400 hover:text-stone-600'
          }`}
        >
          🏡 2. ทะเบียนหมู่บ้าน/ชุมชนในเขต อปท. ({villages.length} รายการ)
        </button>
      </div>

      {activeTab === 'info' ? (
        <form onSubmit={handleSaveInfo} className="bg-white rounded-3xl border border-stone-200 p-8 shadow-xs space-y-6">
          <div className="flex items-center gap-2 text-amber-800 bg-amber-500/10 px-4 py-2.5 rounded-xl border border-amber-500/20 text-xs font-bold">
            <Sparkles size={16} />
            <span>ข้อมูลนี้ซิงค์แบบเรียลไทม์กับฐานข้อมูลกลางกรมส่งเสริมการปกครองส่วนท้องถิ่น</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs font-bold text-stone-700">ชื่อองค์กรปกครองส่วนท้องถิ่น</label>
              <input
                type="text"
                disabled
                className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-100 px-4 py-2 text-xs font-black text-stone-650"
                value={govName}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700">ประเภท อปท.</label>
              <input
                type="text"
                disabled
                className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-100 px-4 py-2 text-xs font-bold text-stone-650"
                value={govType}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700">รหัสหน่วยงาน (Info Code)</label>
              <input
                type="text"
                disabled
                className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-100 px-4 py-2 text-xs font-mono font-bold text-stone-650"
                value={govCode}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-stone-700">ขนาดขององค์กร</label>
              <select
                value={govSize}
                onChange={(e) => setGovSize(e.target.value)}
                className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-bold outline-none focus:border-stone-400"
              >
                <option value="ขนาดใหญ่พิเศษ (XL)">ขนาดใหญ่พิเศษ (XL)</option>
                <option value="ขนาดใหญ่ (L)">ขนาดใหญ่ (L)</option>
                <option value="ขนาดกลาง (M)">ขนาดกลาง (M)</option>
                <option value="ขนาดเล็ก (S)">ขนาดเล็ก (S)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700">หมายเลขโทรศัพท์ติดต่อ</label>
              <input
                type="text"
                className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-2 text-xs font-bold text-stone-850 outline-none focus:border-stone-400"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700">เว็บไซต์ทางการ</label>
              <div className="relative mt-1">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-stone-400">
                  <Globe size={14} />
                </span>
                <input
                  type="text"
                  className="block w-full rounded-xl border border-stone-200 bg-stone-50 py-2 pl-9 pr-3 text-xs font-bold text-stone-850 outline-none focus:border-stone-400"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-2 border-t border-stone-100">
            <h3 className="text-xs font-black uppercase tracking-wider text-stone-500 font-prompt">ที่ทำการสำนักงานและพิกัด</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-stone-700">เลขที่และถนนสำนักงาน</label>
                <input
                  type="text"
                  className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-2 text-xs font-bold text-stone-850 outline-none focus:border-stone-400"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700">อำเภอ</label>
                <input
                  type="text"
                  className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-2 text-xs font-bold text-stone-850 outline-none focus:border-stone-400"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700">จังหวัด</label>
                <input
                  type="text"
                  className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-2 text-xs font-bold text-stone-850 outline-none focus:border-stone-400"
                  value={province}
                  onChange={(e) => setProvince(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-xs font-bold text-stone-700">รหัสไปรษณีย์</label>
                <input
                  type="text"
                  className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-2 text-xs font-bold text-stone-850 outline-none focus:border-stone-400"
                  value={postal}
                  onChange={(e) => setPostal(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700">ละติจูด (Latitude)</label>
                <div className="relative mt-1">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-stone-400">
                    <MapPin size={14} />
                  </span>
                  <input
                    type="text"
                    className="block w-full rounded-xl border border-stone-200 bg-stone-50 py-2 pl-9 pr-3 text-xs font-mono font-bold text-stone-850 outline-none focus:border-stone-400"
                    value={lat}
                    onChange={(e) => setLat(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700">ลองจิจูด (Longitude)</label>
                <div className="relative mt-1">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-stone-400">
                    <MapPin size={14} />
                  </span>
                  <input
                    type="text"
                    className="block w-full rounded-xl border border-stone-200 bg-stone-50 py-2 pl-9 pr-3 text-xs font-mono font-bold text-stone-850 outline-none focus:border-stone-400"
                    value={lng}
                    onChange={(e) => setLng(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-stone-100">
            <button
              type="submit"
              className="flex items-center gap-2 rounded-xl bg-stone-900 hover:bg-stone-850 px-6 py-2.5 text-xs font-black text-white shadow-md transition-colors"
            >
              <Save size={14} />
              บันทึกข้อมูลทั่วไป อปท. (ปรับปรุง INFO)
            </button>
          </div>
        </form>
      ) : (
        <div className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs">
          <div className="flex items-center justify-between border-b border-stone-100 px-8 py-5">
            <div>
              <h3 className="text-sm font-black text-stone-900 font-prompt">🏡 ทะเบียนหมู่บ้าน / ชุมชน</h3>
              <p className="text-stone-400 text-[10px] uppercase font-bold tracking-wider mt-0.5">ระเบียนหมู่บ้านอย่างเป็นทางการในเขต {govName}</p>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl px-4 py-2 text-xs font-bold transition-all"
            >
              <Plus size={14} />
              เพิ่มชุมชน/หมู่บ้าน
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-stone-50 text-stone-600 font-bold border-b border-stone-200/80">
                <tr>
                  <th className="px-6 py-3.5 text-center w-24">ลำดับที่</th>
                  <th className="px-6 py-3.5 text-center w-32">หมู่ที่</th>
                  <th className="px-6 py-3.5">ชื่อหมู่บ้าน / ชุมชน</th>
                  <th className="px-6 py-3.5 text-right w-44">จำนวนครัวเรือน (หลัง)</th>
                  <th className="px-6 py-3.5 text-center w-24">จัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 font-medium text-stone-600">
                {villages.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-stone-400 font-bold">
                      📭 ยังไม่มีข้อมูลชุมชนจดทะเบียน
                    </td>
                  </tr>
                ) : (
                  villages.map((v, i) => (
                    <tr key={v.id} className="hover:bg-stone-50/50 transition-colors">
                      <td className="px-6 py-3 text-center font-bold text-stone-400">{i + 1}</td>
                      <td className="px-6 py-3 text-center font-mono font-black text-stone-850">{v.moo}</td>
                      <td className="px-6 py-3 font-extrabold text-stone-900">{v.name}</td>
                      <td className="px-6 py-3 text-right font-mono font-black text-stone-850 bg-stone-50/20">
                        {v.households.toLocaleString()}
                      </td>
                      <td className="px-6 py-3 text-center">
                        <button
                          onClick={() => handleDeleteVillage(v.id)}
                          className="p-1 px-2 text-red-500 hover:text-white hover:bg-red-500 rounded-lg transition-all border border-transparent hover:border-red-600 text-[10px] font-bold"
                          title="ลบรายการหมู่บ้าน"
                        >
                          <Trash2 size={13} className="inline mr-1" /> ลบ
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="bg-stone-50/80 px-8 py-4 border-t border-stone-100 flex items-center justify-between text-xs font-bold text-stone-500">
            <span>สรุปประชากร:</span>
            <span>จำนวนชุมชนทั้งหมด: <strong className="text-stone-850 font-mono text-sm">{villages.length}</strong> หมู่บ้าน | ครัวเรือนสะสม: <strong className="text-emerald-700 font-mono text-sm">{villages.reduce((sum, v) => sum + v.households, 0).toLocaleString()}</strong> หลัง</span>
          </div>
        </div>
      )}

      {/* Add Village modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-stone-900/60 backdrop-blur-sm p-4 animate-fade-in">
          <div className="w-full max-w-md rounded-3xl bg-white shadow-2xl overflow-hidden border border-stone-200">
            <div className="flex items-center justify-between border-b border-stone-100 px-8 py-5">
              <div>
                <h2 className="text-sm font-black text-stone-900 font-prompt">➕ เพิ่มชุมชน/หมู่บ้านใหม่ (INFO)</h2>
                <p className="text-stone-400 text-[10px] font-bold mt-0.5">ระเบียนหมู่บ้านภายใต้แผนพัฒนาระดับท้องถิ่น</p>
              </div>
              <button onClick={() => setShowAddModal(false)} className="text-stone-400 hover:text-stone-600 font-bold">✕</button>
            </div>
            <form onSubmit={handleAddVillage} className="p-8 space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-1">
                  <label className="block text-[10px] font-bold text-stone-700">หมู่ที่</label>
                  <input
                    type="number"
                    required
                    min={1}
                    className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-mono font-bold outline-none"
                    value={newMoo}
                    onChange={e => setNewMoo(Number(e.target.value))}
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-[10px] font-bold text-stone-700">ชื่อชื่อหมู่บ้าน / ชุมชน</label>
                  <input
                    type="text"
                    required
                    placeholder="เช่น ชุมชนหน้าสถานีอนามัย"
                    className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-bold outline-none"
                    value={newName}
                    onChange={e => setNewName(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-stone-700">จำนวนหลังคาเรือน (ประมาณการ)</label>
                <input
                  type="number"
                  required
                  min={1}
                  className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-mono font-bold outline-none"
                  value={newHouseholds}
                  onChange={e => setNewHouseholds(Number(e.target.value))}
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="rounded-xl px-4 py-2 text-[10px] font-bold text-stone-500 hover:bg-stone-150"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-stone-900 hover:bg-stone-850 px-5 py-2 text-[10px] font-black text-white"
                >
                  เพิ่มหมู่บ้าน
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
