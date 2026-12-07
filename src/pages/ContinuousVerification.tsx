import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  RefreshCw, 
  Calendar, 
  AlertTriangle, 
  Clock, 
  CheckCircle, 
  ShieldAlert, 
  ArrowRight, 
  Building2, 
  Users, 
  FileText,
  AlertCircle
} from 'lucide-react';
import { LegalDisclaimer } from '../components/LegalDisclaimer';

export const ContinuousVerification: React.FC = () => {
  const { 
    products, 
    batches, 
    updateBatchVerification, 
    setSelectedBatchId, 
    setActivePage 
  } = useApp();

  const [reviewCycleMonths, setReviewCycleMonths] = useState<number>(6);
  const [selectedProductFilter, setSelectedProductFilter] = useState<string>('all');

  // Collect all certificates across products
  const allCertificates = products.flatMap(p => 
    p.certificates.map(c => ({
      ...c,
      productName: p.name,
      productId: p.id,
      claimedRecycledPercentage: p.claimedRecycledPercentage,
      companyName: p.companyName
    }))
  );

  // Event-Triggered Reverification batches (e.g., supplier change or review required)
  const eventBatches = batches.filter(b => 
    b.verificationStatus === 'Pending Reverification' || 
    b.reverificationRequired || 
    b.supplierName.includes('Siam Polymer')
  );

  const now = new Date();

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-100 text-cyan-800 flex items-center justify-center font-bold">
            <RefreshCw className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
                การติดตามสถานะอย่างต่อเนื่อง (Continuous Verification)
              </h1>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-100 text-cyan-800">
                Continuous Evidence
              </span>
            </div>
            <p className="text-xs text-slate-500">
              PAGE 6 — ติดตามวันหมดอายุใบรับรอง (90/30/7 วัน), รอบทบทวนหลักฐานตามนโยบาย (Scheduled Review), และ Event-Triggered Reverification
            </p>
          </div>
        </div>

        {/* Policy Review Cycle Settings */}
        <div className="flex items-center space-x-2 bg-slate-50 p-2 rounded-xl border border-slate-200">
          <Calendar className="w-4 h-4 text-slate-500" />
          <span className="text-xs font-semibold text-slate-700">รอบทบทวนภายใน:</span>
          <select
            value={reviewCycleMonths}
            onChange={e => setReviewCycleMonths(Number(e.target.value))}
            className="text-xs font-bold rounded-lg border border-slate-300 bg-white px-2 py-1 text-emerald-800 focus:outline-none"
          >
            <option value={6}>ทุก 6 เดือน (แนะนำ)</option>
            <option value={12}>ทุก 12 เดือน (ประจำปี)</option>
          </select>
        </div>
      </div>

      <LegalDisclaimer compact={true} />

      {/* Section 1: Event-Triggered Reverification (Scenario 4 Highlight) */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center space-x-2">
            <RefreshCw className="w-5 h-5 text-cyan-600 animate-spin" style={{ animationDuration: '6s' }} />
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Event-Triggered Reverification (การสร้างรายการตรวจทานใหม่อัตโนมัติเมื่อเกิดเหตุการณ์สำคัญ)
              </h2>
              <p className="text-[11px] text-slate-400">
                ระบบตรวจจับการเปลี่ยน Supplier, เปลี่ยนสูตร, หรือเปลี่ยนโรงงาน และปรับสถานะเป็น Pending Reverification
              </p>
            </div>
          </div>
          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-cyan-100 text-cyan-800">
            {eventBatches.length} รายการที่ต้องทบทวน
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {eventBatches.map(batch => (
            <div key={batch.id} className="p-4 rounded-xl border-2 border-cyan-200 bg-cyan-50/40 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-600 text-white">
                    Event: Supplier Changed
                  </span>
                  <div className="text-xs font-bold text-slate-900 mt-1">
                    ล็อต {batch.batchNumber} ({batch.productName})
                  </div>
                  <div className="text-[11px] text-slate-600">
                    ผู้จัดส่งใหม่: <span className="font-semibold text-cyan-950">{batch.supplierName}</span>
                  </div>
                </div>
                <span className="text-xs font-bold text-cyan-800 bg-cyan-100 px-2 py-0.5 rounded-full">
                  Pending Reverification
                </span>
              </div>

              <div className="p-2.5 rounded-lg bg-white/90 border border-cyan-200 text-xs text-cyan-950">
                <span className="font-bold block text-[11px] mb-0.5">เหตุผลและเงื่อนไขการทบทวน:</span>
                {batch.reverificationReason || 'มีการเปลี่ยนผู้จัดส่งวัตถุดิบรายใหม่ ต้องตรวจสอบใบกำกับสินค้าและมาตรฐาน Chain of Custody ของผู้จัดส่งใหม่'}
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-[10px] text-slate-400 font-mono">
                  Receipt: {batch.receiptNumber}
                </span>
                <button
                  onClick={() => {
                    setSelectedBatchId(batch.id);
                    setActivePage('evidence');
                  }}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-700 hover:bg-cyan-800 text-white transition-colors flex items-center space-x-1"
                >
                  <span>ตรวจทานหลักฐานผู้จัดส่งใหม่</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 2: Certificate Expiry Tracking (90, 30, 7 Days & Expired) */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center space-x-2">
            <Clock className="w-5 h-5 text-amber-500" />
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                ระบบติดตามวันหมดอายุใบรับรอง (Certificate Expiry Alert System)
              </h2>
              <p className="text-[11px] text-slate-400">
                เกณฑ์แจ้งเตือน: 90 วัน, 30 วัน, และ 7 วัน พร้อมแยกผลการตรวจทานภายในออกจากสถานะทางการ
              </p>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold">
                <th className="py-2.5 px-3">ผลิตภัณฑ์ & หน่วยงานรับรอง</th>
                <th className="py-2.5 px-3">เลขที่ใบรับรอง</th>
                <th className="py-2.5 px-3">วันหมดอายุ</th>
                <th className="py-2.5 px-3 text-center">ระยะเวลาคงเหลือ</th>
                <th className="py-2.5 px-3 text-center">ระดับการแจ้งเตือน</th>
                <th className="py-2.5 px-3 text-center">สถานะตามระบบ</th>
                <th className="py-2.5 px-3 text-right">ดำเนินการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {allCertificates.map(cert => {
                const expiry = new Date(cert.expiryDate);
                const diffDays = Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 3600 * 24));
                const isPast = diffDays <= 0 || cert.sourceCheckStatus === 'Expired';
                
                let alertTier = 'Normal';
                let tierBadge = 'bg-slate-100 text-slate-600';
                if (isPast) {
                  alertTier = 'Expired (หมดอายุแล้ว)';
                  tierBadge = 'bg-rose-600 text-white font-bold';
                } else if (diffDays <= 7) {
                  alertTier = 'Urgent (≤ 7 วัน)';
                  tierBadge = 'bg-rose-500 text-white font-bold animate-pulse';
                } else if (diffDays <= 30) {
                  alertTier = 'Warning (≤ 30 วัน)';
                  tierBadge = 'bg-amber-500 text-white font-semibold';
                } else if (diffDays <= 90) {
                  alertTier = 'Notice (≤ 90 วัน)';
                  tierBadge = 'bg-amber-100 text-amber-800';
                }

                return (
                  <tr key={cert.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-3">
                      <div className="font-bold text-slate-900">{cert.productName}</div>
                      <div className="text-[10px] text-slate-500">{cert.issuingBody} ({cert.certType})</div>
                    </td>
                    <td className="py-3 px-3 font-mono font-medium text-slate-700">
                      {cert.certNumber}
                    </td>
                    <td className="py-3 px-3">
                      <div className="font-semibold text-slate-800">{cert.expiryDate}</div>
                      <div className="text-[10px] text-slate-400">ออกเมื่อ {cert.issueDate}</div>
                    </td>
                    <td className="py-3 px-3 text-center">
                      <span className={`font-mono font-bold ${isPast ? 'text-rose-600' : 'text-slate-800'}`}>
                        {isPast ? `เกินกำหนด ${Math.abs(diffDays)} วัน` : `เหลืออีก ${diffDays} วัน`}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-center">
                      <span className={`px-2 py-0.5 rounded text-[10px] ${tierBadge}`}>
                        {alertTier}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-center">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        cert.sourceCheckStatus === 'Source Verified' 
                          ? 'bg-emerald-100 text-emerald-800'
                          : cert.sourceCheckStatus === 'Expired'
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {cert.sourceCheckStatus}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <button
                        onClick={() => setActivePage('products')}
                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700"
                      >
                        อัปเดตเอกสาร
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Scheduled Review Policy Clarification */}
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1">
          <div className="font-bold text-slate-800 flex items-center space-x-1">
            <Calendar className="w-4 h-4 text-emerald-600" />
            <span>นโยบายรอบทบทวนหลักฐาน (Scheduled Review Policy):</span>
          </div>
          <p className="text-[11px] leading-relaxed">
            * <strong>หมายเหตุสำคัญ:</strong> รอบทบทวนหลักฐานทุก {reviewCycleMonths} เดือน เป็นนโยบายการควบคุมคุณภาพภายในระบบ GreenProof เพื่อตรวจสอบความต่อเนื่องของข้อมูล ไม่ใช่การต่ออายุใบรับรองจากหน่วยงานผู้รับรองหรือหน่วยงานราชการ
          </p>
        </div>
      </div>

    </div>
  );
};

