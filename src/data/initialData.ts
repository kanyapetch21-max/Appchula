import { 
  User, 
  Product, 
  Batch, 
  SupplierMaterialReceipt, 
  AuditLogEntry, 
  AppNotification, 
  ConsumerFeedback 
} from '../types';

export const INITIAL_USERS: User[] = [
  {
    id: 'USR-CONS-01',
    name: 'สมชาย รักโลก (ผู้บริโภค)',
    email: 'somchai.consumer@gmail.com',
    role: 'consumer',
    organization: 'สาธารณะ (General Public)',
    organizationId: 'ORG-PUBLIC',
    title: 'ผู้บริโภคทั่วไป'
  },
  {
    id: 'USR-MFG-01',
    name: 'วิภาดา รัตนพาณิชย์',
    email: 'vipada.mfg@greenpack.co.th',
    role: 'manufacturer',
    organization: 'GreenPack Solutions Co., Ltd.',
    organizationId: 'COMP-001',
    title: 'ผู้อำนวยการฝ่ายความยั่งยืนและการผลิต'
  },
  {
    id: 'USR-VER-01',
    name: 'ดร. กฤษณ์ วงศ์สว่าง',
    email: 'krit.verifier@greenproof.org',
    role: 'verifier',
    organization: 'GreenProof Independent Audit Council',
    organizationId: 'ORG-VERIFIER',
    title: 'ผู้ตรวจทานหลักฐานดิจิทัลอาวุโส'
  },
  {
    id: 'USR-ADM-01',
    name: 'พัฒนะ นิติกุล',
    email: 'admin.legal@greenproof.org',
    role: 'admin',
    organization: 'GreenProof System Administration',
    organizationId: 'ORG-ADMIN',
    title: 'ผู้ดูแลระบบและนโยบายมาตรฐานสิ่งแวดล้อม'
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'PROD-001',
    productCode: 'GP-RPET-500',
    name: 'EcoShield rPET Bottle 500ml',
    companyId: 'COMP-001',
    companyName: 'GreenPack Solutions Co., Ltd.',
    category: 'บรรจุภัณฑ์พลาสติกสำหรับเครื่องดื่ม (Food Contact Grade)',
    description: 'ขวดพลาสติกใสบรรจุเครื่องดื่ม ผลิตจากเม็ดพลาสติกรีไซเคิลผสมเม็ดพลาสติกใหม่ (PCR rPET) ปลอดภัยต่ออาหารและเครื่องดื่ม',
    materialType: 'rPET (Recycled Polyethylene Terephthalate) + Virgin PET',
    claimedRecycledPercentage: 30,
    manufacturingLocation: 'โรงงานระยอง นิคมอุตสาหกรรมมาบตาพุด เลขที่ 88 หมู่ 3 ต.มาบตาพุด อ.เมือง จ.ระยอง',
    productionStartDate: '2024-01-15',
    relevantStandards: [
      'GRS 4.0 (Global Recycled Standard)',
      'มอก. 2955-2562 (มาตรฐานภาชนะพลาสติกสำหรับอาหาร)',
      'ISO 14021:2016 (Environmental Labels and Declarations)'
    ],
    certificates: [
      {
        id: 'CERT-001-GRS',
        productId: 'PROD-001',
        issuingBody: 'Control Union Certifications B.V.',
        certType: 'Global Recycled Standard (GRS 4.0) Chain of Custody',
        certNumber: 'CU-884291-GRS-2024-01',
        issueDate: '2024-01-10',
        expiryDate: '2025-12-31',
        scope: 'Post-Consumer Recycled (PCR) PET Granules & Beverage Bottles (30-50% recycled content) - Rayong Plant',
        sourceVerificationUrl: 'https://cert.controlunion.com/verify?c=CU-884291',
        sourceCheckStatus: 'Source Verified',
        lastSourceCheckedAt: '2024-10-15T09:30:00Z',
        documentFileName: 'CU-884291_GRS_Certificate_Certified.pdf',
        fileHash: 'c8b211d04499b9cf2a9c372f87a8b4fe22ef879541a7929424f1146399a9b6c1',
        isOfficialStateCert: false
      }
    ],
    createdAt: '2024-01-15T08:00:00Z',
    updatedAt: '2024-10-20T10:00:00Z'
  },
  {
    id: 'PROD-002',
    productCode: 'GP-STRETCH-15',
    name: 'GreenWrap Recycled Stretch Film 15um',
    companyId: 'COMP-001',
    companyName: 'GreenPack Solutions Co., Ltd.',
    category: 'ฟิล์มยืดพันพาเลทสำหรับอุตสาหกรรม',
    description: 'ฟิล์มยืดพันพาเลทเหนียวพิเศษ ผลิตจากพลาสติกรีไซเคิล Post-Industrial Recycled LLDPE',
    materialType: 'PIR-LLDPE + Virgin LLDPE',
    claimedRecycledPercentage: 25,
    manufacturingLocation: 'โรงงานสมุทรปราการ ถ.เทพารักษ์ อ.บางพลี จ.สมุทรปราการ',
    productionStartDate: '2023-06-01',
    relevantStandards: [
      'มอก. 2955-2562',
      'ISO 14021 Type II Self-Declaration'
    ],
    certificates: [
      {
        id: 'CERT-002-TISI',
        productId: 'PROD-002',
        issuingBody: 'สำนักงานมาตรฐานผลิตภัณฑ์อุตสาหกรรม (สมอ.)',
        certType: 'มอก. 2955-2562 ภาชนะพลาสติกใช้ซ้ำและรีไซเคิล',
        certNumber: 'TISI-2955-EXP-2023',
        issueDate: '2023-05-01',
        expiryDate: '2024-05-01', // Expired for Scenario 3
        scope: 'ฟิล์มยืด LLDPE อุตสาหกรรม - โรงงานสมุทรปราการ',
        sourceVerificationUrl: 'https://verify.tisi.go.th/cert/TISI-2955-EXP-2023',
        sourceCheckStatus: 'Expired',
        lastSourceCheckedAt: '2024-05-02T08:00:00Z',
        documentFileName: 'TISI_2955_Certificate_Expired.pdf',
        fileHash: 'f45a8b792ce33e9d89ab5c1209b023194a21e64903bc180ff6941b312788f2bb',
        isOfficialStateCert: true
      }
    ],
    createdAt: '2023-06-01T09:00:00Z',
    updatedAt: '2024-05-02T08:00:00Z'
  }
];

