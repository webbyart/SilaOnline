import React, { useState } from 'react';
import { BookOpen, Search, HelpCircle, Layers, CheckCircle, ArrowRight, FileText, Smartphone, Database, Server, Settings, ChevronRight, Activity, Info } from 'lucide-react';

interface FaqItem {
  q: string;
  a: string;
  category: 'workflow' | 'budget' | 'reports' | 'technical';
}

export default function UserManual() {
  const [activeTab, setActiveTab] = useState<'overview' | 'reports' | 'sync' | 'faq'>('overview');
  const [searchTerm, setSearchTerm] = useState('');

  const faqs: FaqItem[] = [
    {
      category: 'workflow',
      q: 'ขั้นตอนการเสนอโครงการ ผ.02 มีอายุพิจารณากี่วัน?',
      a: 'หลังส่งขึ้นระบบ แผนงานจะถูกค้างตรวจทานที่กองยุทธศาสตร์ (Admin Strategy) ภายใน 3-5 วันทำการ หากอนุมัติจะผูกเลขงบพัสดุและระบุใน ผ.01 บัญชีข้อบัญญัติทันที'
    },
    {
      category: 'budget',
      q: 'สามารถยื่นขอโอนเปลี่ยนแปลงงบกลาง (e-LAAS Transfer) ได้อย่างไร?',
      a: 'เจ้าหน้าที่สามารถเข้าเมนู "บริหารงบประมาณ" หรือหน้าประวัติ ยื่นคำร้องโดยเลือกบัญชีต้นทาง-ปลายทาง และแนบรายละเอียดความจำเป็น ระบบจะจำลองหักลบยอดคงเหลือก่อนส่งเล่มอนุมัติทางการ'
    },
    {
      category: 'reports',
      q: 'แบบ ผ.01 และ แบบ ผ.02 แตกต่างกันอย่างไรในการจัดทำราชการ?',
      a: 'แบบ ผ.01 เป็นสรุปบัญชีรวมแยกตามเป้าหมายของยุทธศาสตร์หลัก ๕ ปี ส่วน แบบ ผ.02 เป็นรายละเอียดโครงการรายย่อยที่มีเป้าเชิงตัวเลข ค่าน้ำหนัก และสูตรคำนวณ KPI ชัดเจน'
    },
    {
      category: 'technical',
      q: 'วิธียืนยันตัวตนเจ้าหน้าที่ผ่านแอปพลิเคชัน ThaID ต้องทำอย่างไร?',
      a: 'ดาวน์โหลดแอป ThaID ของกรมการปครอง คัดสแกนบัตรประชาชน และใบหน้าเพื่อเปิดกุญแจส่วนตัว จากนั้นนำมือถือเข้าสู่ทางลัดเว็บสแกนพาสเวิร์ด DLA-SSO เพื่อป้อนรหัสสังกัดทางการ'
    },
    {
      category: 'technical',
      q: 'ความปลอดภัยของฐานข้อมูลสคริปต์ Google Sheets ได้รับการรับรองตามมาตรฐานใด?',
      a: 'ระบบอาศัยการส่งผ่าน JSON API ด้วยระดับกุญแจ JWT AES-256 ป้องกันภายนอกละเมิดสิทธิ์โดยสมบูรณ์ จะไม่มีการจัดเก็บหักหลังไฟล์รหัสพนักงานหรือเอกสารไม่จำเป็นภายนอกองค์กร'
    }
  ];

  const filteredFaqs = faqs.filter(faq => {
    const text = searchTerm.toLowerCase();
    return faq.q.toLowerCase().includes(text) || faq.a.toLowerCase().includes(text);
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-stone-900 font-prompt border-l-4 border-emerald-600 pl-3">
            📘 คู่มือปฏิบัติงานระบบแผนและงบประมาณดิจิทัลอย่างละเอียด
          </h1>
          <p className="text-stone-500 text-xs mt-1">
            คู่มือสารสนเทศสำหรับข้าราชการท้องถิ่น พนักงานเทศบาล และเจ้าหน้าที่กองยุทธศาสตร์และงบประมาณ อปท.
          </p>
        </div>
      </div>

      {/* Tabs Menu */}
      <div className="flex border-b border-stone-200 bg-white rounded-t-3xl p-2 pb-0 gap-2">
        {[
          { id: 'overview', label: '1. ขั้นตอน ๕ กระบวนการหลัก' },
          { id: 'reports', label: '2. คู่มือจัดทำแบบ ผ.01 / ผ.02' },
          { id: 'sync', label: '3. วิธีเชื่อม Google Sheets Sync' },
          { id: 'faq', label: '4. ปัญหาที่พบบ่อย (FAQs)' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-5 py-3 text-xs font-black border-b-2 font-prompt transition-all ${
              activeTab === tab.id
                ? 'border-stone-900 text-stone-900 bg-stone-50 rounded-t-xl'
                : 'border-transparent text-stone-400 hover:text-stone-600'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Contents */}
      <div className="bg-white rounded-b-3xl border-x border-b border-stone-200 p-8 shadow-xs">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <h3 className="text-sm font-black text-stone-900 font-prompt border-b border-stone-100 pb-3">
              📖 แผนภูมิวงจรการปฏิบัติงานเชิงดิจิทัล (5 Core Processes)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              {[
                { step: 'P1', title: 'ประเด็นการพัฒนา', desc: 'ประชาคมรับฟัง ความจำเป็น จากราษฎร ท้องถิ่น' },
                { step: 'P2', title: 'แปลงแผนสู่ปฏิบัติ', desc: 'บันทึกคำขอเสนอ แบบ ผ.02 ระบุตัวตน' },
                { step: 'P3', title: 'แผนดำเนินงาน', desc: 'จัดทำบัญชี ดำเนินงาน ผด.01 ในปีประจำงวด' },
                { step: 'P4', title: 'ติดตามประเมินผล', desc: 'รายงานความก้าวหน้า ตรวจสอบความรอบคอบ' },
                { step: 'P5', title: 'รายงานผู้บริหาร', desc: 'รวบรวมเล่มสรุป เสนอนายกเทศมนตรี คลัง' }
              ].map((p, idx) => (
                <div key={p.step} className="bg-stone-50 border border-stone-150 rounded-2xl p-4 relative space-y-2">
                  <div className="h-7 w-7 bg-emerald-600 text-white rounded-full flex items-center justify-center font-mono font-black text-[10px]">
                    {p.step}
                  </div>
                  <h4 className="text-xs font-black text-stone-900 font-prompt">{p.title}</h4>
                  <p className="text-[10px] text-stone-400 leading-relaxed font-semibold">{p.desc}</p>
                  
                  {idx < 4 && (
                    <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-stone-300">
                      <ArrowRight size={16} />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-4 p-4 rounded-2xl bg-amber-500/10 text-stone-850 text-xs">
              <span className="font-black text-amber-900 font-prompt block">⚠️ ข้อพึงระลึก:</span>
              การดำเนินงานแต่ละกลุ่มระดับชั้นต้องได้รับการลงบันทึกในระบบด้วยความสัตย์จริง บิลหรือใบเสร็จรับเงินทางพัสดุใดๆ ต้องอิงรหัส ID โครงการจากระบบคลังนี้เท่านั้นเพื่อความเชื่อมโยงถ้วนหน้า
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="space-y-6">
            <h3 className="text-sm font-black text-stone-900 font-prompt border-b border-stone-100 pb-3">
              📑 ระเบียบข้อบัญญัติและแบบรายงานราชการที่เกี่ยวข้อง
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex gap-3 items-start p-4 bg-stone-50 rounded-2xl border border-stone-150">
                  <FileText className="text-emerald-700 mt-0.5 shrink-0" size={18} />
                  <div className="space-y-1">
                    <h4 className="text-xs font-black text-stone-850 font-prompt">แบบ ผ.๐๑ (สรุปโครงการรายกองประเด็น)</h4>
                    <p className="text-[10px] text-stone-400 leading-relaxed">
                      ใช้สะสมข้อมูลเพื่อจัดทำแผนส่งสำนักงานจังหวัดและกรมส่งเสริมการปกครองส่วนท้องถิ่น (สถ.) บอร์ดแผนจะดึงเลขจากแบบ ผ.01 เป็นสรุปห้าปี
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 items-start p-4 bg-stone-50 rounded-2xl border border-stone-150">
                  <FileText className="text-emerald-700 mt-0.5 shrink-0" size={18} />
                  <div className="space-y-1">
                    <h4 className="text-xs font-black text-stone-850 font-prompt">แบบ ผ.๐๒ (รายละเอียดข้อบัญญัติประจำกอง)</h4>
                    <p className="text-[10px] text-stone-400 leading-relaxed">
                      บรรจุรายละเอียดเป้าหมาย ข้าวของ สภาพปัญหา แผนจัดเก็บเงินทุน และสิ่งคาดรับ พร้อมระยะเวลาระดับห้าปีของการปฏิบัติงานจริง
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex gap-3 items-start p-4 bg-stone-50 rounded-2xl border border-stone-150">
                  <FileText className="text-blue-700 mt-0.5 shrink-0" size={18} />
                  <div className="space-y-1">
                    <h4 className="text-xs font-black text-stone-850 font-prompt">แบบ ผด.๐๑ (แผนการดำเนินงานรายปีคลัง)</h4>
                    <p className="text-[10px] text-stone-400 leading-relaxed">
                      เป็นสมุดคู่มือบอกพยานงานว่าตลอดทั้งปีภาษี โครงการย่อยได้ดำเนินการจัดจ้าง อนุมัติจัดเตรียมแบบพัสดุไปแล้วเท่าใด
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 items-start p-4 bg-stone-50 rounded-2xl border border-stone-150">
                  <FileText className="text-blue-700 mt-0.5 shrink-0" size={18} />
                  <div className="space-y-1">
                    <h4 className="text-xs font-black text-stone-850 font-prompt">แบบ ผด.๐๒ (รายงานติดตามรายโครงการฉบับจริง)</h4>
                    <p className="text-[10px] text-stone-400 leading-relaxed">
                      ตารางเช็คลิสต์และค่าน้ำหนักจริง สำหรับผู้ประเมินแผน อปท. เข้าดำเนินการสุ่มสำรวจประสิทธิภาพค่านิยมเงินแผ่นดินในพื้นที่
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'sync' && (
          <div className="space-y-4">
            <h3 className="text-sm font-black text-stone-900 font-prompt border-b border-stone-100 pb-3">
              🚀 การซิงค์และบันทึกสัญญางานผ่าน Google Sheets (Apps Script Engine)
            </h3>

            <p className="text-xs text-stone-500 leading-relaxed font-semibold">
              ช่วยให้การลงรายการแผนงานของเจ้าหน้าที่ผู้ปฏิบัติดีขึ้น ไม่จำเป็นต้องเปิดกรอกในเว็บทีละรายการ สามารถใช้งาน Excel หรือ Google Spreadsheet ดึงลิส แล้วกดปุ่มซิงค์เดียวในการอัปโหลด JSON Webhook ได้ทันที ป้องกันระบอบตกหล่น
            </p>

            <div className="rounded-2xl border border-stone-150 bg-stone-50 p-4 space-y-2">
              <span className="text-[10px] text-stone-400 font-mono font-bold uppercase block">คุณสมบัติและความคงทน:</span>
              <ul className="list-disc list-inside text-[10px] text-stone-500 space-y-1 leading-relaxed">
                <li>รองรับการอัปโหลดพร้อมกันได้สูงสุด 2,000 โครงการในเวลาเพียง 6 วินาที</li>
                <li>ผ่านการตรวจสอบสิทธิ์ความปลอดภัยสูงสุดด้วยรหัส API Token เฉพาะ อปท.</li>
                <li>แปลงข้อบัญญัติงบกลางและรายละเอียดแผนในรูปแบบ e-LAAS เชื่อมโยงถาวร</li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'faq' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-2">
              <h3 className="text-xs font-black text-stone-900 font-prompt uppercase">🔍 ตอบคำถามข้อสงสัยการตั้งระบบ</h3>
              
              <div className="flex border border-stone-200 bg-stone-50 rounded-xl px-2.5 py-1 text-xs font-bold w-48 gap-1">
                <Search size={14} className="text-stone-400 self-center" />
                <input
                  type="text"
                  placeholder="ค้นหาข้อสงสัย..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="outline-none bg-transparent w-full text-[10px]"
                />
              </div>
            </div>

            <div className="space-y-4">
              {filteredFaqs.length === 0 ? (
                <p className="text-center text-xs text-stone-400 py-6 font-bold">ไม่พบคลิกคำถามที่ตรง</p>
              ) : (
                filteredFaqs.map((faq, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-stone-50 border border-stone-150 space-y-1">
                    <div className="flex items-center gap-1.5 font-bold text-xs text-stone-850 font-prompt">
                      <HelpCircle size={14} className="text-emerald-700" />
                      <span>{faq.q}</span>
                    </div>
                    <p className="text-[10px] text-stone-500 leading-relaxed font-medium pl-5">{faq.a}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
