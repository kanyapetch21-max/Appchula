import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { generateCompliancePDF } from '../utils/pdfGenerator';
import { 
  Scale, 
  FileText, 
  Download, 
  ShieldAlert, 
  CheckCircle2, 
  ExternalLink, 
  BookOpen, 
  AlertTriangle, 
  Printer, 
  Briefcase,
  FileCheck
} from 'lucide-react';
import { LegalDisclaimer } from '../components/LegalDisclaimer';

export const LegalCompliance: React.FC = () => {
  const { products, batches, receipts, selectedBatchId, setSelectedBatchId } = useApp();

  const selectedBatch = batches.find(b => b.id === selectedBatchId) || batches[0];
  const associatedProduct = products.find(p => p.id === selectedBatch?.productId) || products[0];
  const matchedReceipt = receipts.find(r => r.receiptNumber === selectedBatch?.receiptNumber);

  const [activeTab, setActiveTab] = useState<'references' | 'evidence_package' | 'pread_prep' | 'report'>('report');
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  const handleDownloadPDF = () => {
    setIsGeneratingPdf(true);
    setTimeout(() => {
      try {
        const doc = generateCompliancePDF(associatedProduct, selectedBatch, matchedReceipt);
        doc.save(`GreenProof_Compliance_Report_${selectedBatch.batchNumber}.pdf`);
      } catch (err) {
        console.error(err);
        alert('เกิดข้อผิดพลาดในการดาวน์โหลด PDF');
      } finally {
        setIsGeneratingPdf(false);
      }
    }, 500);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
            <Scale className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
                การปฏิบัติตามกฎหมายและเตรียมหลักฐาน (Legal Compliance Center)
              </h1>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300">
                พ.ร.บ. คุ้มครองผู้บริโภค พ.ศ. 2522
              </span>
            </div>
            <p className="text-xs text-slate-500">
              PAGE 8 — ระบบเตรียมหลักฐานตามมาตรา 22, 28, 29, Evidence Package, และส่งออกรายงาน Compliance Report (PDF)
            </p>
          </div>
        </div>

        {/* Batch Selector & PDF Action */}
        <div className="flex items-center space-x-2">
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

          <button
            onClick={handleDownloadPDF}
            disabled={isGeneratingPdf}
            className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm flex items-center space-x-1.5 transition-all disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            <span>{isGeneratingPdf ? 'กำลังสร้าง PDF...' : 'ดาวน์โหลดรายงาน PDF'}</span>
          </button>
        </div>
      </div>

      <LegalDisclaimer />

      {/* Tabs */}
      <div className="border-b border-slate-200 flex space-x-4">
        <button
          onClick={() => setActiveTab('report')}
          className={`pb-3 text-xs font-bold border-b-2 flex items-center space-x-1.5 transition-colors ${
            activeTab === 'report' ? 'border-emerald-600 text-emerald-800' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Compliance Report & Dossier</span>
        </button>

        <button
          onClick={() => setActiveTab('references')}
          className={`pb-3 text-xs font-bold border-b-2 flex items-center space-x-1.5 transition-colors ${
            activeTab === 'references' ? 'border-emerald-600 text-emerald-800' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>ฐานข้อมูลกฎหมาย (Legal Reference)</span>
        </button>

        <button
          onClick={() => setActiveTab('pread_prep')}
          className={`pb-3 text-xs font-bold border-b-2 flex items-center space-x-1.5 transition-colors ${
            activeTab === 'pread_prep' ? 'border-emerald-600 text-emerald-800' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Briefcase className="w-4 h-4" />
          <span>เตรียมยื่นขอความเห็นล่วงหน้า (มาตรา 29)</span>
        </button>
      </div>

      {/* TAB 1: Compliance Report View */}
      {activeTab === 'report' && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-2">
            <div>
              <div className="text-[10px] text-emerald-700 font-bold uppercase tracking-wider">
                GREENPROOF OFFICIAL COMPLIANCE DOSSIER
              </div>
              <h2 className="text-base font-extrabold text-slate-900">
                รายงานการตรวจสอบความสอดคล้องทางกฎหมายและการพิสูจน์ข้อความสิ่งแวดล้อม
              </h2>
              <p className="text-xs text-slate-400">
                สำหรับล็อตการผลิต: {selectedBatch.batchNumber} • ผลิตภัณฑ์: {associatedProduct.name}
              </p>
            </div>

            <button
              onClick={handleDownloadPDF}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center space-x-1.5 self-start"
            >
              <Printer className="w-4 h-4" />
              <span>พิมพ์ / ส่งออกเอกสาร PDF</span>
            </button>
          </div>

          {/* Section 1: Product & Claim */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              1. สรุปคุณสมบัติที่กล่าวอ้างและฐานการรับรอง (Claim & Certification Basis)
            </h3>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-[11px] text-slate-400 block">ชื่อผลิตภัณฑ์ / รหัสสินค้า:</span>
                <span className="font-semibold text-slate-800">{associatedProduct.name} ({associatedProduct.productCode})</span>
              </div>
              <div>
                <span className="text-[11px] text-slate-400 block">บริษัทผู้ผลิตและโรงงาน:</span>
                <span className="font-semibold text-slate-800">{associatedProduct.companyName} — {associatedProduct.manufacturingLocation}</span>
              </div>
              <div>
                <span className="text-[11px] text-slate-400 block">ข้อความที่กล่าวอ้างด้านสิ่งแวดล้อม:</span>
                <span className="font-bold text-emerald-800">มีส่วนประกอบของพลาสติกรีไซเคิล {associatedProduct.claimedRecycledPercentage}% โดยน้ำหนัก</span>
              </div>
              <div>
                <span className="text-[11px] text-slate-400 block">ใบรับรองมาตรฐานที่เกี่ยวข้อง:</span>
                <span className="font-semibold text-slate-800">{associatedProduct.certificates[0]?.certNumber} ({associatedProduct.certificates[0]?.certType})</span>
              </div>
            </div>
          </div>

          {/* Section 2: CPA Section 22, 28, 29 Assessment */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              2. การประเมินความสอดคล้องตาม พ.ร.บ. คุ้มครองผู้บริโภค พ.ศ. 2522
            </h3>
            <div className="space-y-3">
              
              {/* Section 22 */}
              <div className="p-4 rounded-xl border border-slate-200 bg-white text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 text-sm">
                    มาตรา 22: ข้อห้ามการโฆษณาที่เป็นเท็จ เกินจริง หรือทำให้เข้าใจผิดในสาระสำคัญ
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    selectedBatch.claimBatchStatus === 'Consistent'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-rose-100 text-rose-800'
                  }`}>
                    {selectedBatch.claimBatchStatus === 'Consistent' ? 'Substantiated (มีหลักฐานรองรับ)' : 'Risk Flagged (มีความเสี่ยง)'}
                  </span>
                </div>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  การประเมิน: คำกล่าวอ้าง "พลาสติกรีไซเคิล 30%" ในล็อตนี้คำนวณได้จริง <strong>{selectedBatch.materialUsage.calculatedPercentage.toFixed(1)}%</strong>
                  {selectedBatch.claimBatchStatus === 'Consistent' 
                    ? ' ข้อมูลสอดคล้องกับหลักฐานการรับเข้าวัตถุดิบและผลการทดสอบทางห้องปฏิบัติการ จึงไม่เข้าข่ายการโฆษณาเท็จหรือหลอกลวง'
                    : ' ตรวจพบความไม่สอดคล้อง (Claim–Batch Mismatch) อาจก่อให้เกิดความเสี่ยงต่อการเข้าใจผิดในสาระสำคัญ ต้องทบทวนก่อนเผยแพร่'}
                </p>
              </div>

              {/* Section 28 */}
              <div className="p-4 rounded-xl border border-slate-200 bg-white text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 text-sm">
                    มาตรา 28: อำนาจสั่งให้พิสูจน์ข้อความโฆษณา (Burden of Proof Readiness)
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                    Evidence Ready (พร้อมพิสูจน์)
                  </span>
                </div>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  ความพร้อมด้านพยานหลักฐาน: แพลตฟอร์มได้จัดเก็บและประทับเวลา (Timestamped) ของใบรับสินค้า {selectedBatch.receiptNumber}, ผลวิเคราะห์ {selectedBatch.testReportNumber}, และใบรับรอง GRS ไว้อย่างครบถ้วนพร้อมส่งมอบให้พนักงานเจ้าหน้าที่เมื่อมีคำสั่ง
                </p>
              </div>

              {/* Section 29 */}
              <div className="p-4 rounded-xl border border-slate-200 bg-white text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 text-sm">
                    มาตรา 29: การขอความเห็นล่วงหน้าจากคณะกรรมการว่าด้วยการโฆษณา (Pre-Ad Clearance)
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800">
                    Dossier Packaged
                  </span>
                </div>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  สถานะการเตรียมเอกสาร: ข้อมูลคุณสมบัติ บันทึกการผลิต และใบรับรองมาตรฐานถูกรวบรวมไว้ในรูปแบบที่พร้อมสำหรับผู้ประกอบธุรกิจในการนำไปยื่นขอความเห็นล่วงหน้าต่อ สคบ.
                </p>
              </div>

            </div>
          </div>

          {/* Section 3: Evidence Package Ledger */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              3. รายการหลักฐานในสำรับดิจิทัล (Evidence Package Components)
            </h3>
            <div className="border border-slate-200 rounded-xl overflow-hidden text-xs">
              <table className="w-full text-left">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold">
                  <tr>
                    <th className="py-2.5 px-3">ประเภทหลักฐาน</th>
                    <th className="py-2.5 px-3">เอกสาร / เลขที่อ้างอิง</th>
                    <th className="py-2.5 px-3">ค่า Cryptographic Hash (SHA-256)</th>
                    <th className="py-2.5 px-3 text-right">สถานะ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-slate-800">ใบรับรองสิ่งแวดล้อม</td>
                    <td className="py-2.5 px-3">{associatedProduct.certificates[0]?.certNumber}</td>
                    <td className="py-2.5 px-3 font-mono text-[10px] text-slate-500">{associatedProduct.certificates[0]?.fileHash}</td>
                    <td className="py-2.5 px-3 text-right text-emerald-600 font-bold">Verified</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-slate-800">ใบรับมอบวัตถุดิบรีไซเคิล</td>
                    <td className="py-2.5 px-3">{selectedBatch.receiptNumber}</td>
                    <td className="py-2.5 px-3 font-mono text-[10px] text-slate-500">{selectedBatch.receiptDocHash}</td>
                    <td className="py-2.5 px-3 text-right text-emerald-600 font-bold">Verified</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-slate-800">ผลการทดสอบความปลอดภัย</td>
                    <td className="py-2.5 px-3">{selectedBatch.testReportNumber}</td>
                    <td className="py-2.5 px-3 font-mono text-[10px] text-slate-500">{selectedBatch.testReportHash}</td>
                    <td className="py-2.5 px-3 text-right text-emerald-600 font-bold">Verified</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: Legal References */}
      {activeTab === 'references' && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-5">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-sm font-bold text-slate-900">
              ข้อกฎหมายที่เกี่ยวข้อง: พระราชบัญญัติคุ้มครองผู้บริโภค พ.ศ. 2522
            </h2>
            <p className="text-xs text-slate-400">หมวด 2 การคุ้มครองผู้บริโภคในด้านการโฆษณา</p>
          </div>

          <div className="space-y-4 text-xs">
            
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="font-bold text-slate-900 text-sm block">
                มาตรา 22 (ข้อห้ามโฆษณาเป็นเท็จ/หลอกลวง)
              </span>
              <p className="text-slate-700 leading-relaxed font-serif text-[13px]">
                "การโฆษณาจะต้องไม่ใช้ข้อความที่เป็นการไม่เป็นธรรมต่อผู้บริโภคหรือใช้ข้อความที่อาจก่อให้เกิดผลเสียต่อสังคมเป็นส่วนรวม ทั้งนี้ ไม่ว่าข้อความดังกล่าวนั้นจะเป็นข้อความที่เกี่ยวกับแหล่งกำเนิด สภาพ คุณภาพ ปริมาณ หรือสาระสำคัญประการใดประการหนึ่งแห่งสินค้าหรือบริการ..."
              </p>
              <div className="text-[11px] text-emerald-800 bg-emerald-50 p-2 rounded-lg">
                <strong>การประยุกต์ใช้ใน GreenProof:</strong> ป้องกันไม่ให้สินค้าที่มีสัดส่วนรีไซเคิลไม่ถึงเกณฑ์ที่โฆษณา (เช่น มี 20% แต่โฆษณา 30%) ถูกปล่อยสู่ตลาดโดยไม่มีการแจ้งเตือน
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="font-bold text-slate-900 text-sm block">
                มาตรา 28 (อำนาจสั่งให้พิสูจน์ข้อความ)
              </span>
              <p className="text-slate-700 leading-relaxed font-serif text-[13px]">
                "ในกรณีที่คณะกรรมการว่าด้วยการโฆษณาเห็นว่าข้อความใดในการโฆษณาเป็นการฝ่าฝืนมาตรา 22 หรือมีเหตุอันควรสงสัย คณะกรรมการว่าด้วยการโฆษณามีอำนาจสั่งให้ผู้โฆษณาพิสูจน์ความจริงของข้อความนั้นได้ ภายในระยะเวลาที่กำหนด..."
              </p>
              <div className="text-[11px] text-emerald-800 bg-emerald-50 p-2 rounded-lg">
                <strong>การประยุกต์ใช้ใน GreenProof:</strong> ให้ผู้ผลิตมีสำรับหลักฐาน (Evidence Package) ที่มีค่าดิจิทัลแฮชรับรอง พร้อมส่งมอบทันทีหากถูกเรียกตรวจสอบ
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="font-bold text-slate-900 text-sm block">
                มาตรา 29 (การขอความเห็นชอบล่วงหน้า)
              </span>
              <p className="text-slate-700 leading-relaxed font-serif text-[13px]">
                "ผู้ประกอบธุรกิจหรือผู้จัดทำโฆษณาประสงค์จะทราบว่าข้อความโฆษณาที่ตนจะใช้จะขัดต่อพระราชบัญญัตินี้หรือไม่ อาจขอให้คณะกรรมการว่าด้วยการโฆษณาพิจารณาให้ความเห็นก่อนการโฆษณาได้..."
              </p>
              <div className="text-[11px] text-emerald-800 bg-emerald-50 p-2 rounded-lg">
                <strong>การประยุกต์ใช้ใน GreenProof:</strong> ช่วยสรุปข้อมูลคุณสมบัติทางเทคนิคของบรรจุภัณฑ์เพื่อใช้ประกอบคำขอความเห็นตามมาตรา 29
              </div>
            </div>

          </div>
        </div>
      )}

      {/* TAB 3: Pre-Ad Preparation */}
      {activeTab === 'pread_prep' && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-5">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-sm font-bold text-slate-900">
              การจัดเตรียมข้อมูลสำหรับการขอความเห็นตามมาตรา 29 (Pre-Advertising Consultation Preparation)
            </h2>
            <p className="text-xs text-slate-400">ระบบช่วยจัดเรียงเอกสารสำหรับการยื่นต่อสำนักงานคณะกรรมการคุ้มครองผู้บริโภค (สคบ.)</p>
          </div>

          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2">
              <div className="flex items-center space-x-2 text-emerald-800 font-bold">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>ความพร้อมของข้อมูลสำหรับยื่นขอความเห็นชอบ: พร้อมยื่น (Ready)</span>
              </div>
              <p className="text-[11px] text-emerald-950 leading-relaxed">
                ผลิตภัณฑ์ "{associatedProduct.name}" มีหลักฐานสนับสนุนสัดส่วน {associatedProduct.claimedRecycledPercentage}% ครบทั้ง 4 ด้าน: ใบรับรองมาตรฐาน, ใบกำกับการรับมอบวัตถุดิบ, เอกสารผลทดสอบความปลอดภัย, และบันทึก Mass-Balance รายล็อต
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <span className="font-bold text-slate-800 block">เอกสารที่เตรียมไว้ในสำรับ:</span>
                <ul className="list-disc pl-4 space-y-1 text-slate-600 text-[11px]">
                  <li>แบบฟอร์มคำขอความเห็นชอบข้อความโฆษณา</li>
                  <li>คำอธิบายข้อความสิ่งแวดล้อม ("พลาสติกรีไซเคิล 30%")</li>
                  <li>ใบรับรอง GRS เลขที่ {associatedProduct.certificates[0]?.certNumber}</li>
                  <li>รายงานผลการทดสอบสารสกัดตาม มอก. 2955</li>
                  <li>บันทึกบัญชีสมดุลมวลสาร (Mass-Balance Log)</li>
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <span className="font-bold text-slate-800 block">ขั้นตอนการดำเนินการถัดไป:</span>
                <ol className="list-decimal pl-4 space-y-1 text-slate-600 text-[11px]">
                  <li>ดาวน์โหลดรายงาน GreenProof Compliance Report (PDF)</li>
                  <li>แนบหลักฐานไฟล์ดิจิทัลพร้อมรหัสแฮช</li>
                  <li>ยื่นคำขออย่างเป็นทางการต่อกองคุ้มครองผู้บริโภคด้านโฆษณา (สคบ.)</li>
                  <li>รอหนังสือแจ้งผลการพิจารณาความเห็นชอบ</li>
                </ol>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