export const INITIAL_BATCHES: Batch[] = [
  // Scenario 1: ล็อตข้อมูลสอดคล้อง (Claim 30%, Actual 30%, Evidence Consistent)
  {
    id: 'BATCH-2024-0801',
    batchNumber: 'LOT-20240801-A',
    productId: 'PROD-001',
    productName: 'EcoShield rPET Bottle 500ml',
    productionDate: '2024-08-01',
    productionVolumeUnits: 50000,
    materialUsage: {
      totalMaterialWeightKg: 1000,
      recycledWeightKg: 300,
      virginWeightKg: 680,
      otherWeightKg: 20,
      calculatedPercentage: 30.0,
      lossTolerancePercentage: 2.0,
      calculationFormula: '(recycledWeight / totalMaterialWeight) * 100 = (300 / 1000) * 100 = 30.0%'
    },
    supplierId: 'SUPP-001',
    supplierName: 'EcoCycle Thai Materials Ltd.',
    rawMaterialBatchNumber: 'RAW-REC-2024-9901',
    receiptNumber: 'DO-2024-0728-44',
    receiptDocFileName: 'DO-2024-0728-44_Receipt.pdf',
    receiptDocHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    testReportNumber: 'TR-SGS-2024-7712',
    testReportFileName: 'SGS_Lab_Test_Food_Grade_rPET.pdf',
    testReportHash: 'a74659b7244ab8b5c98c1995a5fefae33527b14d8ff21200a7470fcf4be28859',
    claimBatchStatus: 'Consistent',
    verificationStatus: 'Evidence Consistent',
    hasAllocationConflict: false,
    notes: 'การผลิตตามสูตรมาตรฐาน อัตราส่วนวัสดุรีไซเคิล 300 กก. จากยอด 1,000 กก. ตรงตามใบรับรอง GRS',
    lastReviewedAt: '2024-08-03T11:20:00Z',
    reviewedBy: 'ดร. กฤษณ์ วงศ์สว่าง',
    reviewNotes: 'หลักฐานวัตถุดิบและผลการทดสอบทางเคมีสอดคล้องตามข้อกำหนด คำนวณสัดส่วนถูกต้องตรงตามคำกล่าวอ้าง',
    reviewChecklist: {
      certValid: true,
      batchDataMatch: true,
      supplierTraceable: true,
      testReportValid: true
    },
    createdAt: '2024-08-01T08:00:00Z',
    updatedAt: '2024-08-03T11:20:00Z'
  },

  // Scenario 2: ล็อตข้อมูลไม่สอดคล้อง (Claim 30%, Actual 20%, Review Required)
  {
    id: 'BATCH-2024-0915',
    batchNumber: 'LOT-20240915-B',
    productId: 'PROD-001',
    productName: 'EcoShield rPET Bottle 500ml',
    productionDate: '2024-09-15',
    productionVolumeUnits: 50000,
    materialUsage: {
      totalMaterialWeightKg: 1000,
      recycledWeightKg: 200,
      virginWeightKg: 780,
      otherWeightKg: 20,
      calculatedPercentage: 20.0,
      lossTolerancePercentage: 2.0,
      calculationFormula: '(recycledWeight / totalMaterialWeight) * 100 = (200 / 1000) * 100 = 20.0%'
    },
    supplierId: 'SUPP-001',
    supplierName: 'EcoCycle Thai Materials Ltd.',
    rawMaterialBatchNumber: 'RAW-REC-2024-9988',
    receiptNumber: 'DO-2024-0910-12',
    receiptDocFileName: 'DO-2024-0910-12_Receipt.pdf',
    receiptDocHash: '8f434346648f6b96df89dda901c5176b10a6d83961dd3c1ac88b59b2dc327aa4',
    testReportNumber: 'TR-TUV-2024-3321',
    testReportFileName: 'TUV_Test_Report_Batch_B.pdf',
    testReportHash: '1a79a4d60de6718e8e5b326e338ae53388a4e8761a6fb6ade4a543a7e018c69b',
    claimBatchStatus: 'Claim–Batch Mismatch',
    verificationStatus: 'Review Required',
    hasAllocationConflict: false,
    notes: 'บันทึกการผลิตแสดงการใช้ rPET เพียง 200 กก. เนื่องจากวัตถุดิบคลังขาดแคลน ระบบส่งแจ้งเตือน Mismatch',
    lastReviewedAt: '2024-09-16T14:10:00Z',
    reviewedBy: 'ดร. กฤษณ์ วงศ์สว่าง',
    reviewNotes: 'ตรวจพบความไม่สอดคล้องระหว่างคำกล่าวอ้าง (30%) กับสัดส่วนจริง (20%) ผู้ผลิตต้องชี้แจงก่อนจำหน่ายในนามรุ่น 30%',
    reviewChecklist: {
      certValid: true,
      batchDataMatch: false,
      supplierTraceable: true,
      testReportValid: true
    },
    createdAt: '2024-09-15T09:00:00Z',
    updatedAt: '2024-09-16T14:10:00Z'
  },

  // Scenario 4: ล็อตเปลี่ยนผู้จัดส่งวัตถุดิบ (Changed Supplier -> Event-Triggered Reverification)
  {
    id: 'BATCH-2024-1020',
    batchNumber: 'LOT-20241020-C',
    productId: 'PROD-001',
    productName: 'EcoShield rPET Bottle 500ml',
    productionDate: '2024-10-20',
    productionVolumeUnits: 45000,
    materialUsage: {
      totalMaterialWeightKg: 1000,
      recycledWeightKg: 300,
      virginWeightKg: 680,
      otherWeightKg: 20,
      calculatedPercentage: 30.0,
      lossTolerancePercentage: 2.0,
      calculationFormula: '(recycledWeight / totalMaterialWeight) * 100 = (300 / 1000) * 100 = 30.0%'
    },
    supplierId: 'SUPP-002',
    supplierName: 'Siam Polymer Recycling Co., Ltd. (ผู้จัดส่งรายใหม่)',
    rawMaterialBatchNumber: 'SPR-RPET-2024-001',
    receiptNumber: 'DO-SPR-2024-1015-88',
    receiptDocFileName: 'DO-SPR-2024-1015-88_NewSupplier.pdf',
    receiptDocHash: '3b9281a04bbf18e698308d249f7cf7ee128f964be348f98a72b8d00adfae4612',
    testReportNumber: 'TR-INTERTEK-2024-901',
    testReportFileName: 'Intertek_New_Supplier_COA.pdf',
    testReportHash: '72b8d00adfae46123b9281a04bbf18e698308d249f7cf7ee128f964be348f98a',
    claimBatchStatus: 'Consistent',
    verificationStatus: 'Pending Reverification',
    hasAllocationConflict: false,
    reverificationRequired: true,
    reverificationReason: 'Event-Triggered: มีการเปลี่ยนผู้จัดส่งวัตถุดิบรายใหม่ (จาก EcoCycle Thai เป็น Siam Polymer) ต้องตรวจสอบมาตรฐาน Chain of Custody ใหม่',
    notes: 'เปลี่ยนผู้จัดส่งเนื่องจากขยายกำลังการผลิต ระบบเริ่มกระบวนการ Reverification อัตโนมัติ',
    createdAt: '2024-10-20T10:00:00Z',
    updatedAt: '2024-10-20T10:15:00Z'
  },

  // Scenario 3 Linked Batch: ล็อตที่อิงใบรับรองหมดอายุ
  {
    id: 'BATCH-2024-0510',
    batchNumber: 'LOT-20240510-EX',
    productId: 'PROD-002',
    productName: 'GreenWrap Recycled Stretch Film 15um',
    productionDate: '2024-05-10',
    productionVolumeUnits: 20000,
    materialUsage: {
      totalMaterialWeightKg: 1000,
      recycledWeightKg: 250,
      virginWeightKg: 730,
      otherWeightKg: 20,
      calculatedPercentage: 25.0,
      lossTolerancePercentage: 2.0,
      calculationFormula: '(recycledWeight / totalMaterialWeight) * 100 = (250 / 1000) * 100 = 25.0%'
    },
    supplierId: 'SUPP-001',
    supplierName: 'EcoCycle Thai Materials Ltd.',
    rawMaterialBatchNumber: 'RAW-LLDPE-2024-11',
    receiptNumber: 'DO-2024-0501-99',
    receiptDocFileName: 'DO-2024-0501-99.pdf',
    receiptDocHash: '98a72b8d00adfae46123b9281a04bbf18e698308d249f7cf7ee128f964be348f',
    testReportNumber: 'TR-MTEC-2024-118',
    testReportFileName: 'MTEC_Polymer_Report.pdf',
    testReportHash: '4a543a7e018c69b1a79a4d60de6718e8e5b326e338ae53388a4e8761a6fb6ade',
    claimBatchStatus: 'Consistent',
    verificationStatus: 'Review Required',
    hasAllocationConflict: false,
    notes: 'ผลิตหลังวันที่ใบรับรอง มอก. 2955 หมดอายุ (1 พ.ค. 2524) ระบบแจ้งเตือน Certificate Expired',
    createdAt: '2024-05-10T08:00:00Z',
    updatedAt: '2024-05-10T08:00:00Z'
  }
];

