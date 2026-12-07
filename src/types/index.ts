export type UserRole = 'consumer' | 'manufacturer' | 'verifier' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  organization: string;
  organizationId: string;
  avatar?: string;
  title?: string;
}

export type CertificateSourceStatus = 
  | 'Pending Source Verification' 
  | 'Source Verified' 
  | 'Expired' 
  | 'Revoked' 
  | 'Scope Mismatch';

export interface Certificate {
  id: string;
  productId: string;
  issuingBody: string;
  certType: string;
  certNumber: string;
  issueDate: string;
  expiryDate: string;
  scope: string;
  sourceVerificationUrl: string;
  sourceCheckStatus: CertificateSourceStatus;
  lastSourceCheckedAt: string;
  documentFileName: string;
  fileHash: string; // SHA-256
  isOfficialStateCert: boolean; // Must clearly distinguish official vs internal
}

export interface Product {
  id: string;
  productCode: string;
  name: string;
  companyId: string;
  companyName: string;
  category: string;
  description: string;
  materialType: string;
  claimedRecycledPercentage: number; // e.g. 30%
  manufacturingLocation: string;
  productionStartDate: string;
  relevantStandards: string[];
  certificates: Certificate[];
  createdAt: string;
  updatedAt: string;
}

export type VerificationStatus = 
  | 'Pending Review'
  | 'Evidence Incomplete'
  | 'Evidence Consistent'
  | 'Inconsistency Detected'
  | 'Review Required'
  | 'Pending Reverification'
  | 'Independent Verification Required';

export type ClaimBatchStatus = 
  | 'Consistent' 
  | 'Claim–Batch Mismatch';

export interface BatchMaterialUsage {
  totalMaterialWeightKg: number;
  recycledWeightKg: number;
  virginWeightKg: number;
  otherWeightKg: number; // additives, colorants
  calculatedPercentage: number;
  lossTolerancePercentage: number; // standard process loss e.g. 2%
  calculationFormula: string;
}

export interface Batch {
  id: string;
  batchNumber: string;
  productId: string;
  productName: string;
  productionDate: string;
  productionVolumeUnits: number;
  materialUsage: BatchMaterialUsage;
  supplierId: string;
  supplierName: string;
  rawMaterialBatchNumber: string;
  receiptNumber: string;
  receiptDocFileName: string;
  receiptDocHash: string;
  testReportNumber: string;
  testReportFileName: string;
  testReportHash: string;
  claimBatchStatus: ClaimBatchStatus;
  verificationStatus: VerificationStatus;
  hasAllocationConflict: boolean;
  notes?: string;
  lastReviewedAt?: string;
  reviewedBy?: string;
  reviewNotes?: string;
  reviewChecklist?: {
    certValid: boolean;
    batchDataMatch: boolean;
    supplierTraceable: boolean;
    testReportValid: boolean;
  };
  reverificationRequired?: boolean;
  reverificationReason?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SupplierMaterialReceipt {
  id: string;
  receiptNumber: string;
  supplierName: string;
  materialType: string;
  receiptDate: string;
  totalReceivedKg: number;
  allocations: {
    batchId: string;
    batchNumber: string;
    allocatedKg: number;
    allocationDate: string;
  }[];
  totalAllocatedKg: number;
  conflictDetected: boolean;
  hash: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  action: string;
  entityType: 'Product' | 'Batch' | 'Certificate' | 'Supplier' | 'Verification' | 'User';
  entityId: string;
  previousValue?: string;
  newValue?: string;
  reason?: string;
  fileHash?: string;
  isPublic: boolean;
}

export type AlertType = 
  | 'cert_expiring'
  | 'claim_mismatch'
  | 'allocation_conflict'
  | 'reverification_due'
  | 'doc_requested'
  | 'status_changed'
  | 'material_changed';

export interface AppNotification {
  id: string;
  type: AlertType;
  severity: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
  targetPage: string;
  targetId?: string;
  timestamp: string;
  read: boolean;
}

export interface ConsumerFeedback {
  id: string;
  batchNumber: string;
  productName: string;
  submittedAt: string;
  category: 'Inquiry' | 'Discrepancy Suspicion' | 'Packaging Defect' | 'General Question';
  message: string;
  consumerEmail?: string;
  status: 'Received' | 'Under Investigation' | 'Resolved';
  internalNotes?: string;
}

export interface LegalComplianceReport {
  id: string;
  reportNumber: string;
  generatedAt: string;
  productId: string;
  productName: string;
  claimedFeature: string;
  batchSample: string;
  legalSections: {
    section: string;
    title: string;
    description: string;
    complianceSummary: string;
    status: 'Compliant' | 'Caution' | 'Action Required';
  }[];
  evidenceList: {
    name: string;
    type: string;
    hash: string;
    verifiedDate: string;
  }[];
  preAdReviewReadiness: 'Ready for OCPB Submission' | 'Additional Evidence Needed' | 'Not Ready';
  disclaimer: string;
}

export interface VerificationRuleResult {
  ruleId: string;
  ruleName: string;
  passed: boolean;
  severity: 'normal' | 'warning' | 'danger';
  detail: string;
  recommendation?: string;
}

