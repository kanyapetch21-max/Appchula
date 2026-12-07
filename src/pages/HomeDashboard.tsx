import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Package, 
  Layers, 
  CheckCircle, 
  Clock, 
  AlertTriangle, 
  PlusCircle, 
  QrCode, 
  FileText, 
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Building,
  Calendar,
  AlertOctagon
} from 'lucide-react';
import { LegalDisclaimer } from '../components/LegalDisclaimer';

export const HomeDashboard: React.FC = () => {
  const { 
    currentUser, 
    products, 
    batches, 
    notifications, 
    auditLogs, 
    setActivePage, 
    setSelectedBatchId 
  } = useApp();

  // Filter products/batches by company if manufacturer
  const isManufacturer = currentUser.role === 'manufacturer';
  const companyProducts = isManufacturer 
    ? products.filter(p => p.companyId === currentUser.organizationId || p.companyName === currentUser.organization)
    : products;

  const companyBatches = isManufacturer
    ? batches.filter(b => companyProducts.some(p => p.id === b.productId))
    : batches;

  const totalProducts = companyProducts.length;
  const totalBatches = companyBatches.length;
  const verifiedBatches = companyBatches.filter(b => b.verificationStatus === 'Evidence Consistent').length;
  const pendingReviewBatches = companyBatches.filter(b => 
    b.verificationStatus === 'Pending Review' || 
    b.verificationStatus === 'Review Required' ||
    b.verificationStatus === 'Pending Reverification' ||
    b.verificationStatus === 'Evidence Incomplete'
  ).length;

  // Expiring Certificates check (within 90 days or already expired)
  const allCerts = companyProducts.flatMap(p => p.certificates.map(c => ({ ...c, productName: p.name })));
  const expiringOrExpiredCerts = allCerts.filter(c => {
    const expiry = new Date(c.expiryDate);
    const now = new Date();
    const diffDays = Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 3600 * 24));
    return diffDays <= 90;
  });

  const recentAudits = auditLogs.slice(0, 5);

  return (
    <div className="space-y-6">
      
      {/* Top Welcome & Mode Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-semibold text-emerald-600 mb-1">
            <Building className="w-4 h-4" />
            <span>{currentUser.organization}</span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-500">บทบาท: {currentUser.title || currentUser.role}</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            แดชบอร์ดติดตามหลักฐานสิ่งแวดล้อม (Environmental Passport Dashboard)
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            เชื่อมโยงข้อมูลใบรับรองมาตรฐาน • หลักฐานวัตถุดิบรายล็อต • ประวัติการตรวจสอบที่โปร่งใส
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setActivePage('products')}
            className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm shadow-emerald-600/20 flex items-center space-x-1.5 transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>เพิ่มผลิตภัณฑ์</span>
          </button>
          <button
            onClick={() => setActivePage('batches')}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold shadow-sm flex items-center space-x-1.5 transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>เพิ่มล็อตการผลิต</span>
          </button>
          <button
            onClick={() => setActivePage('passport')}
            className="px-3.5 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-sm flex items-center space-x-1.5 transition-all"
          >
            <QrCode className="w-4 h-4 text-emerald-600" />
            <span>สร้าง / สแกน QR Code</span>
          </button>
          <button
            onClick={() => setActivePage('compliance')}
            className="px-3.5 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-sm flex items-center space-x-1.5 transition-all"
          >
            <FileText className="w-4 h-4 text-emerald-600" />
            <span>ดูรายงาน (Reports)</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: Registered Products */}
        <div 
          onClick={() => setActivePage('products')}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:border-emerald-300 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">ผลิตภัณฑ์ที่ลงทะเบียน</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Package className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-black text-slate-900">{totalProducts}</span>
            <span className="text-xs text-slate-400">รายการ</span>
          </div>
          <div className="mt-2 text-[11px] text-emerald-600 flex items-center space-x-1">
            <span>ครอบคลุมบรรจุภัณฑ์พลาสติกรีไซเคิล</span>
          </div>
        </div>

        {/* Card 2: Production Batches */}
        <div 
          onClick={() => setActivePage('batches')}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:border-emerald-300 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">ล็อตการผลิตทั้งหมด</span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Layers className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-black text-slate-900">{totalBatches}</span>
            <span className="text-xs text-slate-400">ล็อต</span>
          </div>
          <div className="mt-2 text-[11px] text-slate-500 flex items-center space-x-1">
            <span>คำนวณ Mass-Balance รายล็อต</span>
          </div>
        </div>

        {/* Card 3: Verified Consistent */}
        <div 
          onClick={() => setActivePage('batches')}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:border-emerald-300 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">ตรวจทานแล้ว (Evidence Consistent)</span>
            <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <CheckCircle className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-black text-emerald-600">{verifiedBatches}</span>
            <span className="text-xs text-slate-400">ล็อต</span>
          </div>
          <div className="mt-2 text-[11px] text-teal-600 flex items-center space-x-1">
            <span>มีเอกสารและสัดส่วนตรงตามคำอ้าง</span>
          </div>
        </div>

        {/* Card 4: Pending / Review Required */}
        <div 
          onClick={() => setActivePage('evidence')}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:border-amber-300 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">รอตรวจสอบ / ต้องทบทวน</span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-black text-amber-600">{pendingReviewBatches}</span>
            <span className="text-xs text-slate-400">รายการ</span>
          </div>
          <div className="mt-2 text-[11px] text-amber-600 flex items-center space-x-1">
            <span>ต้องการการตรวจทานโดยผู้ตรวจทาน</span>
          </div>
        </div>

      </div>

      {/* Main 2-Column Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Expiring Certificates & Active Batches */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Expiring / Expired Certificates Alert Box */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                <h2 className="text-sm font-bold text-slate-900">
                  การติดตามใบรับรองที่ใกล้หมดอายุ / หมดอายุ (Certificate Expiry Tracking)
                </h2>
              </div>
              <button 
                onClick={() => setActivePage('continuous')}
                className="text-xs text-emerald-600 hover:underline flex items-center space-x-1"
              >
                <span>ดูทั้งหมด</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {expiringOrExpiredCerts.length === 0 ? (
              <div className="p-4 rounded-xl bg-slate-50 text-center text-xs text-slate-500">
                ไม่มีใบรับรองที่ใกล้หมดอายุในระยะ 90 วัน
              </div>
            ) : (
              <div className="space-y-3">
                {expiringOrExpiredCerts.map((cert) => {
                  const expiry = new Date(cert.expiryDate);
                  const now = new Date();
                  const diffDays = Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 3600 * 24));
                  const isExpired = diffDays <= 0 || cert.sourceCheckStatus === 'Expired';

                  return (
                    <div 
                      key={cert.id}
                      className={`p-3.5 rounded-xl border flex items-center justify-between ${
                        isExpired 
                          ? 'bg-rose-50/60 border-rose-200 text-rose-900' 
                          : 'bg-amber-50/60 border-amber-200 text-amber-900'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                            isExpired ? 'bg-rose-600 text-white' : 'bg-amber-500 text-white'
                          }`}>
                            {isExpired ? 'EXPIRED' : `หมดอายุในอีก ${diffDays} วัน`}
                          </span>
                          <span className="text-xs font-bold text-slate-900">{cert.certNumber}</span>
                          <span className="text-xs text-slate-500">({cert.certType})</span>
                        </div>
                        <div className="text-[11px] text-slate-600">
                          ผลิตภัณฑ์: <span className="font-medium text-slate-800">{cert.productName}</span> | ผู้ออก: {cert.issuingBody}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          วันหมดอายุตามเอกสาร: {cert.expiryDate} • แหล่งตรวจสอบ: {cert.sourceVerificationUrl}
                        </div>
                      </div>

                      <button
                        onClick={() => setActivePage('continuous')}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border shadow-sm hover:bg-slate-50 transition-colors"
                      >
                        จัดการใบรับรอง
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Recent Batches Quick Overview */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  ล็อตการผลิตล่าสุดและการตรวจสอบ (Recent Production Batches)
                </h2>
                <p className="text-[11px] text-slate-500">แสดงผลการคำนวณสัดส่วนและสถานะการตรวจทาน</p>
              </div>
              <button 
                onClick={() => setActivePage('batches')}
                className="text-xs text-emerald-600 hover:underline flex items-center space-x-1"
              >
                <span>ดูล็อตทั้งหมด</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-400 font-medium">
                    <th className="pb-2.5">หมายเลขล็อต</th>
                    <th className="pb-2.5">ผลิตภัณฑ์</th>
                    <th className="pb-2.5 text-center">สัดส่วนจริง vs คำกล่าวอ้าง</th>
                    <th className="pb-2.5 text-center">สถานะการตรวจทาน</th>
                    <th className="pb-2.5 text-right">ดำเนินการ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {companyBatches.slice(0, 4).map(b => {
                    const isMismatch = b.claimBatchStatus === 'Claim–Batch Mismatch';

                    return (
                      <tr key={b.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3 font-semibold text-slate-900">
                          {b.batchNumber}
                          <div className="text-[10px] text-slate-400 font-normal">ผลิตเมื่อ {b.productionDate}</div>
                        </td>
                        <td className="py-3 text-slate-700">
                          {b.productName}
                        </td>
                        <td className="py-3 text-center">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold ${
                            isMismatch ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                          }`}>
                            {b.materialUsage.calculatedPercentage.toFixed(1)}% 
                            <span className="font-normal text-slate-500 ml-1">(เป้าหมาย 30%)</span>
                          </span>
                        </td>
                        <td className="py-3 text-center">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            b.verificationStatus === 'Evidence Consistent' 
                              ? 'bg-emerald-100 text-emerald-800'
                              : b.verificationStatus === 'Review Required'
                              ? 'bg-amber-100 text-amber-800 animate-pulse'
                              : b.verificationStatus === 'Pending Reverification'
                              ? 'bg-cyan-100 text-cyan-800'
                              : 'bg-slate-100 text-slate-700'
                          }`}>
                            {b.verificationStatus}
                          </span>
                        </td>
                        <td className="py-3 text-right">
                          <button
                            onClick={() => {
                              setSelectedBatchId(b.id);
                              setActivePage('passport');
                            }}
                            className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50 transition-colors"
                            title="เปิดพาสปอร์ตสินค้า"
                          >
                            <QrCode className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Right 1 Col: Audit Trail & Integrity Check */}
        <div className="space-y-6">
          
          {/* Transparency & Recent Product Changes */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <h2 className="text-sm font-bold text-slate-900">
                  ประวัติการเปลี่ยนแปลงล่าสุด (Audit Trail)
                </h2>
              </div>
              <button 
                onClick={() => setActivePage('transparency')}
                className="text-xs text-emerald-600 hover:underline"
              >
                ดูทั้งหมด
              </button>
            </div>

            <div className="space-y-3">
              {recentAudits.map((log) => (
                <div key={log.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900">{log.action}</span>
                    <span className="text-[10px] text-slate-400">
                      {new Date(log.timestamp).toLocaleDateString('th-TH')}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    {log.newValue}
                  </p>
                  <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
                    <span>โดย: {log.userName}</span>
                    <span className="font-mono text-emerald-700 bg-emerald-50 px-1 rounded">
                      Hash: {log.fileHash ? `${log.fileHash.slice(0, 8)}...` : 'N/A'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Legal Notice */}
          <LegalDisclaimer compact={true} />

        </div>

      </div>

    </div>
  );
};