// Material Receipts with Duplicate Material Allocation Conflict scenario
export const INITIAL_RECEIPTS: SupplierMaterialReceipt[] = [
  {
    id: 'RCP-001',
    receiptNumber: 'DO-2024-0728-44',
    supplierName: 'EcoCycle Thai Materials Ltd.',
    materialType: 'Flakes & Pellets Post-Consumer Recycled PET (Food Contact)',
    receiptDate: '2024-07-28',
    totalReceivedKg: 1000,
    allocations: [
      {
        batchId: 'BATCH-2024-0801',
        batchNumber: 'LOT-20240801-A',
        allocatedKg: 700,
        allocationDate: '2024-08-01'
      },
      {
        batchId: 'BATCH-2024-DUP-TEST',
        batchNumber: 'LOT-20240815-SIM',
        allocatedKg: 600, // 700 + 600 = 1,300 kg > 1,000 kg! Conflict demo
        allocationDate: '2024-08-15'
      }
    ],
    totalAllocatedKg: 1300,
    conflictDetected: true,
    hash: 'a98f7e6d5c4b3a210987654321fedcba123456789abcdef0123456789abcdef0'
  },
  {
    id: 'RCP-002',
    receiptNumber: 'DO-2024-0910-12',
    supplierName: 'EcoCycle Thai Materials Ltd.',
    materialType: 'Flakes & Pellets Post-Consumer Recycled PET',
    receiptDate: '2024-09-10',
    totalReceivedKg: 2000,
    allocations: [
      {
        batchId: 'BATCH-2024-0915',
        batchNumber: 'LOT-20240915-B',
        allocatedKg: 200,
        allocationDate: '2024-09-15'
      }
    ],
    totalAllocatedKg: 200,
    conflictDetected: false,
    hash: 'b123456789abcdef0123456789abcdef0a98f7e6d5c4b3a210987654321fedcba'
  },
  {
    id: 'RCP-003',
    receiptNumber: 'DO-SPR-2024-1015-88',
    supplierName: 'Siam Polymer Recycling Co., Ltd.',
    materialType: 'Cleaned Flakes Food-Grade rPET',
    receiptDate: '2024-10-15',
    totalReceivedKg: 1500,
    allocations: [
      {
        batchId: 'BATCH-2024-1020',
        batchNumber: 'LOT-20241020-C',
        allocatedKg: 300,
        allocationDate: '2024-10-20'
      }
    ],
    totalAllocatedKg: 300,
    conflictDetected: false,
    hash: 'c87654321fedcba123456789abcdef0a98f7e6d5c4b3a210987654321fedcba01'
  }
];

