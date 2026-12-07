import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  User, 
  UserRole, 
  Product, 
  Batch, 
  SupplierMaterialReceipt, 
  AuditLogEntry, 
  AppNotification, 
  ConsumerFeedback,
  VerificationStatus,
  ClaimBatchStatus
} from '../types';
import { 
  INITIAL_USERS, 
  INITIAL_PRODUCTS, 
  INITIAL_BATCHES, 
  INITIAL_RECEIPTS, 
  INITIAL_AUDIT_LOGS, 
  INITIAL_NOTIFICATIONS, 
  INITIAL_FEEDBACKS 
} from '../data/initialData';

interface AppContextType {
  currentUser: User;
  setCurrentRole: (role: UserRole) => void;
  products: Product[];
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => Product;
  batches: Batch[];
  addBatch: (batchData: any) => Batch;
  updateBatchVerification: (
    batchId: string, 
    status: VerificationStatus, 
    notes: string, 
    checklist?: { certValid: boolean; batchDataMatch: boolean; supplierTraceable: boolean; testReportValid: boolean }
  ) => void;
  requestAdditionalEvidence: (batchId: string, documentName: string) => void;
  receipts: SupplierMaterialReceipt[];
  addReceipt: (receipt: SupplierMaterialReceipt) => void;
  notifications: AppNotification[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  auditLogs: AuditLogEntry[];
  addAuditLog: (log: Omit<AuditLogEntry, 'id' | 'timestamp'>) => void;
  feedbacks: ConsumerFeedback[];
  addFeedback: (feedback: Omit<ConsumerFeedback, 'id' | 'submittedAt' | 'status'>) => void;
  
  // Active Navigation & View State
  activePage: string;
  setActivePage: (page: string) => void;
  selectedBatchId: string;
  setSelectedBatchId: (id: string) => void;
  
  // Scenario Runner
  activeScenario: number | null;
  loadScenario: (scenarioNum: number) => void;
  resetAllData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load from localStorage or defaults
  const [currentUser, setCurrentUser] = useState<User>(() => {
    return INITIAL_USERS[1]; // Default to Manufacturer
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('greenproof_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [batches, setBatches] = useState<Batch[]>(() => {
    const saved = localStorage.getItem('greenproof_batches');
    return saved ? JSON.parse(saved) : INITIAL_BATCHES;
  });

  const [receipts, setReceipts] = useState<SupplierMaterialReceipt[]>(() => {
    const saved = localStorage.getItem('greenproof_receipts');
    return saved ? JSON.parse(saved) : INITIAL_RECEIPTS;
  });

  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(() => {
    const saved = localStorage.getItem('greenproof_audit_logs');
    return saved ? JSON.parse(saved) : INITIAL_AUDIT_LOGS;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem('greenproof_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [feedbacks, setFeedbacks] = useState<ConsumerFeedback[]>(() => {
    const saved = localStorage.getItem('greenproof_feedbacks');
    return saved ? JSON.parse(saved) : INITIAL_FEEDBACKS;
  });

  const [activePage, setActivePage] = useState<string>('dashboard');
  const [selectedBatchId, setSelectedBatchId] = useState<string>('BATCH-2024-0801');
  const [activeScenario, setActiveScenario] = useState<number | null>(null);

  // Sync state to LocalStorage
  useEffect(() => {
    localStorage.setItem('greenproof_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('greenproof_batches', JSON.stringify(batches));
  }, [batches]);

  useEffect(() => {
    localStorage.setItem('greenproof_receipts', JSON.stringify(receipts));
  }, [receipts]);

  useEffect(() => {
    localStorage.setItem('greenproof_audit_logs', JSON.stringify(auditLogs));
  }, [auditLogs]);

  useEffect(() => {
    localStorage.setItem('greenproof_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('greenproof_feedbacks', JSON.stringify(feedbacks));
  }, [feedbacks]);

  const setCurrentRole = (role: UserRole) => {
    const matched = INITIAL_USERS.find(u => u.role === role);
    if (matched) {
      setCurrentUser(matched);
      // If consumer, redirect to passport/public view directly if on a management page
      if (role === 'consumer') {
        setActivePage('passport');
      }
    }
  };

  const addProduct = (productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Product => {
    const newId = `PROD-${Date.now().toString().slice(-4)}`;
    const newProduct: Product = {
      ...productData,
      id: newId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    setProducts(prev => [newProduct, ...prev]);

    // Audit log
    addAuditLog({
      userId: currentUser.id,
      userName: currentUser.name,
      userRole: currentUser.role,
      action: 'Product Registration',
      entityType: 'Product',
      entityId: newId,
      newValue: `ลงทะเบียนสินค้า ${newProduct.name} (${newProduct.claimedRecycledPercentage}%)`,
      reason: 'ผู้ผลิตบันทึกข้อมูลผลิตภัณฑ์ใหม่',
      fileHash: newProduct.certificates[0]?.fileHash || 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      isPublic: true
    });

    return newProduct;
  };

  const addBatch = (data: any): Batch => {
    const targetProduct = products.find(p => p.id === data.productId) || products[0];
    const totalWeight = Number(data.recycledWeightKg) + Number(data.virginWeightKg) + Number(data.otherWeightKg);
    const calculatedPercentage = totalWeight > 0 ? (Number(data.recycledWeightKg) / totalWeight) * 100 : 0;
    
    // Check Claim-Batch Mismatch
    const isMismatch = calculatedPercentage < (targetProduct.claimedRecycledPercentage - 1.0);
    const claimBatchStatus: ClaimBatchStatus = isMismatch ? 'Claim–Batch Mismatch' : 'Consistent';
    const initialVerificationStatus: VerificationStatus = isMismatch ? 'Review Required' : 'Pending Review';

    // Duplicate Material Allocation Check
    const matchedReceipt = receipts.find(r => r.receiptNumber === data.receiptNumber);
    let hasAllocationConflict = false;
    if (matchedReceipt) {
      const newTotalAllocated = matchedReceipt.totalAllocatedKg + Number(data.recycledWeightKg);
      if (newTotalAllocated > matchedReceipt.totalReceivedKg) {
        hasAllocationConflict = true;
      }
    }

    const newId = `BATCH-${Date.now().toString().slice(-4)}`;
    const newBatch: Batch = {
      id: newId,
      batchNumber: data.batchNumber || `LOT-${Date.now().toString().slice(-6)}`,
      productId: targetProduct.id,
      productName: targetProduct.name,
      productionDate: data.productionDate || new Date().toISOString().split('T')[0],
      productionVolumeUnits: Number(data.productionVolumeUnits) || 10000,
      materialUsage: {
        totalMaterialWeightKg: totalWeight,
        recycledWeightKg: Number(data.recycledWeightKg),
        virginWeightKg: Number(data.virginWeightKg),
        otherWeightKg: Number(data.otherWeightKg),
        calculatedPercentage: Number(calculatedPercentage.toFixed(2)),
        lossTolerancePercentage: 2.0,
        calculationFormula: `(${data.recycledWeightKg} kg / ${totalWeight} kg) * 100 = ${calculatedPercentage.toFixed(1)}%`
      },
      supplierId: data.supplierId || 'SUPP-001',
      supplierName: data.supplierName || 'EcoCycle Thai Materials Ltd.',
      rawMaterialBatchNumber: data.rawMaterialBatchNumber || 'RAW-AUTO-01',
      receiptNumber: data.receiptNumber || 'DO-AUTO-01',
      receiptDocFileName: data.receiptDocFileName || 'Material_Delivery_Receipt.pdf',
      receiptDocHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      testReportNumber: data.testReportNumber || 'TR-SGS-AUTO-01',
      testReportFileName: data.testReportFileName || 'Lab_Certificate_Analysis.pdf',
      testReportHash: 'a74659b7244ab8b5c98c1995a5fefae33527b14d8ff21200a7470fcf4be28859',
      claimBatchStatus,
      verificationStatus: initialVerificationStatus,
      hasAllocationConflict,
      notes: data.notes || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setBatches(prev => [newBatch, ...prev]);

    // Update receipt allocations
    if (matchedReceipt) {
      setReceipts(prev => prev.map(rcp => {
        if (rcp.id === matchedReceipt.id) {
          const updatedAllocated = rcp.totalAllocatedKg + Number(data.recycledWeightKg);
          return {
            ...rcp,
            allocations: [
              ...rcp.allocations,
              {
                batchId: newId,
                batchNumber: newBatch.batchNumber,
                allocatedKg: Number(data.recycledWeightKg),
                allocationDate: newBatch.productionDate
              }
            ],
            totalAllocatedKg: updatedAllocated,
            conflictDetected: updatedAllocated > rcp.totalReceivedKg
          };
        }
        return rcp;
      }));
    }

    // Trigger Notification if mismatch or conflict
    if (isMismatch) {
      setNotifications(prev => [
        {
          id: `NOTIF-${Date.now()}`,
          type: 'claim_mismatch',
          severity: 'error',
          title: 'Claim–Batch Mismatch Detected',
          message: `ล็อต ${newBatch.batchNumber} มีสัดส่วนวัสดุรีไซเคิลคำนวณได้เพียง ${calculatedPercentage.toFixed(1)}% (คุณสมบัติที่กล่าวอ้างคือ ${targetProduct.claimedRecycledPercentage}%) ส่งเข้าสถานะ Review Required`,
          targetPage: 'batches',
          targetId: newId,
          timestamp: new Date().toISOString(),
          read: false
        },
        ...prev
      ]);
    }

    if (hasAllocationConflict) {
      setNotifications(prev => [
        {
          id: `NOTIF-${Date.now()}-CONF`,
          type: 'allocation_conflict',
          severity: 'error',
          title: 'Material Allocation Conflict',
          message: `ตรวจพบการจัดสรรพลาสติกรีไซเคิลซ้ำซ้อนเกินยอดรับเข้าจริงของใบรับ ${matchedReceipt?.receiptNumber}`,
          targetPage: 'evidence',
          targetId: matchedReceipt?.id,
          timestamp: new Date().toISOString(),
          read: false
        },
        ...prev
      ]);
    }

    // Audit log
    addAuditLog({
      userId: currentUser.id,
      userName: currentUser.name,
      userRole: currentUser.role,
      action: 'Batch Added',
      entityType: 'Batch',
      entityId: newId,
      newValue: `เพิ่มล็อต ${newBatch.batchNumber} สัดส่วน ${calculatedPercentage.toFixed(1)}% สถานะ: ${initialVerificationStatus}`,
      reason: 'บันทึกข้อมูลการผลิตประจำล็อต',
      fileHash: newBatch.receiptDocHash,
      isPublic: true
    });

    return newBatch;
  };

  const updateBatchVerification = (
    batchId: string, 
    status: VerificationStatus, 
    notes: string, 
    checklist?: { certValid: boolean; batchDataMatch: boolean; supplierTraceable: boolean; testReportValid: boolean }
  ) => {
    setBatches(prev => prev.map(b => {
      if (b.id === batchId) {
        return {
          ...b,
          verificationStatus: status,
          reviewNotes: notes,
          reviewedBy: currentUser.name,
          lastReviewedAt: new Date().toISOString(),
          reviewChecklist: checklist || b.reviewChecklist,
          updatedAt: new Date().toISOString()
        };
      }
      return b;
    }));

    // Notification
    setNotifications(prev => [
      {
        id: `NOTIF-${Date.now()}`,
        type: 'status_changed',
        severity: status === 'Evidence Consistent' ? 'success' : 'warning',
        title: `ผลการตรวจทานล็อตการผลิตอัปเดต: ${status}`,
        message: `ผู้ตรวจทาน ${currentUser.name} บันทึกผลการตรวจทานล็อต ${batchId}: ${status}`,
        targetPage: 'batches',
        targetId: batchId,
        timestamp: new Date().toISOString(),
        read: false
      },
      ...prev
    ]);

    // Audit log
    addAuditLog({
      userId: currentUser.id,
      userName: currentUser.name,
      userRole: currentUser.role,
      action: 'Verification Review',
      entityType: 'Verification',
      entityId: batchId,
      newValue: `ปรับสถานะเป็น ${status}`,
      reason: notes || 'บันทึกผลการตรวจสอบโดยผู้ตรวจทาน',
      fileHash: 'a74659b7244ab8b5c98c1995a5fefae33527b14d8ff21200a7470fcf4be28859',
      isPublic: true
    });
  };

  const requestAdditionalEvidence = (batchId: string, documentName: string) => {
    setBatches(prev => prev.map(b => {
      if (b.id === batchId) {
        return {
          ...b,
          verificationStatus: 'Evidence Incomplete',
          notes: `ผู้ตรวจทานขอเอกสารเพิ่มเติม: ${documentName}`,
          updatedAt: new Date().toISOString()
        };
      }
      return b;
    }));

    setNotifications(prev => [
      {
        id: `NOTIF-${Date.now()}`,
        type: 'doc_requested',
        severity: 'warning',
        title: 'ขอเอกสารหลักฐานเพิ่มเติม',
        message: `ผู้ตรวจทานต้องการเอกสาร "${documentName}" เพิ่มเติมสำหรับล็อต ${batchId}`,
        targetPage: 'evidence',
        targetId: batchId,
        timestamp: new Date().toISOString(),
        read: false
      },
      ...prev
    ]);

    addAuditLog({
      userId: currentUser.id,
      userName: currentUser.name,
      userRole: currentUser.role,
      action: 'Evidence Requested',
      entityType: 'Verification',
      entityId: batchId,
      newValue: `ขอเอกสาร: ${documentName}`,
      reason: 'เอกสารประกอบไม่เพียงพอต่อการตรวจสอบตามเกณฑ์',
      fileHash: 'none',
      isPublic: false
    });
  };

  const addReceipt = (newRcp: SupplierMaterialReceipt) => {
    setReceipts(prev => [newRcp, ...prev]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const addAuditLog = (logData: Omit<AuditLogEntry, 'id' | 'timestamp'>) => {
    const newEntry: AuditLogEntry = {
      ...logData,
      id: `LOG-${Date.now().toString().slice(-5)}`,
      timestamp: new Date().toISOString()
    };
    setAuditLogs(prev => [newEntry, ...prev]);
  };

  const addFeedback = (feedbackData: Omit<ConsumerFeedback, 'id' | 'submittedAt' | 'status'>) => {
    const newFeedback: ConsumerFeedback = {
      ...feedbackData,
      id: `FDB-${Date.now().toString().slice(-4)}`,
      submittedAt: new Date().toISOString(),
      status: 'Received'
    };
    setFeedbacks(prev => [newFeedback, ...prev]);

    // Send internal alert
    setNotifications(prev => [
      {
        id: `NOTIF-${Date.now()}`,
        type: 'status_changed',
        severity: 'info',
        title: `มีข้อสอบถามใหม่จากผู้บริโภค (${feedbackData.category})`,
        message: `สำหรับล็อต ${feedbackData.batchNumber}: "${feedbackData.message.slice(0, 60)}..."`,
        targetPage: 'transparency',
        targetId: newFeedback.id,
        timestamp: new Date().toISOString(),
        read: false
      },
      ...prev
    ]);
  };

  // Scenario Jump Function
  const loadScenario = (scenarioNum: number) => {
    setActiveScenario(scenarioNum);
    if (scenarioNum === 1) {
      // Scenario 1: ล็อตข้อมูลสอดคล้อง (Claim 30%, Actual 30%, Evidence Consistent)
      setSelectedBatchId('BATCH-2024-0801');
      setActivePage('passport');
    } else if (scenarioNum === 2) {
      // Scenario 2: ล็อตข้อมูลไม่สอดคล้อง (Claim 30%, Actual 20%, Review Required)
      setSelectedBatchId('BATCH-2024-0915');
      setActivePage('batches');
    } else if (scenarioNum === 3) {
      // Scenario 3: ใบรับรองหมดอายุ (Expired Certificate)
      setSelectedBatchId('BATCH-2024-0510');
      setActivePage('continuous');
    } else if (scenarioNum === 4) {
      // Scenario 4: เปลี่ยนผู้จัดส่งวัตถุดิบ (Supplier Changed -> Pending Reverification)
      setSelectedBatchId('BATCH-2024-1020');
      setActivePage('continuous');
    }
  };

  const resetAllData = () => {
    localStorage.removeItem('greenproof_products');
    localStorage.removeItem('greenproof_batches');
    localStorage.removeItem('greenproof_receipts');
    localStorage.removeItem('greenproof_audit_logs');
    localStorage.removeItem('greenproof_notifications');
    localStorage.removeItem('greenproof_feedbacks');
    setProducts(INITIAL_PRODUCTS);
    setBatches(INITIAL_BATCHES);
    setReceipts(INITIAL_RECEIPTS);
    setAuditLogs(INITIAL_AUDIT_LOGS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setFeedbacks(INITIAL_FEEDBACKS);
    setActiveScenario(null);
    setSelectedBatchId('BATCH-2024-0801');
    setActivePage('dashboard');
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentRole,
        products,
        addProduct,
        batches,
        addBatch,
        updateBatchVerification,
        requestAdditionalEvidence,
        receipts,
        addReceipt,
        notifications,
        markNotificationRead,
        markAllNotificationsRead,
        auditLogs,
        addAuditLog,
        feedbacks,
        addFeedback,
        activePage,
        setActivePage,
        selectedBatchId,
        setSelectedBatchId,
        activeScenario,
        loadScenario,
        resetAllData
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

