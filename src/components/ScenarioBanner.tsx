import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2, AlertTriangle, Clock, RefreshCw, Layers, Sparkles } from 'lucide-react';

export const ScenarioBanner: React.FC = () => {
  const { loadScenario, activeScenario, setActivePage } = useApp();

  return (
    <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white px-4 py-3 border-b border-emerald-800/50 shadow-md">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-3">
        <div className="flex items-center space-x-2.5">
          <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            <Sparkles className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
              Interactive MVP Scenarios (ทดสอบ 4 สถานการณ์ตามโจทย์)
            </div>
            <div className="text-[11px] text-slate-300">
              คลิกเพื่อสลับและสาธิตการทำงานจริงของกฎการตรวจสอบทั้ง 4 รูปแบบทันที:
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Scenario 1 */}
          <button
            onClick={() => loadScenario(1)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center space-x-1.5 transition-all shadow-sm ${
              activeScenario === 1 
                ? 'bg-emerald-500 text-white ring-2 ring-emerald-300 ring-offset-1 ring-offset-slate-900 font-bold'
                : 'bg-emerald-900/60 hover:bg-emerald-800 text-emerald-200 border border-emerald-700/60'
            }`}
            title="ทดสอบล็อตที่ข้อมูลสอดคล้อง 30% ผ่านการรับรอง"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
            <span>สถานการณ์ 1: ล็อตสอดคล้อง (30%)</span>
          </button>

          {/* Scenario 2 */}
          <button
            onClick={() => loadScenario(2)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center space-x-1.5 transition-all shadow-sm ${
              activeScenario === 2 
                ? 'bg-amber-500 text-white ring-2 ring-amber-300 ring-offset-1 ring-offset-slate-900 font-bold'
                : 'bg-amber-950/70 hover:bg-amber-900 text-amber-200 border border-amber-700/60'
            }`}
            title="ทดสอบล็อตสัดส่วนเพียง 20% จากคำอ้าง 30% ตรวจจับ Mismatch"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-amber-300" />
            <span>สถานการณ์ 2: สัดส่วนไม่ตรง (20% vs 30%)</span>
          </button>

          {/* Scenario 3 */}
          <button
            onClick={() => loadScenario(3)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center space-x-1.5 transition-all shadow-sm ${
              activeScenario === 3 
                ? 'bg-rose-600 text-white ring-2 ring-rose-300 ring-offset-1 ring-offset-slate-900 font-bold'
                : 'bg-rose-950/70 hover:bg-rose-900 text-rose-200 border border-rose-700/60'
            }`}
            title="ทดสอบใบรับรองหมดอายุและแยกสถานะใบรับรอง"
          >
            <Clock className="w-3.5 h-3.5 text-rose-300" />
            <span>สถานการณ์ 3: ใบรับรองหมดอายุ</span>
          </button>

          {/* Scenario 4 */}
          <button
            onClick={() => loadScenario(4)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center space-x-1.5 transition-all shadow-sm ${
              activeScenario === 4 
                ? 'bg-cyan-600 text-white ring-2 ring-cyan-300 ring-offset-1 ring-offset-slate-900 font-bold'
                : 'bg-cyan-950/70 hover:bg-cyan-900 text-cyan-200 border border-cyan-700/60'
            }`}
            title="ทดสอบการเปลี่ยนผู้ส่งมอบวัตถุดิบและระบบ Smart Reverification"
          >
            <RefreshCw className="w-3.5 h-3.5 text-cyan-300" />
            <span>สถานการณ์ 4: เปลี่ยน Supplier</span>
          </button>

          {/* Bonus: Material Conflict */}
          <button
            onClick={() => {
              setActivePage('evidence');
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-purple-950/70 hover:bg-purple-900 text-purple-200 border border-purple-700/60 flex items-center space-x-1"
            title="ดูระบบ Duplicate Material Allocation Check"
          >
            <Layers className="w-3.5 h-3.5 text-purple-300" />
            <span>ตรวจวัตถุดิบซ้ำ (Allocation Conflict)</span>
          </button>
        </div>
      </div>
    </div>
  );
};