export const INITIAL_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'LOG-001',
    timestamp: '2024-01-15T08:00:00Z',
    userId: 'USR-MFG-01',
    userName: 'วิภาดา รัตนพาณิชย์',
    userRole: 'manufacturer',
    action: 'Product Registration',
    entityType: 'Product',
    entityId: 'PROD-001',
    newValue: 'ลงทะเบียนผลิตภัณฑ์ EcoShield rPET Bottle 500ml พร้อมคำกล่าวอ้างวัสดุรีไซเคิล 30%',
    reason: 'เปิดตัวสายการผลิตขวดบรรจุภัณฑ์รักษ์โลก',
    fileHash: 'c8b211d04499b9cf2a9c372f87a8b4fe22ef879541a7929424f1146399a9b6c1',
    isPublic: true
  },
  {
    id: 'LOG-002',
    timestamp: '2024-01-16T10:00:00Z',
    userId: 'USR-VER-01',
    userName: 'ดร. กฤษณ์ วงศ์สว่าง',
    userRole: 'verifier',
    action: 'Certificate Verified',
    entityType: 'Certificate',
    entityId: 'CERT-001-GRS',
    previousValue: 'Pending Source Verification',
    newValue: 'Source Verified (Control Union Registry confirmed CU-884291)',
    reason: 'ตรวจสอบข้อมูลผ่านระบบฐานข้อมูลทางการของผู้รับรอง',
    fileHash: 'c8b211d04499b9cf2a9c372f87a8b4fe22ef879541a7929424f1146399a9b6c1',
    isPublic: true
  },
  {
    id: 'LOG-003',
    timestamp: '2024-08-03T11:20:00Z',
    userId: 'USR-VER-01',
    userName: 'ดร. กฤษณ์ วงศ์สว่าง',
    userRole: 'verifier',
    action: 'Batch Verification Approved',
    entityType: 'Batch',
    entityId: 'BATCH-2024-0801',
    previousValue: 'Pending Review',
    newValue: 'Evidence Consistent',
    reason: 'ตรวจสอบสัดส่วน 300กก./1,000กก. สอดคล้องกับคุณสมบัติที่กล่าวอ้าง 30%',
    fileHash: 'a74659b7244ab8b5c98c1995a5fefae33527b14d8ff21200a7470fcf4be28859',
    isPublic: true
  },
  {
    id: 'LOG-004',
    timestamp: '2024-09-16T14:10:00Z',
    userId: 'USR-VER-01',
    userName: 'ดร. กฤษณ์ วงศ์สว่าง',
    userRole: 'verifier',
    action: 'Batch Verification Flagged',
    entityType: 'Batch',
    entityId: 'BATCH-2024-0915',
    previousValue: 'Pending Review',
    newValue: 'Review Required (Claim–Batch Mismatch)',
    reason: 'ตรวจพบสัดส่วนรีไซเคิลจริง 20% ต่ำกว่าคำกล่าวอ้าง 30% จึงเปลี่ยนสถานะเป็น Review Required',
    fileHash: '1a79a4d60de6718e8e5b326e338ae53388a4e8761a6fb6ade4a543a7e018c69b',
    isPublic: true
  },
  {
    id: 'LOG-005',
    timestamp: '2024-10-20T10:15:00Z',
    userId: 'USR-MFG-01',
    userName: 'วิภาดา รัตนพาณิชย์',
    userRole: 'manufacturer',
    action: 'Supplier Change Event',
    entityType: 'Supplier',
    entityId: 'BATCH-2024-1020',
    previousValue: 'EcoCycle Thai Materials Ltd.',
    newValue: 'Siam Polymer Recycling Co., Ltd.',
    reason: 'เปลี่ยนผู้ส่งมอบวัตถุดิบรายใหม่ ระบบปรับสถานะเป็น Pending Reverification โดยอัตโนมัติ',
    fileHash: '72b8d00adfae46123b9281a04bbf18e698308d249f7cf7ee128f964be348f98a',
    isPublic: false
  }
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'NOTIF-001',
    type: 'claim_mismatch',
    severity: 'error',
    title: 'Claim–Batch Mismatch Detected',
    message: 'ล็อต LOT-20240915-B มีสัดส่วนวัสดุรีไซเคิล 20.0% ซึ่งไม่สอดคล้องกับคำกล่าวอ้าง 30% ของผลิตภัณฑ์',
    targetPage: 'batches',
    targetId: 'BATCH-2024-0915',
    timestamp: '2024-09-15T09:05:00Z',
    read: false
  },
  {
    id: 'NOTIF-002',
    type: 'allocation_conflict',
    severity: 'error',
    title: 'Material Allocation Conflict',
    message: 'ใบรับสินค้า DO-2024-0728-44 มีการจัดสรรพลาสติกรีไซเคิลรวม 1,300 กก. ซึ่งเกินยอดรับเข้า 1,000 กก.',
    targetPage: 'evidence',
    targetId: 'RCP-001',
    timestamp: '2024-08-15T10:00:00Z',
    read: false
  },
  {
    id: 'NOTIF-003',
    type: 'cert_expiring',
    severity: 'warning',
    title: 'Certificate Expired',
    message: 'ใบรับรอง มอก. 2955-2562 (TISI-2955-EXP-2023) ของสินค้า GreenWrap หมดอายุแล้วเมื่อ 2024-05-01',
    targetPage: 'continuous',
    targetId: 'CERT-002-TISI',
    timestamp: '2024-05-02T08:00:00Z',
    read: false
  },
  {
    id: 'NOTIF-004',
    type: 'reverification_due',
    severity: 'info',
    title: 'Pending Reverification (Supplier Change)',
    message: 'มีการเปลี่ยนผู้จัดส่งวัตถุดิบเป็น Siam Polymer Recycling สำหรับล็อต LOT-20241020-C ต้องทบทวนหลักฐาน',
    targetPage: 'continuous',
    targetId: 'BATCH-2024-1020',
    timestamp: '2024-10-20T10:15:00Z',
    read: false
  }
];

