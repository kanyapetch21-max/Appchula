import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Certificate, CertificateSourceStatus } from '../types';
import { 
  PackagePlus, 
  Upload, 
  FileText, 
  CheckCircle2, 
  Clock, 
  ExternalLink, 
  ShieldCheck, 
  AlertCircle,
  Building,
  Info,
  Calendar
} from 'lucide-react';
import { LegalDisclaimer } from '../components/LegalDisclaimer';

export const ProductRegistration: React.FC = () => {
  const { products, addProduct, currentUser } = useApp();

  // Form State
  const [name, setName] = useState('');
  const [productCode, setProductCode] = useState('');
  const [category, setCategory] = useState('บรรจุภัณฑ์พลาสติกสำหรับเครื่องดื่ม (Food Contact Grade)');
  const [description, setDescription] = useState('');
  const [materialType, setMaterialType] = useState('rPET (Recycled Polyethylene Terephthalate) + Virgin PET');
  const [claimedRecycledPercentage, setClaimedRecycledPercentage] = useState<number>(30);
  const [manufacturingLocation, setManufacturingLocation] = useState('โรงงานระยอง นิคมอุตสาหกรรมมาบตาพุด เลขที่ 88 หมู่ 3 ต.มาบตาพุด อ.เมือง จ.ระยอง');
  const [productionStartDate, setProductionStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [relevantStandards, setRelevantStandards] = useState('GRS 4.0 (Global Recycled Standard), มอก. 2955-2562, ISO 14021:2016');

  // Certificate Fields
  const [issuingBody, setIssuingBody] = useState('Control Union Certifications B.V.');
  const [certType, setCertType] = useState('Global Recycled Standard (GRS 4.0)');
  const [certNumber, setCertNumber] = useState('CU-884291-GRS-2024');
  const [issueDate, setIssueDate] = useState('2024-01-10');
  const [expiryDate, setExpiryDate] = useState('2025-12-31');
  const [scope, setScope] = useState('Post-Consumer Recycled PET Flakes & Bottles (30-50% recycled content) - Rayong Plant');
  const [sourceVerificationUrl, setSourceVerificationUrl] = useState('https://cert.controlunion.com/verify?c=CU-884291');
  const [certFileName, setCertFileName] = useState('GRS_Certified_Scope_Doc.pdf');

  // UI state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Rule: Must set status to Pending Source Verification upon document upload
    // ห้ามแสดงว่าใบรับรองได้รับการยืนยันแล้วจากการอัปโหลดเอกสารเพียงอย่างเดียว!
    const newCert: Certificate = {
      id: `CERT-${Date.now().toString().slice(-4)}`,
      productId: '',
      issuingBody,
      certType,
      certNumber,
      issueDate,
      expiryDate,
      scope,
      sourceVerificationUrl,
      sourceCheckStatus: 'Pending Source Verification', // Mandated by spec
      lastSourceCheckedAt: new Date().toISOString(),
      documentFileName: certFileName,
      fileHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      isOfficialStateCert: certType.includes('มอก.')
    };

    const standardsList = relevantStandards.split(',').map(s => s.trim()).filter(Boolean);

    setTimeout(() => {
      addProduct({
        productCode: productCode || `GP-${Date.now().toString().slice(-4)}`,
        name,
        companyId: currentUser.organizationId || 'COMP-001',
        companyName: currentUser.organization || 'GreenPack Solutions Co., Ltd.',
        category,
        description,
        materialType,
        claimedRecycledPercentage: Number(claimedRecycledPercentage),
        manufacturingLocation,
        productionStartDate,
        relevantStandards: standardsList,
        certificates: [newCert]
      });

      setIsSubmitting(false);
      setSuccessMessage(`ลงทะเบียนผลิตภัณฑ์ "${name}" สำเร็จ! เอกสารใบรับรองถูกบันทึกในสถานะ "Pending Source Verification" เพื่อรอตรวจสอบแหล่งข้อมูลต้นทาง`);
      
      // Reset form
      setName('');
      setProductCode('');
      setDescription('');
    }, 600);
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm">
        <div className="flex items-center space-x-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
            <PackagePlus className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
              ลงทะเบียนผลิตภัณฑ์และใบรับรอง (Product & Certificate Registration)
            </h1>
            <p className="text-xs text-slate-500">
              PAGE 2 — บันทึกคุณสมบัติด้านสิ่งแวดล้อมที่กล่าวอ้าง สัดส่วนวัสดุรีไซเคิล และเอกสารใบรับรองมาตรฐาน
            </p>
          </div>
        </div>

        <LegalDisclaimer compact={true} />
      </div>

      {successMessage && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center justify-between shadow-sm">
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
            <span>{successMessage}</span>
          </div>
          <button 
            onClick={() => setSuccessMessage(null)}
            className="text-emerald-700 hover:font-bold font-semibold underline text-[11px]"
          >
            ปิด
          </button>
        </div>
      )}

      {/* Main Grid: Form on Left, List on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Registration Form */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
              <span>แบบฟอร์มลงทะเบียนผลิตภัณฑ์ใหม่</span>
            </h2>
            <p className="text-xs text-slate-400">กรอกข้อมูลคุณสมบัติผลิตภัณฑ์และอัปโหลดใบรับรองที่เกี่ยวข้อง</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Row 1: Product Name & Code */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  ชื่อผลิตภัณฑ์ <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="เช่น EcoShield rPET Bottle 500ml"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  รหัสผลิตภัณฑ์ (Product SKU/Code) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={productCode}
                  onChange={e => setProductCode(e.target.value)}
                  placeholder="เช่น GP-RPET-500"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            {/* Row 2: Category & Company */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  ประเภทผลิตภัณฑ์
                </label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="บรรจุภัณฑ์พลาสติกสำหรับเครื่องดื่ม (Food Contact Grade)">บรรจุภัณฑ์พลาสติกสำหรับเครื่องดื่ม (Food Contact Grade)</option>
                  <option value="บรรจุภัณฑ์อาหารและถาดพลาสติกรีไซเคิล">บรรจุภัณฑ์อาหารและถาดพลาสติกรีไซเคิล</option>
                  <option value="ฟิล์มยืดและบรรจุภัณฑ์อุตสาหกรรม">ฟิล์มยืดและบรรจุภัณฑ์อุตสาหกรรม</option>
                  <option value="ขวดบรรจุเครื่องสำอางและของใช้ส่วนบุคคล">ขวดบรรจุเครื่องสำอางและของใช้ส่วนบุคคล</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  บริษัทผู้ผลิต
                </label>
                <div className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 border border-slate-200 text-slate-600 font-medium">
                  {currentUser.organization}
                </div>
              </div>
            </div>

            {/* Row 3: Material Type & Claimed % */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  ประเภทวัสดุ (Material Formulation)
                </label>
                <input
                  type="text"
                  required
                  value={materialType}
                  onChange={e => setMaterialType(e.target.value)}
                  placeholder="เช่น rPET + Virgin PET"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center justify-between">
                  <span>สัดส่วนวัสดุรีไซเคิลที่กล่าวอ้าง (%)</span>
                  <span className="text-emerald-600 font-bold">{claimedRecycledPercentage}% โดยน้ำหนัก</span>
                </label>
                <div className="flex items-center space-x-2">
                  <input
                    type="range"
                    min="5"
                    max="100"
                    step="5"
                    value={claimedRecycledPercentage}
                    onChange={e => setClaimedRecycledPercentage(Number(e.target.value))}
                    className="w-full accent-emerald-600"
                  />
                  <span className="text-xs font-mono font-bold w-12 text-center py-1 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg">
                    {claimedRecycledPercentage}%
                  </span>
                </div>
              </div>
            </div>

            {/* Row 4: Manufacturing Location */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                สถานที่ผลิต (โรงงาน / ขอบเขตการผลิต)
              </label>
              <input
                type="text"
                required
                value={manufacturingLocation}
                onChange={e => setManufacturingLocation(e.target.value)}
                placeholder="เช่น โรงงานระยอง นิคมอุตสาหกรรมมาบตาพุด"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Standards & Certifications Section */}
            <div className="bg-slate-50/80 p-4 rounded-xl border border-slate-200 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span className="text-xs font-bold text-slate-800">ระบบจัดการใบรับรองสิ่งแวดล้อม (Certificate Management)</span>
                </div>
                <span className="text-[10px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                  Pending Source Verification โดยอัตโนมัติ
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">ชื่อหน่วยงานรับรอง</label>
                  <input
                    type="text"
                    value={issuingBody}
                    onChange={e => setIssuingBody(e.target.value)}
                    className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">ประเภทการรับรอง / มาตรฐาน</label>
                  <input
                    type="text"
                    value={certType}
                    onChange={e => setCertType(e.target.value)}
                    className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">เลขที่ใบรับรอง</label>
                  <input
                    type="text"
                    value={certNumber}
                    onChange={e => setCertNumber(e.target.value)}
                    className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 bg-white"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">วันที่ออก</label>
                    <input
                      type="date"
                      value={issueDate}
                      onChange={e => setIssueDate(e.target.value)}
                      className="w-full px-2 py-1 text-xs rounded-lg border border-slate-200 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">วันหมดอายุ</label>
                    <input
                      type="date"
                      value={expiryDate}
                      onChange={e => setExpiryDate(e.target.value)}
                      className="w-full px-2 py-1 text-xs rounded-lg border border-slate-200 bg-white"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  ขอบเขตผลิตภัณฑ์ / โรงงานที่ระบุในใบรับรอง (Scope)
                </label>
                <input
                  type="text"
                  value={scope}
                  onChange={e => setScope(e.target.value)}
                  className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 bg-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  ลิงก์ตรวจสอบกับแหล่งข้อมูลต้นทาง (Source Verification Link)
                </label>
                <input
                  type="url"
                  value={sourceVerificationUrl}
                  onChange={e => setSourceVerificationUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 bg-white font-mono"
                />
              </div>

              {/* Upload Mock Preview */}
              <div className="border border-dashed border-emerald-300 rounded-xl p-3 bg-emerald-50/50 flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs">
                  <FileText className="w-5 h-5 text-emerald-600" />
                  <div>
                    <span className="font-semibold text-slate-800">{certFileName}</span>
                    <span className="text-[10px] text-slate-500 block">SHA-256: e3b0c44298fc1c14...</span>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-emerald-700 bg-white px-2 py-1 rounded border border-emerald-200">
                  เอกสารพร้อมแนบ
                </span>
              </div>

              {/* Mandatory Note according to Spec */}
              <div className="bg-amber-50 rounded-lg p-2.5 border border-amber-200 text-[11px] text-amber-800 flex items-start space-x-2">
                <Info className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>เกณฑ์ GreenProof:</strong> เมื่ออัปโหลดเอกสาร ระบบจะบันทึกสถานะเป็น <code>Pending Source Verification</code> เสมอ ห้ามแสดงว่าใบรับรองได้รับการยืนยันแล้วจากการอัปโหลดเอกสารเพียงอย่างเดียว
                </span>
              </div>

            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-md shadow-emerald-600/20 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>กำลังบันทึกข้อมูลและคำนวณค่า Hash...</span>
              ) : (
                <>
                  <PackagePlus className="w-4 h-4" />
                  <span>บันทึกและลงทะเบียนผลิตภัณฑ์</span>
                </>
              )}
            </button>

          </form>
        </div>

        {/* Existing Products & Certificates List */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
            <h2 className="text-sm font-bold text-slate-900 mb-1">
              ผลิตภัณฑ์ที่ลงทะเบียนในระบบ ({products.length})
            </h2>
            <p className="text-xs text-slate-400 mb-4">รายการสินค้าและสถานะการตรวจสอบแหล่งต้นทางของใบรับรอง</p>

            <div className="space-y-4">
              {products.map(p => (
                <div key={p.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                        {p.productCode}
                      </span>
                      <h3 className="text-xs font-bold text-slate-900 mt-1">{p.name}</h3>
                      <p className="text-[11px] text-slate-500">{p.category}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-extrabold text-emerald-600 block">
                        {p.claimedRecycledPercentage}%
                      </span>
                      <span className="text-[10px] text-slate-400">Recycled Claim</span>
                    </div>
                  </div>

                  {/* Certificates on this product */}
                  <div className="border-t border-slate-200/70 pt-2.5 space-y-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      ใบรับรองที่เชื่อมโยง
                    </span>
                    {p.certificates.map(cert => (
                      <div key={cert.id} className="p-2.5 rounded-lg bg-white border border-slate-200 text-[11px] space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-slate-800">{cert.certNumber}</span>
                          <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded border ${
                            cert.sourceCheckStatus === 'Source Verified'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : cert.sourceCheckStatus === 'Expired'
                              ? 'bg-rose-50 text-rose-700 border-rose-200'
                              : 'bg-amber-50 text-amber-700 border-amber-200'
                          }`}>
                            {cert.sourceCheckStatus}
                          </span>
                        </div>
                        <div className="text-slate-500 text-[10px]">
                          {cert.issuingBody} • หมดอายุ: {cert.expiryDate}
                        </div>
                        {cert.sourceVerificationUrl && (
                          <a 
                            href={cert.sourceVerificationUrl} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-[10px] text-emerald-600 hover:underline flex items-center space-x-1 pt-0.5"
                          >
                            <span>ตรวจสอบกับฐานข้อมูลต้นทาง</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        )}
                      </div>
                    ))}
                  </div>

                </div>
              ))}
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};

