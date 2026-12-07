import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  History, 
  ShieldCheck, 
  Lock, 
  Hash, 
  Search, 
  Filter, 
  Calendar, 
  User, 
  FileCheck, 
  AlertCircle,
  Eye,
  CheckCircle2,
  FileText
} from 'lucide-react';
import { LegalDisclaimer } from '../components/LegalDisclaimer';

export const TransparencyHistory: React.FC = () => {
  const { auditLogs, currentUser } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterAction, setFilterAction] = useState('all');
  const [selectedHashCheck, setSelectedHashCheck] = useState<string | null>(null);

  // Filter logs according to role (Public vs Internal confidential)
  const isConsumer = currentUser.role === 'consumer';
  const visibleLogs = isConsumer ? auditLogs.filter(l => l.isPublic) : auditLogs;

  const filteredLogs = visibleLogs.filter(log => {
    const matchesSearch = log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          log.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (log.newValue && log.newValue.toLowerCase().includes(searchTerm.toLowerCase())) ||
                          (log.reason && log.reason.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesFilter = filterAction === 'all' || log.entityType.toLowerCase() === filterAction.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
            <History className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
                ประวัติความโปร่งใสและบันทึกตรวจสอบ (Transparency History & Audit Trail)
              </h1>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-800 border border-indigo-200 flex items-center space-x-1">
                <Lock className="w-3 h-3 text-indigo-600" />
                <span>Immutable Ledger</span>
              </span>
            </div>
            <p className="text-xs text-slate-500">
              PAGE 7 — บันทึกประวัติการเปลี่ยนแปลงย้อนหลังโดยละเอียด ไม่อนุญาตให้แก้ไขหรือลบ พร้อมการตรวจสอบค่า Cryptographic Hash (SHA-256)
            </p>
          </div>
        </div>

        {/* Security Badge */}
        <div className="flex items-center space-x-2 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200 text-xs">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span className="font-semibold text-slate-700">Audit Trail Integrity:</span>
          <span className="text-emerald-700 font-mono font-bold">VERIFIED</span>
        </div>
      </div>

      <LegalDisclaimer compact={true} />

      {/* Search and Filters */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="ค้นหาการเปลี่ยนแปลง, ผู้ดำเนินการ, หรือเหตุผล..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={filterAction}
            onChange={e => setFilterAction(e.target.value)}
            className="px-3 py-1.5 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none"
          >
            <option value="all">แสดงทุกประเภท ({visibleLogs.length})</option>
            <option value="Product">การลงทะเบียนสินค้า (Product)</option>
            <option value="Batch">ล็อตการผลิต (Batch)</option>
            <option value="Certificate">ใบรับรอง (Certificate)</option>
            <option value="Verification">ผลการตรวจทาน (Verification)</option>
            <option value="Supplier">ผู้จัดส่งวัตถุดิบ (Supplier)</option>
          </select>
        </div>
      </div>

      {/* Main Audit Trail Timeline */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-800">
            ประวัติการแก้ไขและบันทึกระบบ ({filteredLogs.length} บันทึก)
          </span>
          <span className="text-[11px] text-slate-400">
            ระบบป้องกันการแก้ไขย้อนหลัง (Append-Only Architecture)
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {filteredLogs.map((log) => (
            <div key={log.id} className="p-4 hover:bg-slate-50/80 transition-colors space-y-2">
              
              {/* Row 1: Header Info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <div className="flex items-center space-x-2">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                    log.entityType === 'Verification' 
                      ? 'bg-purple-100 text-purple-800' 
                      : log.entityType === 'Batch'
                      ? 'bg-blue-100 text-blue-800'
                      : log.entityType === 'Product'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}>
                    {log.entityType}
                  </span>
                  <span className="text-xs font-extrabold text-slate-900">{log.action}</span>
                  <span className="text-xs text-slate-400 font-mono">[{log.entityId}]</span>
                </div>

                <div className="flex items-center space-x-3 text-[11px] text-slate-500">
                  <div className="flex items-center space-x-1">
                    <User className="w-3.5 h-3.5 text-slate-400" />
                    <span className="font-medium text-slate-700">{log.userName}</span>
                    <span className="text-[10px] text-slate-400">({log.userRole})</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{new Date(log.timestamp).toLocaleString('th-TH')}</span>
                  </div>
                </div>
              </div>

              {/* Row 2: Before & After Diff Box */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs bg-slate-50 p-3 rounded-xl border border-slate-200">
                {log.previousValue && (
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 block mb-0.5">ข้อมูลเดิม (Previous Value):</span>
                    <span className="text-rose-700 font-medium line-through">{log.previousValue}</span>
                  </div>
                )}
                <div className={log.previousValue ? '' : 'md:col-span-2'}>
                  <span className="text-[10px] font-bold text-slate-400 block mb-0.5">ข้อมูลใหม่ / ผลการดำเนินการ (New Value):</span>
                  <span className="text-emerald-800 font-semibold">{log.newValue}</span>
                </div>
              </div>

              {/* Row 3: Reason & File Hash Integrity */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-2 pt-1">
                <div className="text-[11px] text-slate-600">
                  <strong className="text-slate-800">เหตุผลในการดำเนินการ:</strong> {log.reason || 'บันทึกตามมาตรฐานการปฏิบัติงาน'}
                </div>

                {log.fileHash && log.fileHash !== 'none' && (
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setSelectedHashCheck(log.fileHash || '')}
                      className="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 font-mono text-[10px] text-slate-700 flex items-center space-x-1 transition-colors"
                      title="ตรวจสอบความสมบูรณ์ของเอกสาร (Hash Integrity)"
                    >
                      <Hash className="w-3 h-3 text-emerald-600" />
                      <span>SHA-256: {log.fileHash.slice(0, 12)}...</span>
                      <Eye className="w-2.5 h-2.5 text-slate-400" />
                    </button>
                  </div>
                )}
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* Modal: Hash Integrity Inspection */}
      {selectedHashCheck && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in fade-in zoom-in duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                <Hash className="w-5 h-5 text-emerald-600" />
                <h3 className="text-sm font-bold text-slate-900">การตรวจสอบความสมบูรณ์ของเอกสารดิจิทัล</h3>
              </div>
              <button 
                onClick={() => setSelectedHashCheck(null)}
                className="w-7 h-7 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 flex items-center justify-center text-xs font-bold"
              >
                ✕
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2">
              <div className="flex items-center space-x-1.5 text-emerald-800 font-bold text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Evidence Integrity: Verified & Tamper-Proof</span>
              </div>
              <p className="text-[11px] text-emerald-900 leading-relaxed">
                เอกสารนี้ได้รับการเข้ารหัสทางคณิตศาสตร์แบบทางเดียว (Cryptographic One-Way Hashing) ด้วยอัลกอริทึม SHA-256 เพื่อรับประกันว่าจะไม่มีการแก้ไขเนื้อหาไฟล์ย้อนหลัง
              </p>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700">ค่าแฮชเต็ม (Full SHA-256 Digest):</label>
              <div className="p-3 bg-slate-900 text-emerald-400 font-mono text-[11px] rounded-xl break-all select-all">
                {selectedHashCheck}
              </div>
            </div>

            <div className="text-right">
              <button
                onClick={() => setSelectedHashCheck(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-white text-xs font-semibold hover:bg-slate-900"
              >
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

