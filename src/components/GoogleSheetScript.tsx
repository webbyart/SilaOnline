import React, { useState } from 'react';
import { Database, FileCode, Check, Clipboard, Sparkles, HelpCircle, Layers, Link, ArrowRight, Play, Server } from 'lucide-react';

export default function GoogleSheetScript() {
  const [copied, setCopied] = useState(false);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'simulating' | 'success'>('idle');

  const appScriptCode = `/**
 * Google Apps Script: Sila Digital Plan Sync Engine
 * ติดตั้งใน: Extensions > Apps Script เพื่อเชิอมโยงแผน อปท. เข้าฐานข้อมูลกลาง
 */

const ENDPOINT_URL = "https://ais-dev-neuqfukm5ccgbzmgh2umvh-278147569703.asia-southeast1.run.app/api/sync-sheets";
const API_SECRET_TOKEN = "SILA_SECURE_TOKEN_2026_JWT";

function onOpen() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu('🍀 ระบบแผนดิจิทัล (Sila Sync)')
    .addItem('🚀 ซิงค์ข้อมูลข้ามระบบไปยังคลังกลาง', 'syncDataToDlaSystem')
    .addToUi();
}

function syncDataToDlaSystem() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const rows = data.slice(1);
  
  const payload = rows.map(function(row) {
    const obj = {};
    headers.forEach(function(header, idx) {
      obj[header.toString().trim()] = row[idx];
    });
    return obj;
  });
  
  const options = {
    method: 'post',
    contentType: 'application/json',
    headers: {
      'Authorization': 'Bearer ' + API_SECRET_TOKEN
    },
    payload: JSON.stringify({
      organization: "sila",
      syncedAt: new Date().toISOString(),
      dataset: payload
    }),
    muteHttpExceptions: true
  };
  
  try {
    const response = UrlFetchApp.fetch(ENDPOINT_URL, options);
    const code = response.getResponseCode();
    if (code === 200) {
      Browser.msgBox("🍀 บันทึกข้อมูลแผนสำเร็จ!", "ซิงค์โครงการจำนวน " + payload.length + " แถวเข้าสู่ระบบ Sila Digital Plan เรียบร้อยแล้ว", Browser.Buttons.OK);
    } else {
      Browser.msgBox("⚠️ เกิดข้อผิดพลาดทางเทคนิค", "รหัสตอบกลับ: " + code + "\\nคำอธิบาย: " + response.getContentText(), Browser.Buttons.OK);
    }
  } catch(e) {
    Browser.msgBox("❌ เชื่อมต่อระบบล้มเหลว", "กรุณาเปิดการเชื่อมต่ออินสเทอร์เน็ตหรือตรวจสอบลิ้งก์เซิร์ฟเวอร์สำนักคลัง: " + e.message, Browser.Buttons.OK);
  }
}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(appScriptCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSimulate = () => {
    setSyncStatus('simulating');
    setTimeout(() => {
      setSyncStatus('success');
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-stone-900 font-prompt border-l-4 border-emerald-600 pl-3">
            สคริปต์ซิงค์ข้อมูล Google Sheet Script (Apps Script)
          </h1>
          <p className="text-stone-500 text-xs mt-1">
            เครื่องมือเชื่อมโยงชีตข้อบัญญัติ อปท. ในการโยนสัญญางานตรงจาก Google Spreadsheet เข้าสู่เว็บโดยตรง
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Step List */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-4">
            <h3 className="text-xs font-black text-stone-900 font-prompt uppercase border-b border-stone-100 pb-2">📋 ขั้นตอนการนำสคริปต์ไปติดตั้ง</h3>
            
            <div className="space-y-4">
              {[
                { step: 1, title: 'เปิดไฟล์ Google Sheets', desc: 'เปิดตารางกรอกรายรับ-รายจ่าย แผนพัฒนา อปท. ของท่านตามปกติ' },
                { step: 2, title: 'เข้าสู่ Apps Script Editor', desc: 'ไปที่เมนูหลัก "ส่วนขยาย" (Extensions) > เลือก "Apps Script"' },
                { step: 3, title: 'คัดลอก และวางโค้ดสคริปต์', desc: 'คัดลอกซอร์สโค้ดจากกล่องเครื่องมือด้านขวา แทนโค้ดเดิมทั้งหมด' },
                { step: 4, title: 'กดบันทึกโครงการ และรีเฟรช', desc: 'กดไอคอนแผ่นเซฟ (Ctrl+S หรือรูปดิสก์) แล้วปิดแท็บชีตเปิดขึ้นใหม่' },
                { step: 5, title: 'กดซิงค์เมนู อุปถัมภ์', desc: 'สังเกตจะมีเมนูงอกขึ้น "🍀 ระบบแผนดิจิทัล" > เลือกซิงค์ข้อมูลตามใจชอบ' }
              ].map(s => (
                <div key={s.step} className="flex gap-3 items-start">
                  <span className="h-6 w-6 rounded-full bg-emerald-100 border border-emerald-150 text-emerald-800 text-[10px] font-mono font-black flex items-center justify-center shrink-0 mt-0.5">
                    {s.step}
                  </span>
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-black text-stone-800 font-prompt">{s.title}</h4>
                    <p className="text-[10px] text-stone-400 leading-relaxed font-semibold">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Test Trigger Button */}
            <div className="pt-4 border-t border-stone-100 space-y-3">
              <span className="text-[10px] font-bold text-stone-400 block uppercase">ซิมูเลเตอร์ส่งข้อมูลตัวอย่าง</span>
              <button
                onClick={handleSimulate}
                disabled={syncStatus === 'simulating'}
                className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-800 text-white font-black text-xs py-2.5 hover:opacity-90 shadow-xs transition"
              >
                <Play size={14} />
                {syncStatus === 'idle' ? 'ทดสอบยิง API (Simulate Webhook)' : syncStatus === 'simulating' ? 'กำลังซิงค์แผนชีต...' : 'ซิงค์สำเร็จ! (Synced Complete!)'}
              </button>
              {syncStatus === 'success' && (
                <div className="rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-150 p-2.5 text-[10px] text-center font-bold">
                  ระบบเชื่อมต่อคลังจำลองได้รับข้อมูลจำนวน 15 โครงการเรียบร้อย!
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Code Box */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-stone-900 rounded-3xl p-6 text-white space-y-3 shadow-md relative overflow-hidden">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <FileCode size={20} className="text-emerald-400" />
                <span className="font-mono text-xs font-bold text-stone-300">Code.gs (Google Apps Script Engine)</span>
              </div>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 border border-white/20 bg-white/5 hover:bg-white/10 text-stone-200 text-[10px] font-bold px-3 py-1.5 rounded-xl transition"
              >
                {copied ? <Check size={12} className="text-emerald-400" /> : <Clipboard size={12} />}
                {copied ? 'คัดลอกแล้ว!' : 'คัดลอกโค้ด'}
              </button>
            </div>

            <pre className="font-mono text-xs text-stone-300 overflow-x-auto max-h-[500px] leading-relaxed select-all">
              {appScriptCode}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
