import React, { useState, useEffect } from 'react';
import { KeyRound, ShieldAlert, Sparkles, Smartphone, Award, ClipboardCheck, ArrowRight, CheckCircle2, User, Key, HelpCircle } from 'lucide-react';
import { BackendService } from '../services/backendService';
import { UserProfile } from '../types';

interface SsoSystem {
  id: string;
  name: string;
  title: string;
  desc: string;
  status: 'active' | 'inactive' | 'pending';
}

export default function SsoAuthManager() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [activeTab, setActiveTab] = useState<'profile' | 'systems' | 'guide'>('profile');
  const [ssoSystems, setSsoSystems] = useState<SsoSystem[]>([]);
  const [requestSystemModal, setRequestSystemModal] = useState(false);
  const [targetSystemName, setTargetSystemName] = useState('EPLAN (DEV)');
  
  // ThaiD registration step tracker for interactive guidelines (representing slides 11-16)
  const [guideStep, setGuideStep] = useState(1);

  useEffect(() => {
    const currentUser = BackendService.getCurrentUser();
    setUser(currentUser);

    // Load SSO permissions
    const key = `sila_sso_systems`;
    const cached = localStorage.getItem(key);
    if (cached) {
      setSsoSystems(JSON.parse(cached));
    } else {
      const initialSystems: SsoSystem[] = [
        { id: '1', name: 'INFO', title: 'ระบบข้อมูลกลางองค์กรปกครองส่วนท้องถิ่น', desc: 'ฐานข้อมูลสารสนเทศพื้นฐานและพิกัดสำนักงาน อปท. ทั่วประเทศ', status: 'active' },
        { id: '2', name: 'LHR', title: 'ระบบข้อมูลบุคลากรท้องถิ่นแห่งชาติ', desc: 'ข้อมูลตำแหน่งพนักงานเทศบาล, ข้าราชการส่วนตำบล และอัตรากำลังพล', status: 'active' },
        { id: '3', name: 'LSV', title: 'ระบบสารสนเทศในการให้บริการประชาชน', desc: 'เครื่องมือประเมินความพึงพอใจการให้บริการประชาชนระดับท้องถิ่น', status: 'active' },
        { id: '4', name: 'EPLAN (DEV)', title: 'ระบบสารสนเทศเพื่อการวางแผนงบประมาณ (e-Plan)', desc: 'ระบบกรอกระเบียบ ผ.01, ผ.02, ผ.03 และแผนปีงวดประจำเดือนหลัก', status: 'inactive' },
        { id: '5', name: 'SOLA UAT', title: 'ระบบคำขอของบประมาณส่วนกลาง', desc: 'ระบบยื่นประมูลงานและสัญญากับกรมส่งเสริมการปกครองส่วนท้องถิ่น', status: 'inactive' },
      ];
      setSsoSystems(initialSystems);
      localStorage.setItem(key, JSON.stringify(initialSystems));
    }
  }, []);

  const handleRequestSystem = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = ssoSystems.map(sys => {
      if (sys.name === targetSystemName) {
        return { ...sys, status: 'pending' as const };
      }
      return sys;
    });
    setSsoSystems(updated);
    localStorage.setItem('sila_sso_systems', JSON.stringify(updated));
    setRequestSystemModal(false);
    alert('ส่งคำขอสิทธิ์เข้าใช้งานระบบ DLA SSO ไปแล้ว! กรุณารอผู้ดูแลระบบ (Admin SSO) ตรวจสอบเอกสารอนุมัติ');
  };

  const handleManualEditProfile = () => {
    alert('ระบบทำการตรวจทานใบสูจิคอมพิวเตอร์... สามารถยื่นคำขอแก้ไขข้อมูลสังกัดไปยังผู้ดูแลระบบได้!');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-stone-900 font-prompt border-l-4 border-emerald-600 pl-3">
            ประตู้ระบบความปลอดภัย DLA-SSO
          </h1>
          <p className="text-stone-500 text-xs mt-1">
            เชื่อมพาสปอร์ตดิจิทัล Single Sign-On เข้าสู่ระบบสารสนเทศกรมส่งเสริมการปกครองส่วนท้องถิ่น
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-stone-200">
        <button
          onClick={() => setActiveTab('profile')}
          className={`px-5 py-3 text-xs font-black border-b-2 font-prompt transition-all ${
            activeTab === 'profile'
              ? 'border-stone-900 text-stone-900 bg-white'
              : 'border-transparent text-stone-400 hover:text-stone-600'
          }`}
        >
          👤 1. ข้อมูลสังกัดผู้ใช้ SSO Profile
        </button>
        <button
          onClick={() => setActiveTab('systems')}
          className={`px-5 py-3 text-xs font-black border-b-2 font-prompt transition-all ${
            activeTab === 'systems'
              ? 'border-stone-900 text-stone-900 bg-white'
              : 'border-transparent text-stone-400 hover:text-stone-600'
          }`}
        >
          🔐 2. ระบบที่ได้รับสิทธิ์เชื่อมต่อสากล ({ssoSystems.filter(s => s.status === 'active').length} ระบบ)
        </button>
        <button
          onClick={() => setActiveTab('guide')}
          className={`px-5 py-3 text-xs font-black border-b-2 font-prompt transition-all ${
            activeTab === 'guide'
              ? 'border-stone-900 text-stone-900 bg-white'
              : 'border-transparent text-stone-400 hover:text-stone-600'
          }`}
        >
          📖 3. คู่มือยืนยันตัวตนด้วยบัตร และ ThaID
        </button>
      </div>

      {activeTab === 'profile' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-3xl border border-stone-200 p-8 shadow-xs space-y-6">
              <div className="flex justify-between items-center border-b border-stone-100 pb-4">
                <div>
                  <h3 className="text-sm font-black text-stone-900 font-prompt">🛡️ สรุปบัญชีผู้ใช้งานระเบียน</h3>
                  <p className="text-stone-400 text-[10px] font-bold">ข้อมูลสังกัดและสถานะที่ได้รับการอนุมัติ</p>
                </div>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black px-3 py-1 rounded-full border border-emerald-200">
                  ● ยืนยันผ่าน SSO เรียบร้อยแล้ว
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-bold text-stone-500">ชื่อ-นามสกุล</label>
                  <input
                    type="text"
                    disabled
                    className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-100/60 px-4 py-2 text-xs font-black text-stone-850"
                    value={user?.displayName || 'นายสมชาย ดิจิทัล'}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-stone-500">บทบาทระบบแบบผสมผสาน</label>
                  <input
                    type="text"
                    disabled
                    className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-100/60 px-4 py-2 text-xs font-bold text-stone-850 capitalize"
                    value={user?.role || 'admin'}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-stone-500">สังกัด อปท. ปัจจุบัน</label>
                  <input
                    type="text"
                    disabled
                    className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-100/60 px-4 py-2 text-xs font-bold text-stone-850"
                    value={user?.department || 'กองยุทธศาสตร์และงบประมาณ'}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-stone-500">ตำแหน่งงานทางการ</label>
                  <input
                    type="text"
                    disabled
                    className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-100/60 px-4 py-2 text-xs font-bold text-stone-850"
                    value={user?.position || 'ผอ.กองวิเคราะห์แผน'}
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                <span className="text-[10px] text-stone-400 font-bold">หากข้อมูลสังกัดไม่ถูกต้อง ปรับปรุงได้ที่สำนักบุคลากร อปท. (LHR)</span>
                <button
                  onClick={handleManualEditProfile}
                  className="rounded-xl border border-stone-200 hover:bg-stone-50 text-stone-750 px-4 py-2 text-[10px] font-black tracking-wide"
                >
                  ขอแก้ไขข้อมูลสังกัด
                </button>
              </div>
            </div>
          </div>

          {/* Quick SSO status widgets */}
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-gradient-to-br from-emerald-900 to-stone-900 text-white rounded-3xl p-6 shadow-md space-y-4">
              <div className="flex items-center justify-between">
                <Smartphone size={24} className="text-emerald-400" />
                <span className="bg-white/10 text-white border border-white/20 text-[9px] px-2 py-0.5 rounded-full font-bold">
                  ThaID Verified
                </span>
              </div>
              <div>
                <h4 className="text-xs font-black font-prompt text-emerald-400">ระเบียนบัตรพิสูจน์ตัวตน</h4>
                <p className="text-[10px] text-stone-300 mt-1 leading-normal">
                  บัญชีของท่านได้รับการเชื่อมโยงและผ่านการสแกนใบหน้าตรวจสอบตัวตนผ่านทางกรมการปกครองด้วยระบบจำลองเรียบร้อยแล้ว
                </p>
              </div>
              <div className="border-t border-white/5 pt-3 flex items-center justify-between text-[10px] font-bold text-stone-300">
                <span>ความมั่นคงรหัสผ่าน:</span>
                <span className="text-emerald-400">แข็งแกร่งสูงสุด (AES-256)</span>
              </div>
            </div>
          </div>
        </div>
      ) : activeTab === 'systems' ? (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black uppercase text-stone-500 tracking-wider font-prompt">รายชื่อระบบพึ่งพาและการเข้าถึงสิทธิ์</h3>
            <button
              onClick={() => setRequestSystemModal(true)}
              className="px-4 py-2 bg-stone-900 text-white hover:bg-stone-850 rounded-xl text-xs font-black transition-all"
            >
              ➕ ยื่นสิทธิ์เพิ่มระบบความปลอดภัย
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ssoSystems.map(sys => {
              const isActive = sys.status === 'active';
              const isPending = sys.status === 'pending';
              return (
                <div key={sys.id} className="bg-white rounded-3xl border border-stone-200 p-6 flex flex-col justify-between shadow-xs hover:border-stone-300 transition gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="bg-stone-100 text-stone-800 text-[10px] font-mono font-black px-2.5 py-0.5 rounded-lg border border-stone-200">
                        {sys.name}
                      </span>
                      {isActive ? (
                        <span className="text-emerald-600 text-[10px] font-black">● ใช้งานได้</span>
                      ) : isPending ? (
                        <span className="text-amber-600 text-[10px] font-black">● รออนุมัติพัสดุ</span>
                      ) : (
                        <span className="text-stone-400 text-[10px] font-bold">● ยังไม่ได้ขอสิทธิ์</span>
                      )}
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-xs font-black text-stone-900 font-prompt leading-snug">{sys.title}</h4>
                      <p className="text-stone-400 text-[10px] leading-relaxed font-medium">{sys.desc}</p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-stone-150 flex items-center justify-between text-[10px] font-bold">
                    <span className="text-stone-400">สถานะ API:</span>
                    {isActive ? (
                      <span className="text-emerald-700">เชื่อมต่อแล้ว (Connected)</span>
                    ) : isPending ? (
                      <span className="text-amber-700">กำลังตรวจความมสอดคล้อง...</span>
                    ) : (
                      <span className="text-stone-400">ไม่ได้เชื่อมต่อ</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Sso guide tab (slides 11-16) */
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-stone-200 p-8 shadow-xs">
            <h3 className="text-sm font-black text-stone-900 font-prompt border-b border-stone-100 pb-3">
              📖 คู่มือความบันทึกและการรับสิทธิ์ผู้ใช้ Single Sign-On (ThaiD SSO)
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-5">
              <div className="md:col-span-1 space-y-2 border-r border-stone-150 pr-4">
                {[
                  { step: 1, label: '1. สมัครทะเบียน ThaID' },
                  { step: 2, label: '2. ยืนยันตัวตนเจ้าหน้าที' },
                  { step: 3, label: '3. กรอกรหัสคุณสมบัติ' },
                  { step: 4, label: '4. แนบใบสั่งแต่งตั้ง อปท.' },
                  { step: 5, label: '5. ได้รหัสอนุมัติผ่าน Email' }
                ].map(s => (
                  <button
                    key={s.step}
                    onClick={() => setGuideStep(s.step)}
                    className={`w-full text-left rounded-xl px-4 py-2.5 text-xs font-bold transition-all flex items-center gap-2 ${
                      guideStep === s.step
                        ? 'bg-stone-950 text-white'
                        : 'text-stone-500 hover:bg-stone-50'
                    }`}
                  >
                    <span className={`h-5 w-5 rounded-full flex items-center justify-center text-[10px] font-mono font-black ${
                      guideStep === s.step ? 'bg-emerald-500 text-white' : 'bg-stone-200 text-stone-700'
                    }`}>{s.step}</span>
                    <span>{s.label}</span>
                  </button>
                ))}
              </div>

              <div className="md:col-span-3 space-y-4 pl-2">
                {guideStep === 1 && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-black text-stone-900 font-prompt">ขั้นตอนที่ 1: การลงทะเบียนด้วยตนเองผ่านมือถือ (ThaID)</h4>
                    <p className="text-xs text-stone-500 leading-relaxed font-semibold">
                      ดาวน์โหลดแอปพลิเคชัน <strong className="text-stone-850">ThaID</strong> จาก Google Play หรือ App Store ถ่ายรูปหน้าบัตรประชานชน ยืนยันสลับตัวตน และสแกนสัดส่วนใบหน้าเพื่อสร้างระบบกุญแจตรวจสอบความมั่นใจขั้นแรก
                    </p>
                    <div className="rounded-2xl bg-stone-50 border border-stone-100 p-4 font-mono text-[10px] text-stone-400 space-y-1">
                      <div>แอปพลิเคชัน: ThaID (by กรมการปกครอง)</div>
                      <div>พอร์ตยืนตัวตน: Secure OpenID Connect Endpoint (SSO)</div>
                    </div>
                  </div>
                )}
                {guideStep === 2 && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-black text-stone-900 font-prompt">ขั้นตอนที่ 2: ดำเนินการยืนตัวตนเจ้าหน้าที่ และสังกัด</h4>
                    <p className="text-xs text-stone-500 leading-relaxed font-semibold">
                      เลือกหัวข้อ "ลงทะเบียนด้วยผ่านทางเจ้าหน้าที่" หรือ สแกนพิกัด QR code สังกัด เพื่อผูกประวัติข้อมูลให้ตรงกับสำนักงาน เทศบาลเมืองศิลา หรือ องค์การบริหารส่วนจังหวัดชัยภูมิ ของท่าน
                    </p>
                  </div>
                )}
                {guideStep === 3 && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-black text-stone-900 font-prompt">ขั้นตอนที่ 3: กรอกรายละเอียดส่วนตัวใน ฟอร์มระเบียน</h4>
                    <p className="text-xs text-stone-500 leading-relaxed font-semibold">
                      เข้าใช้งานระบบ Single Sign-On กรอกเลขประจำตัวประชาชน 13 หลัก, ตรวจทานรายชื่อใน LHR (ข้าราชการท้องถิ่น), เลือกสังกัดกอง/ฝ่าย (เช่น กองช่าง, กองยุทธศาสตร์) ตัวตนจะถูกล็อกตามรหัสและระดับสังกัด
                    </p>
                  </div>
                )}
                {guideStep === 4 && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-black text-stone-900 font-prompt">ขั้นตอนที่ 4: แนบคำสั่งแต่งตั้งปฏิบัติหน้าที่ (PDF)</h4>
                    <p className="text-xs text-stone-500 leading-relaxed font-semibold">
                      แนบไฟล์คำสั่งแต่งตั้งการปฏิบัติหน้าที่สัญญาจ้าง หรือสำเนาบัตรข้าราชการ/พนักงานเทศบาล เป็นไฟล์ PDF เพื่อให้ Admin ระบบ DLA ส่วนกลาง ทำหน้าที่อนุมัติผ่านใบอนุญาตทางสารสนเทศ (e-LAAS / e-Plan)
                    </p>
                  </div>
                )}
                {guideStep === 5 && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-black text-stone-900 font-prompt">ขั้นตอนที่ 5: รับอีเมลยืนยันสิทธิ์สำเร็จ พร้อมรหัสผ่าน</h4>
                    <p className="text-xs text-stone-500 leading-relaxed font-semibold">
                      เมื่อผู้ดูแลระเบียน SSO ของหน่วยงานอนุมัติเรียบร้อย ระบบอัตโนมัติจะนำส่งอีเมลรหัสผ่านในการเข้าสู่แผงควบคุมหลัก (e-Plan / e-LAAS) ตรงไปยัง Mail Box ของท่านพร้อมระเบียบคู่มือการใช้งาน
                    </p>
                    <div className="flex items-center gap-2 text-emerald-800 bg-emerald-500/10 px-4 py-2.5 rounded-xl border border-emerald-500/15 text-[10px] font-black">
                      <CheckCircle2 size={16} />
                      <span>ข้อควรระวัง: กรุณาใช้อีเมลทางการของเทศบาลหรือหน่วยงาน ซึ่งสามารถเปิดอ่านและรับลิงก์อนุมัติได้จริง</span>
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t border-stone-100 flex justify-between items-center text-xs font-bold text-stone-400">
                  <span>เลื่อนคู่มือศึกษา: {guideStep} / 5</span>
                  <button
                    onClick={() => setGuideStep(prev => prev === 5 ? 1 : prev + 1)}
                    className="flex items-center gap-1.5 bg-stone-900 text-white rounded-lg px-3 py-1.5 text-[10px] font-black"
                  >
                    ขั้นตอนถัดไป
                    <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Request System Modal */}
      {requestSystemModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-stone-900/60 backdrop-blur-sm p-4 animate-fade-in">
          <div className="w-full max-w-sm rounded-3xl bg-white shadow-2xl overflow-hidden border border-stone-200">
            <div className="flex items-center justify-between border-b border-stone-100 px-8 py-5">
              <div>
                <h2 className="text-xs font-black text-stone-900 font-prompt">ยื่นคำขออนุมัติระบบ (DLA SSO)</h2>
                <p className="text-stone-400 text-[10px] font-bold mt-0.5">การขอสิทธิ์กรอกข้อมูลและส่งเสริมเอกสาร</p>
              </div>
              <button onClick={() => setRequestSystemModal(false)} className="text-stone-400 hover:text-stone-600 font-bold">✕</button>
            </div>
            <form onSubmit={handleRequestSystem} className="p-8 space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-stone-500">เลือกโปรแกรมระบบที่ต้องการขอสิทธิ์</label>
                <select
                  value={targetSystemName}
                  onChange={e => setTargetSystemName(e.target.value)}
                  className="mt-1 block w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-bold outline-none"
                >
                  <option value="EPLAN (DEV)">EPLAN (DEV) - ระบบกรอกงบพัฒนา e-Plan</option>
                  <option value="SOLA UAT">SOLA UAT - ระบบประมูลงานคลังท้องถิ่น</option>
                </select>
              </div>

              <div className="bg-amber-500/10 border border-amber-500/20 text-amber-900 p-3 rounded-xl text-[10px] leading-relaxed font-bold">
                ⚠️ หมายเหตุหลักเกณฑ์: เอกสารแต่งตั้งหรือบัตรข้าราชการ/พนักงานที่ท่านอัปโหลดไว้กับ SSO จะถูกนำส่งพิจารณาโดยอัตโนมัติ
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setRequestSystemModal(false)}
                  className="rounded-xl px-4 py-2 text-[10px] font-bold text-stone-500 hover:bg-stone-50"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-stone-900 hover:bg-stone-850 px-5 py-2 text-[10px] font-black text-white"
                >
                  ส่งคำขออนุมัติใช้งาน
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
