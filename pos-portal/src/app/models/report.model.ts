// Report Models
export interface ReportsSummary {
  reportType: string;
  totalCount: number;
  lastGeneratedDate: string;
  techErrorsCount: number;
  nonReconciledCount: number;
}

export interface TechnicalErrorReport {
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
  inReconciliationStaging: boolean;
  inReconciliationSettlement: boolean;
  rrn: string;
  stan: string;
  txnTypeId: number;
  errorType: string;
}

export interface PaginatedTechnicalErrors {
  items: TechnicalErrorReport[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

export interface BatchTechnicalError {
  batchId: number;
  tid: number;
  mid: number;
  errorCount: number;
  totalAmount: number;
  reconciliationDate: string;
  settlementDate: string;
  errors: TechnicalErrorReport[];
}

export interface PaginatedBatchTechnicalErrors {
  items: BatchTechnicalError[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

export interface NonReconciledReport {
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
  reportType: string;
}

export interface PaginatedNonReconciled {
  items: NonReconciledReport[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

export interface BatchNonReconciled {
  batchId: number;
  tid: number;
  mid: number;
  errorCount: number;
  totalAmount: number;
  reconciliationDate: string;
  settlementDate: string;
  reports: NonReconciledReport[];
}

export interface PaginatedBatchNonReconciled {
  items: BatchNonReconciled[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

export interface GetReportsParams {
  pageNumber?: number;
  pageSize?: number;
  batchId?: number;
  mid?: number;
  tid?: number;
  fromDate?: string;
  toDate?: string;
}
