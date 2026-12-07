import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { VerificationStatus } from '../types';
import { runAutomatedVerificationRules } from '../utils/verificationEngine';
import { 
  FileCheck2, 
  ShieldCheck, 
  AlertTriangle, 
  Layers, 
  FileText, 
  ExternalLink, 
  CheckCircle, 
  XCircle, 
  Clock, 
  HelpCircle,
  MessageSquare,
  AlertOctagon,
  Hash,
  Send
} from 'lucide-react';
import { LegalDisclaimer } from '../components/LegalDisclaimer';

export const EvidenceVerificationCenter: React.FC = () => {
  const { 
    batches, 
    products, 
    receipts, 
    selectedBatchId, 
    setSelectedBatchId, 
    updateBatchVerification, 
    requestAdditionalEvidence,
    currentUser 
  } = useApp();

  const selectedBatch = batches.find(b => b.id === selectedBatchId) || batches[0];
  const associatedProduct = products.find(p => p.id === selectedBatch?.productId) || products[0];

  // Run 7 Verification Rules on this batch
  const { rules, hasMismatch, hasConflict, hasExpiredCert, overallStatus } = runAutomatedVerificationRules(
    selectedBatch,
    associatedProduct,
    batches,
    receipts
  );

  // Verifier actions state
  const [reviewDecision, setReviewDecision] = useState<VerificationStatus>(selectedBatch?.verificationStatus || 'Evidence Consistent');
  const [verifierNotes, setVerifierNotes] = useState(selectedBatch?.reviewNotes || '');
  const [certValidCheck, setCertValidCheck] = useState(selectedBatch?.reviewChecklist?.certValid ?? true);
  const [batchDataMatchCheck, setBatchDataMatchCheck] = useState(selectedBatch?.reviewChecklist?.batchDataMatch ?? !hasMismatch);
  const [supplierTraceableCheck, setSupplierTraceableCheck] = useState(selectedBatch?.reviewChecklist?.supplierTraceable ?? true);
  const [testReportValidCheck, setTestReportValidCheck] = useState(selectedBatch?.reviewChecklist?.testReportValid ?? true);

  // Request Document modal/state
  const [showRequestDocModal, setShowRequestDocModal] = useState(false);
  const [requestedDocName, setRequestedDocName] = useState('เอกสารยืนยันสัดส่วนรีไซเคิลจากห้องปฏิบัติการอิสระ (ISO/IEC 17025)');

  // Selected receipt for duplicate material check
  const matchedReceipt = receipts.find(r => r.receiptNumber === selectedBatch?.receiptNumber) || receipts[0];

  const handleSaveDecision = () => {
    updateBatchVerification(
      selectedBatch.id,
      reviewDecision,
      verifierNotes,
      {
        certValid: certValidCheck,
        batchDataMatch: batchDataMatchCheck,
        supplierTraceable: supplierTraceableCheck,
        testReportValid: testReportValidCheck
      }
    );
    alert(`บันทึกผลการตรวจทานล็อต ${selectedBatch.batchNumber} เป็นสถานะ: ${reviewDecision}`);
  };

  const handleSendDocRequest = (e: React.FormEvent) => {
    e.preventDefault();
    requestAdditionalEvidence(selectedBatch.id, requestedDocName);
    setShowRequestDocModal(false);
    alert(`ส่งคำขอเอกสาร "${requestedDocName}" ไปยังผู้ผลิตเรียบร้อยแล้ว สถานะถูกปรับเป็น Evidence Incomplete`);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
            <FileCheck2 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
              ศูนย์ตรวจทานหลักฐานดิจิทัล (Evidence Verification Center)
            </h1>
            <p className="text-xs text-slate-500">
              PAGE 4 — ตรวจทานเอกสาร เปรียบเทียบข้อมูลการผลิต ตรวจจับการใช้วัตถุดิบซ้ำ และบันทึกผลการตรวจสอบ
            </p>
          </div>
        </div>

        {/* Selected Batch Selector */}
        <div className="flex items-center space-x-2">
          <span className="text-xs font-semibold text-slate-600">เลือกล็อตที่ตรวจทาน:</span>
          <select
            value={selectedBatchId}
            onChange={e => setSelectedBatchId(e.target.value)}
            className="px-3 py-1.5 text-xs font-bold rounded-xl border border-purple-200 bg-purple-50/50 text-purple-900 focus:outline-none"
          >
            {batches.map(b => (
              <option key={b.id} value={b.id}>
                {b.batchNumber} — {b.verificationStatus}
              </option>
            ))}
          </select>
        </div>
      </div>

      <LegalDisclaimer compact={true} />

      {/* Duplicate Material Allocation Conflict Warning Banner */}
      {matchedReceipt && matchedReceipt.conflictDetected && (
        <div className="bg-rose-50 border-2 border-rose-500 rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-start space-x-3">
            <AlertOctagon className="w-6 h-6 text-rose-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-extrabold text-rose-950 uppercase tracking-wide">
                  Material Allocation Conflict (ตรวจพบการใช้วัตถุดิบซ้ำซ้อนเกินยอดรับเข้า)
                </span>
                <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-rose-600 text-white">
                  Duplicate Material Detected
                </span>
              </div>
              <p className="text-xs text-rose-900 mt-1 leading-relaxed">
                ตามใบรับวัตถุดิบเลขที่ <strong>{matchedReceipt.receiptNumber}</strong> ({matchedReceipt.materialType}) มีปริมาณรับเข้าจริง <strong>{matchedReceipt.totalReceivedKg.toLocaleString()} กิโลกรัม</strong> แต่พบการจัดสรรให้กับล็อตการผลิตรวม <strong>{matchedReceipt.totalAllocatedKg.toLocaleString()} กิโลกรัม</strong> (เกินจริง {(matchedReceipt.totalAllocatedKg - matchedReceipt.totalReceivedKg).toLocaleString()} กก.)
              </p>
            </div>
          </div>

          <div className="bg-white/90 rounded-xl p-3 border border-rose-200 text-xs">
            <span className="font-bold text-slate-800 block mb-1">รายการล็อตที่อ้างอิงวัตถุดิบชุดเดียวกัน:</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {matchedReceipt.allocations.map((alloc, idx) => (
                <div key={idx} className="p-2 rounded-lg bg-rose-50/50 border border-rose-200 flex justify-between">
                  <span className="font-semibold text-slate-900">ล็อต: {alloc.batchNumber}</span>
                  <span className="font-mono text-rose-700 font-bold">{alloc.allocatedKg.toLocaleString()} กก.</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Grid: Left Rules & Evidence, Right Verifier Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Automated Rules & Evidence Documents */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Automated Rules Engine Evaluation */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <h2 className="text-sm font-bold text-slate-900">
                  ผลการประเมินกฎตรวจสอบความเสี่ยงอัตโนมัติ (Verification Rules Engine)
                </h2>
              </div>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                overallStatus === 'PASSED' 
                  ? 'bg-emerald-100 text-emerald-800' 
                  : overallStatus === 'WARNING'
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-rose-100 text-rose-800'
              }`}>
                {overallStatus}
              </span>
            </div>

            <div className="space-y-3">
              {rules.map(rule => (
                <div 
                  key={rule.ruleId}
                  className={`p-3.5 rounded-xl border text-xs space-y-1.5 transition-all ${
                    rule.passed 
                      ? 'bg-slate-50/60 border-slate-200 text-slate-800' 
                      : rule.severity === 'danger'
                      ? 'bg-rose-50/70 border-rose-300 text-rose-950'
                      : 'bg-amber-50/70 border-amber-300 text-amber-950'
                  }`}
                >
                  <div className="flex items-center justify-between font-bold">
                    <span className="flex items-center space-x-2">
                      {rule.passed ? (
                        <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                      ) : rule.severity === 'danger' ? (
                        <XCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
                      )}
                      <span>{rule.ruleName}</span>
                    </span>
                    <span className={`text-[10px] uppercase px-1.5 py-0.2 rounded font-mono ${
                      rule.passed ? 'text-emerald-700 bg-emerald-100' : 'text-rose-700 bg-rose-100'
                    }`}>
                      {rule.passed ? 'PASSED' : 'FLAGGED'}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-600 pl-6 leading-relaxed">
                    {rule.detail}
                  </p>

                  {rule.recommendation && (
                    <div className="ml-6 p-2 rounded-lg bg-white/80 border border-slate-200 text-[10px] text-slate-700">
                      <strong>ข้อเสนอแนะระบบ:</strong> {rule.recommendation}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Evidence Documents Comparison Panel */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm space-y-4">
            <h2 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
              <FileText className="w-4 h-4 text-emerald-600" />
              <span>เอกสารหลักฐานที่เชื่อมโยงกับล็อตนี้ (Linked Evidence Files)</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              
              {/* Doc 1: GRS Certificate */}
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800">1. ใบรับรองมาตรฐานสิ่งแวดล้อม</span>
                  <span className="text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded font-mono">
                    GRS 4.0
                  </span>
                </div>
                <div className="text-[11px] text-slate-600">
                  {associatedProduct.certificates[0]?.certNumber || 'CU-884291-GRS-2024'}
                </div>
                <div className="text-[10px] text-slate-400">
                  หน่วยงาน: {associatedProduct.certificates[0]?.issuingBody || 'Control Union'}
                </div>
                <div className="text-[9px] font-mono text-slate-400 truncate">
                  Hash: {associatedProduct.certificates[0]?.fileHash || 'c8b211d0449...'}
                </div>
                <a 
                  href={associatedProduct.certificates[0]?.sourceVerificationUrl || '#'} 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-[10px] text-emerald-600 hover:underline flex items-center space-x-1"
                >
                  <span>ตรวจกับ Registry ต้นทาง</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </div>

              {/* Doc 2: Delivery Receipt */}
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800">2. ใบส่งของ/รับวัตถุดิบ</span>
                  <span className="text-[10px] text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded font-mono">
                    Receipt
                  </span>
                </div>
                <div className="text-[11px] text-slate-600">
                  {selectedBatch.receiptNumber} ({selectedBatch.receiptDocFileName})
                </div>
                <div className="text-[10px] text-slate-400">
                  ผู้จัดส่ง: {selectedBatch.supplierName}
                </div>
                <div className="text-[9px] font-mono text-slate-400 truncate">
                  Hash: {selectedBatch.receiptDocHash}
                </div>
                <span className="text-[10px] text-emerald-700 font-semibold block">
                  ยืนยันการรับพลาสติกรีไซเคิล: {selectedBatch.materialUsage.recycledWeightKg} กก.
                </span>
              </div>

              {/* Doc 3: Laboratory Test Report */}
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800">3. เอกสารผลทดสอบ (Lab Test)</span>
                  <span className="text-[10px] text-purple-700 bg-purple-50 px-1.5 py-0.5 rounded font-mono">
                    COA
                  </span>
                </div>
                <div className="text-[11px] text-slate-600">
                  {selectedBatch.testReportNumber} ({selectedBatch.testReportFileName})
                </div>
                <div className="text-[10px] text-slate-400">
                  ทดสอบ: Food Contact Safety & Heavy Metal Migration
                </div>
                <div className="text-[9px] font-mono text-slate-400 truncate">
                  Hash: {selectedBatch.testReportHash}
                </div>
                <span className="text-[10px] text-emerald-700 font-semibold block">
                  ผลทดสอบ: ผ่านเกณฑ์ มอก. 2955
                </span>
              </div>

              {/* Doc 4: Production Mass-Balance Log */}
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800">4. บันทึกการผลิตประจำกะ</span>
                  <span className="text-[10px] text-teal-700 bg-teal-50 px-1.5 py-0.5 rounded font-mono">
                    Batch Log
                  </span>
                </div>
                <div className="text-[11px] text-slate-600">
                  สูตร: Recycled {selectedBatch.materialUsage.recycledWeightKg} kg / Total {selectedBatch.materialUsage.totalMaterialWeightKg} kg
                </div>
                <div className="text-[10px] text-slate-400">
                  สัดส่วน: {selectedBatch.materialUsage.calculatedPercentage.toFixed(1)}%
                </div>
                <div className="text-[10px] font-bold text-slate-700">
                  เกณฑ์สูญเสีย: ±{selectedBatch.materialUsage.lossTolerancePercentage}%
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Right Column: Verifier Action & Decision Form */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-5">
            <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  การบันทึกผลการตรวจทานโดยผู้ตรวจทาน (Human Review Decision)
                </h3>
                <p className="text-[11px] text-slate-400">ผู้ตรวจทาน: {currentUser.name}</p>
              </div>
              <span className="text-xs px-2 py-0.5 rounded bg-purple-50 text-purple-700 font-bold border border-purple-200">
                Verifier Desk
              </span>
            </div>

            {/* Checklist */}
            <div className="space-y-2.5">
              <span className="text-xs font-bold text-slate-800 block">รายการตรวจทานหลักฐาน (Verification Checklist):</span>
              
              <label className="flex items-center space-x-2.5 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={certValidCheck}
                  onChange={e => setCertValidCheck(e.target.checked)}
                  className="rounded text-emerald-600 focus:ring-emerald-500"
                />
                <span>ใบรับรองมาตรฐานยังมีผลบังคับใช้และครอบคลุมโรงงานผลิต</span>
              </label>

              <label className="flex items-center space-x-2.5 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={batchDataMatchCheck}
                  onChange={e => setBatchDataMatchCheck(e.target.checked)}
                  className="rounded text-emerald-600 focus:ring-emerald-500"
                />
                <span>สัดส่วนวัสดุรีไซเคิลคำนวณได้สอดคล้องกับคุณสมบัติที่กล่าวอ้าง (30%)</span>
              </label>

              <label className="flex items-center space-x-2.5 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={supplierTraceableCheck}
                  onChange={e => setSupplierTraceableCheck(e.target.checked)}
                  className="rounded text-emerald-600 focus:ring-emerald-500"
                />
                <span>สามารถตรวจสอบย้อนกลับไปยังผู้จัดส่งวัตถุดิบและใบรับสินค้าได้</span>
              </label>

              <label className="flex items-center space-x-2.5 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={testReportValidCheck}
                  onChange={e => setTestReportValidCheck(e.target.checked)}
                  className="rounded text-emerald-600 focus:ring-emerald-500"
                />
                <span>มีเอกสารผลทดสอบห้องปฏิบัติการตรงตามเกณฑ์ความปลอดภัย</span>
              </label>
            </div>

            {/* Status Selection */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-800">
                สถานะผลการตรวจทานของ GreenProof (Verification Status):
              </label>
              <select
                value={reviewDecision}
                onChange={e => setReviewDecision(e.target.value as VerificationStatus)}
                className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="Evidence Consistent">Evidence Consistent (หลักฐานสอดคล้องสมบูรณ์)</option>
                <option value="Review Required">Review Required (ต้องทบทวนข้อมูลความไม่สอดคล้อง)</option>
                <option value="Evidence Incomplete">Evidence Incomplete (เอกสารหลักฐานยังไม่ครบถ้วน)</option>
                <option value="Inconsistency Detected">Inconsistency Detected (ตรวจพบข้อมูลขัดแย้ง)</option>
                <option value="Pending Reverification">Pending Reverification (รอการตรวจทานใหม่หลังการเปลี่ยนแปลง)</option>
                <option value="Independent Verification Required">Independent Verification Required (ต้องตรวจทานโดยหน่วยงานอิสระ)</option>
              </select>
            </div>

            {/* Verifier Notes */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-800">
                ความคิดเห็นและบันทึกเหตุผลของผู้ตรวจทาน (Verifier Comments):
              </label>
              <textarea
                rows={3}
                value={verifierNotes}
                onChange={e => setVerifierNotes(e.target.value)}
                placeholder="ระบุเหตุผล ข้อสังเกต หรือข้อจำกัดในการตรวจทาน..."
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-2">
              <button
                type="button"
                onClick={handleSaveDecision}
                className="w-full py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-semibold text-xs shadow-md shadow-purple-700/20 transition-all flex items-center justify-center space-x-2"
              >
                <FileCheck2 className="w-4 h-4" />
                <span>บันทึกผลการตรวจสอบลง Audit Trail</span>
              </button>

              <button
                type="button"
                onClick={() => setShowRequestDocModal(true)}
                className="w-full py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors flex items-center justify-center space-x-2"
              >
                <MessageSquare className="w-4 h-4 text-amber-600" />
                <span>ขอเอกสารหลักฐานเพิ่มเติม (Request Evidence)</span>
              </button>
            </div>

            {/* Separation Notice */}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[10px] text-slate-500 leading-relaxed">
              * ผลการตรวจทานหลักฐานของ GreenProof เป็นผลการตรวจสอบความสอดคล้องตามเอกสารที่มีในระบบ โดยต้องแยกออกจากสถานะใบรับรองอย่างเป็นทางการของหน่วยงานผู้รับรอง
            </div>

          </div>

        </div>

      </div>

      {/* Modal: Request Additional Documents */}
      {showRequestDocModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in fade-in zoom-in duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
                <MessageSquare className="w-4 h-4 text-amber-600" />
                <span>ขอเอกสารเพิ่มเติมไปยังผู้ผลิต</span>
              </h3>
              <button 
                onClick={() => setShowRequestDocModal(false)}
                className="w-7 h-7 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 flex items-center justify-center text-xs font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSendDocRequest} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  ชื่อหรือประเภทเอกสารที่ต้องการ
                </label>
                <input
                  type="text"
                  required
                  value={requestedDocName}
                  onChange={e => setRequestedDocName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  เหตุผลในการขอเอกสาร
                </label>
                <textarea
                  rows={2}
                  defaultValue="เนื่องจากข้อมูลสัดส่วนหรือขอบเขตใบรับรองยังต้องการหลักฐานทดสอบยืนยันเพิ่มเติมจากห้องปฏิบัติการอิสระ"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowRequestDocModal(false)}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 text-slate-600"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold flex items-center space-x-1"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>ส่งคำขอเอกสาร</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

