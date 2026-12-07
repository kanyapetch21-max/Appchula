import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { QRCodeSVG } from 'qrcode.react';
import { 
  QrCode, 
  Download, 
  ExternalLink, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Building, 
  Calendar, 
  Layers, 
  FileText, 
  Info, 
  HelpCircle, 
  Send, 
  Check, 
  Share2, 
  AlertCircle,
  Eye,
  RefreshCw
} from 'lucide-react';
import { LegalDisclaimer } from '../components/LegalDisclaimer';

export const DigitalProductPassport: React.FC = () => {
  const { 
    batches, 
    products, 
    selectedBatchId, 
    setSelectedBatchId, 
    currentUser, 
    addFeedback 
  } = useApp();

  const selectedBatch = batches.find(b => b.id === selectedBatchId) || batches[0];
  const associatedProduct = products.find(p => p.id === selectedBatch?.productId) || products[0];
  const primaryCert = associatedProduct?.certificates[0];

  // Consumer Feedback Form State
  const [feedbackCategory, setFeedbackCategory] = useState<'Inquiry' | 'Discrepancy Suspicion' | 'Packaging Defect' | 'General Question'>('Inquiry');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [consumerEmail, setConsumerEmail] = useState('');
  const [feedbackSent, setFeedbackSent] = useState(false);

  // Tab State in Consumer View
  const [activeTab, setActiveTab] = useState<'claim' | 'cert' | 'verification' | 'history' | 'feedback'>('claim');

  // Dynamic Passport URL
  const currentUrl = typeof window !== 'undefined' ? window.location.origin + window.location.pathname : 'https://greenproof.org/passport';
  const passportLiveUrl = `${currentUrl}?batch=${selectedBatch.batchNumber}&ref=${selectedBatch.id}`;

  const isMismatch = selectedBatch.claimBatchStatus === 'Claim–Batch Mismatch';
  const isConsistent = selectedBatch.verificationStatus === 'Evidence Consistent';
  const isReviewRequired = selectedBatch.verificationStatus === 'Review Required';
  const isPendingReverification = selectedBatch.verificationStatus === 'Pending Reverification';
  const isExpired = primaryCert?.sourceCheckStatus === 'Expired';

  const handleDownloadQR = () => {
    const svgElement = document.getElementById('passport-qr-code');
    if (!svgElement) return;
    const svgData = new XMLSerializer().serializeToString(svgElement);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx?.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.download = `GreenProof_QR_${selectedBatch.batchNumber}.png`;
      downloadLink.href = pngFile;
      downloadLink.click();
    };
    img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
  };

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackMessage) return;

    addFeedback({
      batchNumber: selectedBatch.batchNumber,
      productName: associatedProduct.name,
      category: feedbackCategory,
      message: feedbackMessage,
      consumerEmail: consumerEmail || undefined
    });

    setFeedbackSent(true);
    setFeedbackMessage('');
    setTimeout(() => setFeedbackSent(false), 5000);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Bar */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center font-bold">
            <QrCode className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
                Digital Environmental Product Passport & QR Code
              </h1>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-teal-50 text-teal-800 border border-teal-200">
                Live Public Passport
              </span>
            </div>
            <p className="text-xs text-slate-500">
              PAGE 5 — ระบบสร้าง QR Code ประจำล็อต และหน้าแสดงข้อมูลหนังสือเดินทางสิ่งแวดล้อมสำหรับผู้บริโภค
            </p>
          </div>
        </div>

        {/* Batch Picker */}
        <div className="flex items-center space-x-2">
          <span className="text-xs font-semibold text-slate-600">สลับเลือกล็อตทดสอบ:</span>
          <select
            value={selectedBatchId}
            onChange={e => setSelectedBatchId(e.target.value)}
            className="px-3 py-1.5 text-xs font-bold rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:outline-none"
          >
            {batches.map(b => (
              <option key={b.id} value={b.id}>
                {b.batchNumber} ({b.verificationStatus})
              </option>
            ))}
          </select>
        </div>
      </div>

      <LegalDisclaimer compact={true} />

      {/* Main Layout: Left QR Code Generator Box, Right Consumer Mobile DPP View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Producer QR Tools (4 Cols) */}
        <div className="lg:col-span-4 space-y-5">
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm space-y-4">
            <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center space-x-1.5">
              <QrCode className="w-4 h-4 text-emerald-600" />
              <span>รหัส QR ประจำล็อตการผลิต (Batch QR)</span>
            </h2>

            {/* QR Visual */}
            <div className="bg-slate-50 border-2 border-emerald-500/20 rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-inner">
              <div className="bg-white p-3 rounded-2xl shadow-md border border-slate-100">
                <QRCodeSVG
                  id="passport-qr-code"
                  value={passportLiveUrl}
                  size={190}
                  level="H"
                  includeMargin={true}
                />
              </div>

              <div className="mt-3 text-xs font-bold text-slate-900">
                {selectedBatch.batchNumber}
              </div>
              <div className="text-[10px] text-slate-500">
                {associatedProduct.name}
              </div>
              <div className="mt-2 text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-mono border border-emerald-200">
                Live URL Linked (สแกนเพื่อเปิดข้อมูล)
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-2">
              <button
                onClick={handleDownloadQR}
                className="w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm flex items-center justify-center space-x-1.5 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>ดาวน์โหลดภาพ QR Code (PNG)</span>
              </button>

              <button
                onClick={() => {
                  navigator.clipboard.writeText(passportLiveUrl);
                  alert('คัดลอกลิงก์ Passport สำหรับผู้บริโภคแล้ว!');
                }}
                className="w-full py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center justify-center space-x-1.5 transition-colors"
              >
                <Share2 className="w-4 h-4" />
                <span>คัดลอก URL ของ Passport</span>
              </button>
            </div>

            {/* Dynamic Status Update Feature Notice */}
            <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-[11px] text-blue-900 space-y-1">
              <div className="font-bold flex items-center space-x-1">
                <RefreshCw className="w-3.5 h-3.5 text-blue-600" />
                <span>QR Code Status Update (การอัปเดตสถานะอัตโนมัติ):</span>
              </div>
              <p className="text-[10px] text-blue-800 leading-relaxed">
                ผู้บริโภคสามารถสแกน QR Code เดิมบนบรรจุภัณฑ์เพื่อดูข้อมูลที่ปรับปรุงล่าสุดได้ตลอดเวลา หากสถานะของล็อตเปลี่ยนเป็น Review Required ข้อมูลบนหน้าพาสปอร์ตจะอัปเดตทันทีโดยไม่ต้องเปลี่ยนหรือพิมพ์ QR Code ใหม่
              </p>
            </div>

          </div>
        </div>

        {/* Right Column: Interactive Consumer Digital Passport View (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          
          {/* Consumer Mobile-like Passport Frame */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
            
            {/* Header Banner */}
            <div className="bg-gradient-to-r from-emerald-700 via-teal-700 to-emerald-800 text-white p-6 relative">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-[10px] font-bold tracking-wider uppercase bg-emerald-950/60 text-emerald-200 px-2 py-0.5 rounded-full inline-block mb-1">
                    DIGITAL ENVIRONMENTAL PRODUCT PASSPORT
                  </div>
                  <h2 className="text-xl font-black text-white tracking-tight">
                    {associatedProduct.name}
                  </h2>
                  <p className="text-xs text-emerald-100 mt-0.5">
                    ผู้ผลิต: {associatedProduct.companyName}
                  </p>
                </div>

                <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white">
                  <ShieldCheck className="w-7 h-7 text-emerald-200" />
                </div>
              </div>

              {/* Status Badge according to Verification & Rules */}
              <div className="mt-4 pt-3 border-t border-emerald-600/50 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-emerald-200">หมายเลขล็อต:</span>
                  <span className="font-mono font-bold text-xs bg-white text-slate-900 px-2 py-0.5 rounded-md">
                    {selectedBatch.batchNumber}
                  </span>
                  <span className="text-[11px] text-emerald-100">
                    (ผลิตเมื่อ {selectedBatch.productionDate})
                  </span>
                </div>

                {/* Live Status Pill */}
                <div>
                  {isConsistent ? (
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-white text-emerald-800 shadow-sm flex items-center space-x-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Evidence Consistent (หลักฐานสอดคล้อง)</span>
                    </span>
                  ) : isReviewRequired ? (
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-400 text-slate-900 shadow-sm flex items-center space-x-1 animate-pulse">
                      <AlertTriangle className="w-3.5 h-3.5 text-slate-900" />
                      <span>Review Required (อยู่ระหว่างการทบทวนข้อมูล)</span>
                    </span>
                  ) : isPendingReverification ? (
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-cyan-300 text-slate-900 shadow-sm flex items-center space-x-1">
                      <RefreshCw className="w-3.5 h-3.5 text-slate-900" />
                      <span>Pending Reverification (รอทบทวนผู้จัดส่งใหม่)</span>
                    </span>
                  ) : (
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-200 text-slate-800">
                      {selectedBatch.verificationStatus}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Mismatch or Alert Warning in Consumer View */}
            {isMismatch && (
              <div className="bg-amber-50 border-y border-amber-300 p-4 flex items-start space-x-3 text-xs text-amber-950">
                <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block text-sm text-amber-900">
                    ข้อสังเกตความไม่สอดคล้อง (Claim–Batch Mismatch Notice):
                  </span>
                  <p className="mt-0.5 leading-relaxed">
                    "ข้อมูลสัดส่วนวัสดุรีไซเคิลของล็อตนี้ ({selectedBatch.materialUsage.calculatedPercentage.toFixed(1)}%) ไม่สอดคล้องกับคุณสมบัติที่กล่าวอ้าง ({associatedProduct.claimedRecycledPercentage}%)" — ระบบ GreenProof ได้ส่งเรื่องเข้าสู่กระบวนการทบทวนหลักฐานเพิ่มเติม (Review Required) ทั้งนี้ ห้ามสรุปอัตโนมัติว่าผู้ผลิตกระทำผิดกฎหมาย
                  </p>
                </div>
              </div>
            )}

            {isExpired && (
              <div className="bg-rose-50 border-y border-rose-300 p-4 flex items-start space-x-3 text-xs text-rose-950">
                <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block text-sm text-rose-900">
                    ใบรับรอง มอก./มาตรฐาน หมดอายุแล้ว (Certificate Expired):
                  </span>
                  <p className="mt-0.5 leading-relaxed">
                    ใบรับรองที่เกี่ยวข้องกับสินค้านี้หมดอายุเมื่อ {primaryCert?.expiryDate} ระบบ GreenProof บันทึกสถานะ Expired ตามข้อมูลวันหมดอายุจริง
                  </p>
                </div>
              </div>
            )}

            {/* Navigation Tabs for Consumer */}
            <div className="border-b border-slate-200 px-6 pt-3 flex space-x-2 bg-slate-50/50">
              <button
                onClick={() => setActiveTab('claim')}
                className={`pb-3 px-3 text-xs font-bold border-b-2 transition-colors ${
                  activeTab === 'claim'
                    ? 'border-emerald-600 text-emerald-700'
                    : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                1. คุณสมบัติที่กล่าวอ้าง
              </button>
              <button
                onClick={() => setActiveTab('cert')}
                className={`pb-3 px-3 text-xs font-bold border-b-2 transition-colors ${
                  activeTab === 'cert'
                    ? 'border-emerald-600 text-emerald-700'
                    : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                2. ใบรับรองมาตรฐาน
              </button>
              <button
                onClick={() => setActiveTab('verification')}
                className={`pb-3 px-3 text-xs font-bold border-b-2 transition-colors ${
                  activeTab === 'verification'
                    ? 'border-emerald-600 text-emerald-700'
                    : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                3. ผลตรวจทาน GreenProof
              </button>
              <button
                onClick={() => setActiveTab('feedback')}
                className={`pb-3 px-3 text-xs font-bold border-b-2 transition-colors ${
                  activeTab === 'feedback'
                    ? 'border-emerald-600 text-emerald-700'
                    : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                4. ส่งข้อสอบถาม (Consumer Feedback)
              </button>
            </div>

            {/* Tab Contents */}
            <div className="p-6 space-y-4">
              
              {/* TAB 1: Environmental Claim */}
              {activeTab === 'claim' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                      Environmental Claim (คำกล่าวอ้างด้านสิ่งแวดล้อม)
                    </span>
                    <div className="text-sm font-extrabold text-slate-900">
                      มีส่วนประกอบของพลาสติกรีไซเคิล {associatedProduct.claimedRecycledPercentage}% โดยน้ำหนัก (rPET Post-Consumer Recycled)
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {associatedProduct.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="text-[10px] text-slate-400 block">ประเภทวัสดุ (Material Formulation):</span>
                      <span className="font-semibold text-slate-800">{associatedProduct.materialType}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="text-[10px] text-slate-400 block">สถานที่ผลิต (Manufacturing Facility):</span>
                      <span className="font-semibold text-slate-800">{associatedProduct.manufacturingLocation}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="text-[10px] text-slate-400 block">สัดส่วนที่คำนวณได้จริงในล็อตนี้:</span>
                      <span className={`font-mono font-bold ${isMismatch ? 'text-rose-600' : 'text-emerald-700'}`}>
                        {selectedBatch.materialUsage.calculatedPercentage.toFixed(1)}% โดยน้ำหนัก
                      </span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="text-[10px] text-slate-400 block">เอกสารผลทดสอบประกอบคำกล่าวอ้าง:</span>
                      <span className="font-semibold text-slate-800">{selectedBatch.testReportNumber} (Lab Passed)</span>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: Certification Information */}
              {activeTab === 'cert' && (
                <div className="space-y-4">
                  {associatedProduct.certificates.map(cert => (
                    <div key={cert.id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-3 text-xs">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="font-extrabold text-slate-900 text-sm">{cert.certType}</div>
                          <div className="text-slate-500 font-mono text-xs">{cert.certNumber}</div>
                        </div>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          cert.sourceCheckStatus === 'Source Verified'
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                            : cert.sourceCheckStatus === 'Expired'
                            ? 'bg-rose-100 text-rose-800 border border-rose-300'
                            : 'bg-amber-100 text-amber-800 border border-amber-300'
                        }`}>
                          {cert.sourceCheckStatus}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600">
                        <div>
                          <span className="text-slate-400 block">หน่วยงานรับรอง:</span>
                          <span className="font-medium text-slate-800">{cert.issuingBody}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block">วันหมดอายุใบรับรอง:</span>
                          <span className="font-medium text-slate-800">{cert.expiryDate}</span>
                        </div>
                      </div>

                      <div>
                        <span className="text-slate-400 block text-[11px]">ขอบเขตการรับรอง (Scope):</span>
                        <span className="text-slate-700 font-medium">{cert.scope}</span>
                      </div>

                      {cert.sourceVerificationUrl && (
                        <div className="pt-2 border-t border-slate-200">
                          <a
                            href={cert.sourceVerificationUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center space-x-1.5 text-emerald-700 font-bold hover:underline"
                          >
                            <span>ตรวจสอบความถูกต้องกับฐานข้อมูลทางการของผู้รับรอง</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* TAB 3: Verification Information (GreenProof) */}
              {activeTab === 'verification' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-800">สถานะการตรวจทานหลักฐานดิจิทัล:</span>
                      <span className="font-bold text-emerald-700">{selectedBatch.verificationStatus}</span>
                    </div>

                    <div className="text-[11px] text-slate-600 space-y-1">
                      <div>ตรวจทานล่าสุดเมื่อ: {selectedBatch.lastReviewedAt ? new Date(selectedBatch.lastReviewedAt).toLocaleDateString('th-TH') : 'บันทึกพร้อมการผลิต'}</div>
                      <div>ผู้ตรวจทาน: {selectedBatch.reviewedBy || 'ระบบตรวจทานอัตโนมัติ GreenProof Engine'}</div>
                      {selectedBatch.reviewNotes && (
                        <div className="p-2.5 rounded-lg bg-white border border-slate-200 mt-2">
                          <strong>บันทึกผลการตรวจสอบ:</strong> {selectedBatch.reviewNotes}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Explicit Mandatory Disclaimer */}
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-300 text-[11px] text-amber-900 flex items-start space-x-2">
                    <Info className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                    <span>
                      <strong>ประกาศสำคัญ:</strong> แพลตฟอร์ม GreenProof เป็นระบบติดตามหลักฐานความสอดคล้องของเอกสารเท่านั้น มิใช่ใบรับรองอย่างเป็นทางการจากหน่วยงานรัฐ และมิใช่การตัดสินความผิดทางกฎหมาย
                    </span>
                  </div>
                </div>
              )}

              {/* TAB 4: Consumer Feedback Form (Feature G) */}
              {activeTab === 'feedback' && (
                <div className="space-y-4">
                  <div className="border-b border-slate-100 pb-2">
                    <h3 className="text-xs font-bold text-slate-900 flex items-center space-x-1.5">
                      <HelpCircle className="w-4 h-4 text-emerald-600" />
                      <span>แจ้งข้อสอบถามหรือข้อสงสัยเกี่ยวกับผลิตภัณฑ์ (Consumer Feedback)</span>
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      ข้อสงสัยจะเข้าสู่ระบบการตรวจสอบภายในเพื่อความถูกต้อง โดยไม่แสดงเป็นข้อกล่าวหาต่อสาธารณะ
                    </p>
                  </div>

                  {feedbackSent ? (
                    <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-xs text-emerald-800 flex items-center space-x-2">
                      <Check className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                      <span>ขอบคุณสำหรับข้อมูล! ข้อสอบถามของคุณถูกส่งเข้าสู่ระบบตรวจสอบภายในเรียบร้อยแล้ว</span>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmitFeedback} className="space-y-3 text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block font-semibold text-slate-700 mb-1">ประเภทข้อสงสัย</label>
                          <select
                            value={feedbackCategory}
                            onChange={e => setFeedbackCategory(e.target.value as any)}
                            className="w-full px-3 py-1.5 rounded-xl border border-slate-200 bg-white"
                          >
                            <option value="Inquiry">สอบถามคุณสมบัติผลิตภัณฑ์</option>
                            <option value="Discrepancy Suspicion">มีข้อสงสัยเรื่องสัดส่วน/ฉลาก</option>
                            <option value="Packaging Defect">ปัญหาคุณภาพบรรจุภัณฑ์</option>
                            <option value="General Question">คำถามทั่วไป</option>
                          </select>
                        </div>
                        <div>
                          <label className="block font-semibold text-slate-700 mb-1">อีเมลติดต่อกลับ (ไม่บังคับ)</label>
                          <input
                            type="email"
                            value={consumerEmail}
                            onChange={e => setConsumerEmail(e.target.value)}
                            placeholder="your.email@example.com"
                            className="w-full px-3 py-1.5 rounded-xl border border-slate-200"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">
                          ข้อความหรือคำถามที่ต้องการแจ้ง <span className="text-rose-500">*</span>
                        </label>
                        <textarea
                          rows={3}
                          required
                          value={feedbackMessage}
                          onChange={e => setFeedbackMessage(e.target.value)}
                          placeholder="ระบุข้อความหรือข้อสงสัยที่ต้องการให้ผู้ผลิตและผู้ตรวจทานชี้แจง..."
                          className="w-full px-3 py-2 rounded-xl border border-slate-200"
                        />
                      </div>

                      <button
                        type="submit"
                        className="py-2 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-sm flex items-center space-x-1.5 transition-colors"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>ส่งข้อสอบถามเข้าสู่ระบบ</span>
                      </button>
                    </form>
                  )}
                </div>
              )}

            </div>

            {/* Footer of Passport */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 text-center text-[10px] text-slate-400">
              GreenProof Digital Product Passport — Cryptographically Hashed & Traceable
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

