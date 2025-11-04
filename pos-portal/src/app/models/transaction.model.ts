// Transaction Models
export interface Transaction {
  id: number;
  transactionId: number;
  tid: number;
  mid: number;
  reconciliationDate: string;
  settlementDate: string;
  batchId: number;
  amount: number;
  creditAmount: number;
  debitAmount: number;
  isSettled: boolean;
  rrn: string;
  stan: string;
  txnTypeId: number;
  source: string;
}

export interface PaginatedTransactions {
  items: Transaction[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
}

export interface GetTransactionsParams {
  pageNumber?: number;
  pageSize?: number;
  source?: 'settlement' | 'staging' | 'all';
  fromDate?: string;
  toDate?: string;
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
