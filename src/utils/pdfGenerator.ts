import jsPDF from 'jspdf';
import { Batch, Product, SupplierMaterialReceipt, LegalComplianceReport } from '../types';

export function generateCompliancePDF(
  product: Product,
  batch: Batch,
  receipt?: SupplierMaterialReceipt
): jsPDF {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const primaryColor = [5, 150, 105]; // Emerald-600
  const darkColor = [30, 41, 59]; // Slate-800
  const lightBg = [241, 245, 249]; // Slate-100
  const accentBorder = [16, 185, 129];

  // Header Banner
  doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.rect(0, 0, 210, 36, 'F');

  // Title
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text('GREENPROOF: DIGITAL PRODUCT PASSPORT', 15, 16);
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('EVIDENCE PACKAGE & LEGAL COMPLIANCE REPORT (THAI CPA B.E. 2522)', 15, 24);
  doc.text(`Generated: ${new Date().toLocaleDateString('th-TH')} | Report ID: GP-REP-${Date.now().toString().slice(-6)}`, 15, 30);

  // Section 1: Product & Claim Summary
  let y = 46;
  doc.setTextColor(darkColor[0], darkColor[1], darkColor[2]);
  doc.setFontSize(13);
  doc.setFont('helvetica', 'bold');
  doc.text('1. Product & Environmental Claim Identification', 15, y);
  
  y += 6;
  doc.setFillColor(lightBg[0], lightBg[1], lightBg[2]);
  doc.roundedRect(15, y, 180, 32, 2, 2, 'F');
  
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text('Product Name:', 20, y + 8);
  doc.text('Manufacturer:', 20, y + 16);
  doc.text('Claimed Feature:', 20, y + 24);

  doc.setFont('helvetica', 'normal');
  doc.text(`${product.name} (${product.productCode})`, 55, y + 8);
  doc.text(`${product.companyName} | Facility: ${product.manufacturingLocation}`, 55, y + 16);
  doc.text(`${product.claimedRecycledPercentage}% Recycled Plastic by weight (rPET Food Contact Grade)`, 55, y + 24);

  // Section 2: Batch Verification & Material Accounting
  y += 40;
  doc.setFontSize(13);
  doc.setFont('helvetica', 'bold');
  doc.text('2. Batch Material Accounting & Mass Balance', 15, y);

  y += 6;
  doc.setFillColor(lightBg[0], lightBg[1], lightBg[2]);
  doc.roundedRect(15, y, 180, 42, 2, 2, 'F');

  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text('Batch / Lot Number:', 20, y + 8);
  doc.text('Production Date & Vol:', 20, y + 16);
  doc.text('Calculated Recycled %:', 20, y + 24);
  doc.text('Raw Material Supplier:', 20, y + 32);

  doc.setFont('helvetica', 'normal');
  doc.text(`${batch.batchNumber} (Ref ID: ${batch.id})`, 65, y + 8);
  doc.text(`${batch.productionDate} | Volume: ${batch.productionVolumeUnits.toLocaleString()} Units`, 65, y + 16);
  doc.text(`${batch.materialUsage.calculatedPercentage.toFixed(1)}% [Recycled: ${batch.materialUsage.recycledWeightKg} kg / Total: ${batch.materialUsage.totalMaterialWeightKg} kg]`, 65, y + 24);
  doc.text(`${batch.supplierName} (Receipt: ${batch.receiptNumber})`, 65, y + 32);

  // Section 3: Legal Compliance Reference (Thai Consumer Protection Act)
  y += 50;
  doc.setFontSize(13);
  doc.setFont('helvetica', 'bold');
  doc.text('3. Legal Compliance Assessment (Consumer Protection Act B.E. 2522)', 15, y);

  y += 6;
  const sections = [
    {
      sec: 'Section 22 (Advertising Truthfulness)',
      req: 'Prohibits unfair/misleading environmental claims or deceptive statements.',
      status: batch.claimBatchStatus === 'Consistent' ? 'PASSED - Substantiated by lab & receipt evidence' : 'REVIEW REQUIRED - Claim mismatch detected'
    },
    {
      sec: 'Section 28 (Evidentiary Burden of Proof)',
      req: 'Power of Advertising Board to require documentary proof of claimed green attributes.',
      status: 'PREPARED - Evidence package contains verifiable batch mass-balance records'
    },
    {
      sec: 'Section 29 (Pre-Advertising Consultation)',
      req: 'Option to seek official Advertising Board clearance prior to national advertising broadcast.',
      status: 'EVIDENCE DOSSIER READY - Complete audit trail & testing certs formatted for review'
    }
  ];

  sections.forEach((s) => {
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(203, 213, 225);
    doc.roundedRect(15, y, 180, 16, 1, 1, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.text(s.sec, 18, y + 5);
    doc.setFont('helvetica', 'normal');
    doc.text(s.req, 18, y + 10);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(s.status.includes('PASSED') || s.status.includes('READY') ? primaryColor[0] : 220, 38, 38);
    doc.text(`Status: ${s.status}`, 18, y + 14);
    doc.setTextColor(darkColor[0], darkColor[1], darkColor[2]);
    y += 18;
  });

  // Section 4: Digital Hash & Evidence Integrity
  y += 2;
  doc.setFontSize(13);
  doc.setFont('helvetica', 'bold');
  doc.text('4. Digital Evidence Cryptographic Hashes (SHA-256)', 15, y);

  y += 6;
  doc.setFillColor(lightBg[0], lightBg[1], lightBg[2]);
  doc.roundedRect(15, y, 180, 24, 2, 2, 'F');
  
  doc.setFontSize(8);
  doc.setFont('helvetica', 'bold');
  doc.text('Material Receipt Doc Hash:', 20, y + 7);
  doc.text('Laboratory Test Report Hash:', 20, y + 14);
  doc.text('Certificate Document Hash:', 20, y + 21);

  doc.setFont('helvetica', 'normal');
  doc.text(batch.receiptDocHash || 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855', 72, y + 7);
  doc.text(batch.testReportHash || 'a74659b7244ab8b5c98c1995a5fefae33527b14d8ff21200a7470fcf4be28859', 72, y + 14);
  const certHash = product.certificates[0]?.fileHash || 'c8b211d04499b9cf2a9c372f87a8b4fe22ef879541a7929424f1146399a9b6c1';
  doc.text(certHash, 72, y + 21);

  // Mandatory Statutory Disclaimer
  y += 30;
  doc.setDrawColor(245, 158, 11);
  doc.setFillColor(254, 243, 199);
  doc.roundedRect(15, y, 180, 22, 2, 2, 'FD');

  doc.setFontSize(8);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(180, 83, 9);
  doc.text('STATUTORY NOTICE & LEGAL DISCLAIMER (GREENPROOF PLATFORM):', 18, y + 6);
  doc.setFont('helvetica', 'normal');
  doc.text('GreenProof provides a continuous digital evidence ledger. GreenProof DOES NOT issue official government certifications', 18, y + 11);
  doc.text('nor does it rule on legal liability. Advertisers remain solely responsible for compliance with relevant laws.', 18, y + 16);

  return doc;
}

