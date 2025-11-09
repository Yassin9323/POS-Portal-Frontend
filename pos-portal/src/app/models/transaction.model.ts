// Transaction Models (from Transaction table)
export interface Transaction {
  id: number;
  date?: string;
  amount?: number;
  cardNo?: string;
  cardHolderName?: string;
  terminalId: number;
  terminalNodeId?: number;
  merchantId?: number;
  merchantName?: string;
  responseCode?: number;
  authCode?: string;
  rrn?: number;
  stan?: string;
  hostDate?: string;
  batchNo?: number;
  txnTypeId: number;
  isRefunded: boolean;
  orderId?: string;
  invoiceNumber?: string;
  mobile?: string;
  email?: string;
  currencyId?: number;
  externalReceiptNo?: string;
  isCaptured?: boolean;
  bankId?: number;
  originalTxnId?: number;
}

// ReconciliationSettlement Models (from ReconciliationSettlement table)
export interface ReconciliationSettlement {
  id: number;
  transactionId?: number;
  tid?: number;
  mid?: number;
  reconciliationDate?: string;
  settlementDate?: string;
  batchId?: number;
  amount?: number;
  creditAmount?: number;
  debitAmount?: number;
  isSettled?: boolean;
  rrn?: string;
  stan?: string;
  txnTypeId: number;
  mode: number; // 1=Online, 2=OfflineUpload, 3=BatchUpload
}

// ReconciliationStaging Models (from ReconciliationStaging table)
export interface ReconciliationStaging {
  id: number;
  transactionId?: number;
  tid?: number;
  mid?: number;
  reconciliationDate?: string;
  settlementDate?: string;
  batchId?: number;
  amount?: number;
  creditAmount?: number;
  debitAmount?: number;
  isSettled?: boolean;
  isArchived?: boolean;
  rrn?: string;
  stan?: string;
  txnTypeId: number;
}

// Paginated Results
export interface PaginatedTransactions {
  items: Transaction[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
}

export interface PaginatedReconciliationSettlements {
  items: ReconciliationSettlement[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
}

export interface PaginatedReconciliationStaging {
  items: ReconciliationStaging[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
}

// Query Parameters
export interface GetTransactionsParams {
  pageNumber?: number;
  pageSize?: number;
  terminalId?: number;
  terminalNodeId?: number;
  merchantId?: number;
  batchNo?: number;
  bid?: number;
  mode?: number;
  txnType?: number;
  responseCode?: number;
  rrn?: string;
  stan?: string;
  cardNo?: string;
  externalReceiptNo?: string;
  orderId?: string;
  invoiceNumber?: string;
  fromDate?: string;
  toDate?: string;
  isRefunded?: boolean;
  isCaptured?: boolean;
  bankId?: number;
  minAmount?: number;
  maxAmount?: number;
}

export interface GetReconciliationSettlementsParams {
  pageNumber?: number;
  pageSize?: number;
  batchId?: number;
  tid?: number;
  mid?: number;
  mode?: number; // 1=Online, 2=OfflineUpload, 3=BatchUpload
  isSettled?: boolean;
}

export interface GetReconciliationStagingParams {
  pageNumber?: number;
  pageSize?: number;
  batchId?: number;
  tid?: number;
  mid?: number;
  isSettled?: boolean;
  isArchived?: boolean;
}

// Timeline Models
export interface TimelineStep {
  stepName: string;
  description: string;
  timestamp: string;
  status: string;
  details: Record<string, any>;
}

export interface BatchTimeline {
  batchId: number;
  steps: TimelineStep[];
}

// Reconciliation Models
export interface ReconciliationDifference {
  rrn: string;
  stan: string;
  settlementAmount: number | null;
  stagingAmount: number | null;
  differenceType: string;
  details: string;
}

export interface ReconciliationComparison {
  batchId: number;
  settlementCount: number;
  stagingCount: number;
  settlementAmount: number;
  stagingAmount: number;
  matchedCount: number;
  unmatchedSettlement: number;
  unmatchedStaging: number;
  differences: ReconciliationDifference[];
}
