import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Layers, 
  Plus, 
  AlertTriangle, 
  CheckCircle2, 
  Calculator, 
  FileCheck, 
  Info, 
  QrCode, 
  ArrowUpRight,
  ShieldAlert,
  Search,
  Filter
} from 'lucide-react';
import { LegalDisclaimer } from '../components/LegalDisclaimer';

export const BatchTracking: React.FC = () => {
  const { 
    batches, 
    products, 
    addBatch, 
    setSelectedBatchId, 
    setActivePage 
  } = useApp();

  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  // Form State
  const [productId, setProductId] = useState(products[0]?.id || 'PROD-001');
  const [batchNumber, setBatchNumber] = useState(`LOT-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}${String(new Date().getDate()).padStart(2, '0')}-N`);
  const [productionDate, setProductionDate] = useState(new Date().toISOString().split('T')[0]);
  const [productionVolumeUnits, setProductionVolumeUnits] = useState(50000);
  
  // Weights (kg)
  const [recycledWeightKg, setRecycledWeightKg] = useState(300);
  const [virginWeightKg, setVirginWeightKg] = useState(680);
  const [otherWeightKg, setOtherWeightKg] = useState(20);
  
  // Supplier & Docs
  const [supplierName, setSupplierName] = useState('EcoCycle Thai Materials Ltd.');
  const [rawMaterialBatchNumber, setRawMaterialBatchNumber] = useState('RAW-REC-2024-9988');
  const [receiptNumber, setReceiptNumber] = useState('DO-2024-0910-12');
  const [testReportNumber, setTestReportNumber] = useState('TR-SGS-2024-9901');
  const [notes, setNotes] = useState('');

  // Live Calculation
  const totalWeight = Number(recycledWeightKg) + Number(virginWeightKg) + Number(otherWeightKg);
  const calculatedPercentage = totalWeight > 0 ? (Number(recycledWeightKg) / totalWeight) * 100 : 0;
  
  const selectedProduct = products.find(p => p.id === productId) || products[0];
  const claimedPercentage = selectedProduct ? selectedProduct.claimedRecycledPercentage : 30;
  const isMismatch = calculatedPercentage < (claimedPercentage - 1.0);

  const handleCreateBatch = (e: React.FormEvent) => {
    e.preventDefault();
    addBatch({
      productId,
      batchNumber,
      productionDate,
      productionVolumeUnits,
      recycledWeightKg,
      virginWeightKg,
      otherWeightKg,
      supplierName,
      rawMaterialBatchNumber,
      receiptNumber,
      testReportNumber,
      receiptDocFileName: `${receiptNumber}_DeliveryReceipt.pdf`,
      testReportFileName: `${testReportNumber}_LabReport.pdf`,
      notes
    });

    setShowAddModal(false);
  };

  // Quick Preset buttons for testing
  const setPresetConsistent = () => {
    setRecycledWeightKg(300);
    setVirginWeightKg(680);
    setOtherWeightKg(20);
  };

  const setPresetMismatch = () => {
    setRecycledWeightKg(200); // 200 / 1000 = 20% vs 30% claim!
    setVirginWeightKg(780);
    setOtherWeightKg(20);
  };

  // Filter batches
  const filteredBatches = batches.filter(b => {
    const matchesSearch = b.batchNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          b.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          b.supplierName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || 
                          (filterStatus === 'mismatch' && b.claimBatchStatus === 'Claim–Batch Mismatch') ||
                          (filterStatus === 'consistent' && b.verificationStatus === 'Evidence Consistent') ||
                          (filterStatus === 'pending' && b.verificationStatus.includes('Pending'));
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      
      {/* Top Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
              ติดตามการผลิตรายล็อต (Batch Tracking & Mass-Balance)
            </h1>
            <p className="text-xs text-slate-500">
              PAGE 3 — บันทึกข้อมูลวัตถุดิบรายล็อต คำนวณสัดส่วนรีไซเคิลจริง และตรวจจับความไม่สอดคล้องอัตโนมัติ
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-md shadow-emerald-600/20 flex items-center space-x-2 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>เพิ่มล็อตการผลิตใหม่</span>
        </button>
      </div>

      <LegalDisclaimer compact={true} />

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="ค้นหาหมายเลขล็อต, สินค้า, หรือผู้จัดส่ง..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value)}
            className="px-3 py-1.5 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none"
          >
            <option value="all">แสดงทุกล็อตการผลิต ({batches.length})</option>
            <option value="mismatch">เฉพาะที่มี Claim–Batch Mismatch</option>
            <option value="consistent">เฉพาะ Evidence Consistent (ผ่านแล้ว)</option>
            <option value="pending">เฉพาะรอการตรวจทาน (Pending)</option>
          </select>
        </div>
      </div>

      {/* Batches Table List */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div className="text-xs font-bold text-slate-800">
            รายการล็อตการผลิตทั้งหมด ({filteredBatches.length} ล็อต)
          </div>
          <span className="text-[11px] text-slate-400">
            ระบบคำนวณสัดส่วนแบบ Mass Balance พร้อมเกณฑ์สูญเสีย (Process Loss ±2%)
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold">
                <th className="py-3 px-4">ล็อต / วันที่ผลิต</th>
                <th className="py-3 px-4">ผลิตภัณฑ์ & คำกล่าวอ้าง</th>
                <th className="py-3 px-4">การใช้วัตถุดิบ (กก.)</th>
                <th className="py-3 px-4 text-center">สัดส่วนจริง (Actual %)</th>
                <th className="py-3 px-4 text-center">การตรวจจับความสอดคล้อง</th>
                <th className="py-3 px-4 text-center">สถานะการตรวจทาน</th>
                <th className="py-3 px-4 text-right">ดำเนินการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredBatches.map(batch => {
                const isMismatchDetected = batch.claimBatchStatus === 'Claim–Batch Mismatch';
                const isPendingReverification = batch.verificationStatus === 'Pending Reverification';

                return (
                  <tr key={batch.id} className="hover:bg-slate-50/80 transition-colors">
                    {/* Batch Number & Date */}
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900">{batch.batchNumber}</div>
                      <div className="text-[10px] text-slate-400">
                        ผลิตเมื่อ {batch.productionDate} • {batch.productionVolumeUnits.toLocaleString()} ชิ้น
                      </div>
                      <div className="text-[10px] text-emerald-700 font-mono mt-0.5">
                        Supplier: {batch.supplierName.slice(0, 26)}
                      </div>
                    </td>

                    {/* Product & Claim */}
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-slate-800">{batch.productName}</div>
                      <div className="text-[10px] text-slate-500">
                        เป้าหมายตามฉลาก: <span className="font-bold text-slate-700">30% Recycled Content</span>
                      </div>
                    </td>

                    {/* Raw Material Usage */}
                    <td className="py-3.5 px-4">
                      <div className="text-[11px] font-mono">
                        <span className="text-emerald-700 font-bold">rPET: {batch.materialUsage.recycledWeightKg} kg</span> / 
                        <span className="text-slate-600"> Virgin: {batch.materialUsage.virginWeightKg} kg</span>
                      </div>
                      <div className="text-[10px] text-slate-400">
                        ยอดรวม: {batch.materialUsage.totalMaterialWeightKg} kg
                      </div>
                    </td>

                    {/* Calculated Actual % */}
                    <td className="py-3.5 px-4 text-center">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-black ${
                        isMismatchDetected 
                          ? 'bg-rose-100 text-rose-800 border border-rose-300' 
                          : 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                      }`}>
                        {batch.materialUsage.calculatedPercentage.toFixed(1)}%
                      </span>
                      <span className="block text-[9px] text-slate-400 mt-0.5">
                        เกณฑ์สูญเสีย ±{batch.materialUsage.lossTolerancePercentage}%
                      </span>
                    </td>

                    {/* Mismatch Alert Badge */}
                    <td className="py-3.5 px-4 text-center">
                      {isMismatchDetected ? (
                        <div className="inline-flex flex-col items-center">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-white flex items-center space-x-1 shadow-sm">
                            <AlertTriangle className="w-3 h-3" />
                            <span>Claim–Batch Mismatch</span>
                          </span>
                          <span className="text-[9px] text-amber-700 mt-1 max-w-[150px] leading-tight">
                            ข้อมูลสัดส่วนวัสดุรีไซเคิลของล็อตนี้ไม่สอดคล้องกับคุณสมบัติที่กล่าวอ้าง
                          </span>
                        </div>
                      ) : isPendingReverification ? (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-100 text-cyan-800 border border-cyan-300">
                          Supplier Changed
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 flex items-center space-x-1 justify-center">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Consistent (สอดคล้อง)</span>
                        </span>
                      )}
                    </td>

                    {/* Verification Status */}
                    <td className="py-3.5 px-4 text-center">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        batch.verificationStatus === 'Evidence Consistent'
                          ? 'bg-emerald-100 text-emerald-800'
                          : batch.verificationStatus === 'Review Required'
                          ? 'bg-rose-100 text-rose-800 animate-pulse'
                          : batch.verificationStatus === 'Pending Reverification'
                          ? 'bg-cyan-100 text-cyan-800'
                          : 'bg-slate-100 text-slate-700'
                      }`}>
                        {batch.verificationStatus}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right space-x-1">
                      <button
                        onClick={() => {
                          setSelectedBatchId(batch.id);
                          setActivePage('evidence');
                        }}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                        title="ตรวจทานเอกสารในศูนย์หลักฐาน"
                      >
                        ตรวจทาน
                      </button>
                      <button
                        onClick={() => {
                          setSelectedBatchId(batch.id);
                          setActivePage('passport');
                        }}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-emerald-50 hover:bg-emerald-100 text-emerald-700 transition-colors"
                        title="ดู QR Code พาสปอร์ต"
                      >
                        QR Code
                      </button>
                    </td>

                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: Add New Batch */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto space-y-5 animate-in fade-in zoom-in duration-150">
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                <Layers className="w-5 h-5 text-emerald-600" />
                <h3 className="text-base font-extrabold text-slate-900">เพิ่มล็อตการผลิตใหม่ (Add Batch)</h3>
              </div>
              <button 
                onClick={() => setShowAddModal(false)}
                className="w-7 h-7 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 flex items-center justify-center font-bold text-xs"
              >
                ✕
              </button>
            </div>

            {/* Quick Presets for Evaluator */}
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700">สูตรจำลองเพื่อทดสอบระบบ:</span>
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={setPresetConsistent}
                  className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                >
                  สูตร 30% (สอดคล้อง)
                </button>
                <button
                  type="button"
                  onClick={setPresetMismatch}
                  className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-100 text-amber-800 hover:bg-amber-200"
                >
                  สูตร 20% (ทดสอบ Mismatch)
                </button>
              </div>
            </div>

            <form onSubmit={handleCreateBatch} className="space-y-4">
              
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">ผลิตภัณฑ์ที่เกี่ยวข้อง</label>
                  <select
                    value={productId}
                    onChange={e => setProductId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500"
                  >
                    {products.map(p => (
                      <option key={p.id} value={p.id}>
                        {p.name} (เป้าหมาย {p.claimedRecycledPercentage}%)
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">หมายเลขล็อต (Batch No.)</label>
                  <input
                    type="text"
                    required
                    value={batchNumber}
                    onChange={e => setBatchNumber(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">วันที่ผลิต</label>
                  <input
                    type="date"
                    required
                    value={productionDate}
                    onChange={e => setProductionDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">ปริมาณการผลิต (ชิ้น)</label>
                  <input
                    type="number"
                    required
                    value={productionVolumeUnits}
                    onChange={e => setProductionVolumeUnits(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              {/* Material Inputs */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                  <div className="flex items-center space-x-1.5">
                    <Calculator className="w-4 h-4 text-emerald-600" />
                    <span>ข้อมูลวัตถุดิบและฐานการคำนวณ (Mass-Balance Inputs)</span>
                  </div>
                  <span className="text-slate-500 font-mono font-normal">
                    ยอดรวม: {totalWeight.toLocaleString()} กก.
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3 text-xs">
                  <div>
                    <label className="block text-[11px] font-semibold text-emerald-800 mb-1">
                      พลาสติกรีไซเคิล (กก.)
                    </label>
                    <input
                      type="number"
                      required
                      value={recycledWeightKg}
                      onChange={e => setRecycledWeightKg(Number(e.target.value))}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-emerald-300 bg-white font-mono font-bold text-emerald-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      พลาสติกใหม่ Virgin (กก.)
                    </label>
                    <input
                      type="number"
                      required
                      value={virginWeightKg}
                      onChange={e => setVirginWeightKg(Number(e.target.value))}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      สารเติมแต่งอื่น (กก.)
                    </label>
                    <input
                      type="number"
                      value={otherWeightKg}
                      onChange={e => setOtherWeightKg(Number(e.target.value))}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white font-mono"
                    />
                  </div>
                </div>

                {/* Calculation Formula Banner */}
                <div className="p-3 rounded-xl bg-white border border-slate-200 text-xs flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 block">สูตรคำนวณ Mass-Balance:</span>
                    <span className="font-mono text-slate-700 font-semibold">
                      ({recycledWeightKg} กก. ÷ {totalWeight} กก.) × 100
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 block">สัดส่วนที่คำนวณได้:</span>
                    <span className={`text-base font-black ${isMismatch ? 'text-amber-600' : 'text-emerald-600'}`}>
                      {calculatedPercentage.toFixed(1)}%
                    </span>
                  </div>
                </div>

                {/* Live Mismatch Alert in Modal */}
                {isMismatch && (
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-300 text-xs text-amber-900 space-y-1">
                    <div className="flex items-center space-x-1.5 font-bold text-amber-800">
                      <AlertTriangle className="w-4 h-4 text-amber-600" />
                      <span>ตรวจพบ Claim–Batch Mismatch!</span>
                    </div>
                    <p className="text-[11px] leading-relaxed">
                      "ข้อมูลสัดส่วนวัสดุรีไซเคิลของล็อตนี้ ({calculatedPercentage.toFixed(1)}%) ไม่สอดคล้องกับคุณสมบัติที่กล่าวอ้าง ({claimedPercentage}%)"
                    </p>
                    <p className="text-[10px] text-amber-700">
                      * ระบบจะเปลี่ยนสถานะเป็น <strong>Review Required</strong> อัตโนมัติ (ห้ามสรุปอัตโนมัติว่าผู้ผลิตกระทำผิดกฎหมาย)
                    </p>
                  </div>
                )}
              </div>

              {/* Supplier and Verification Docs */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">ผู้จัดส่งวัตถุดิบ (Supplier)</label>
                  <input
                    type="text"
                    required
                    value={supplierName}
                    onChange={e => setSupplierName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">เลขที่ใบรับวัตถุดิบ (Delivery Receipt)</label>
                  <input
                    type="text"
                    required
                    value={receiptNumber}
                    onChange={e => setReceiptNumber(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">เลขที่เอกสารผลทดสอบ (Lab Test Report)</label>
                  <input
                    type="text"
                    required
                    value={testReportNumber}
                    onChange={e => setTestReportNumber(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">บันทึกเพิ่มเติม</label>
                  <input
                    type="text"
                    value={notes}
                    onChange={e => setNotes(e.target.value)}
                    placeholder="เช่น ปรับจูนเครื่องฉีดขึ้นรูป"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-md shadow-emerald-600/20"
                >
                  บันทึกข้อมูลล็อตการผลิต
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};