export const INITIAL_FEEDBACKS: ConsumerFeedback[] = [
  {
    id: 'FDB-001',
    batchNumber: 'LOT-20240801-A',
    productName: 'EcoShield rPET Bottle 500ml',
    submittedAt: '2024-08-10T14:32:00Z',
    category: 'Inquiry',
    message: 'ต้องการสอบถามว่าพลาสติก rPET ที่นำมารีไซเคิลเป็น Food Grade ปลอดภัยเมื่อสัมผัสเครื่องดื่มอุ่นหรือไม่ครับ?',
    consumerEmail: 'earth.lover@gmail.com',
    status: 'Resolved',
    internalNotes: 'ตอบกลับผู้บริโภคพร้อมแนบรายงานผลการทดสอบสารสกัด SGS เรียบร้อยแล้ว'
  },
  {
    id: 'FDB-002',
    batchNumber: 'LOT-20240915-B',
    productName: 'EcoShield rPET Bottle 500ml',
    submittedAt: '2024-09-20T09:15:00Z',
    category: 'Discrepancy Suspicion',
    message: 'สแกน QR Code แล้วเห็นสถานะแจ้งเตือน Review Required อยากทราบว่าสินค้าล็อตนี้ยังสามารถใช้งานได้ปกติหรือไม่?',
    consumerEmail: 'tanakorn.p@gmail.com',
    status: 'Under Investigation',
    internalNotes: 'ส่งต่อฝ่ายคุณภาพผู้ผลิตเพื่อชี้แจงคำถามต่อผู้บริโภค'
  }
];

