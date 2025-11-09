// Batch Models
export interface Batch {
  id: number;
  tid: number;
  mid: number;
  isSettled: boolean;
  creationDate: string;
  settlementDate: string | null;
  creditAmount: number;
  debitAmount: number;
  creditCount: number;
  debitCount: number;
  amount: number;
  isReconciliationSended: boolean;
  isAdvanceReconciliationSended: boolean;
  isFailedAdvanceReconciliation: boolean;
  techErrorsReport: boolean;
  merging: boolean;
  nonReconciledReport: boolean;
  offlineUploadSent: boolean;
  batchUploadSent: boolean;
  status: string;
}

export interface PaginatedBatches {
  items: Batch[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

export interface GetBatchesParams {
  pageNumber?: number;
  pageSize?: number;
  mid?: number;
  tid?: number;
  bid?: number;
  isSettled?: boolean;
  fromDate?: string;
  toDate?: string;
  isFailed?: boolean;
  status?: string;
  orderBy?: string;
  orderDirection?: string;
}

export interface SearchBatchesParams {
  mid?: number;
  tid?: number;
  bid?: number;
}

export interface UpdateBatchFlagsParams {
  isSettled?: boolean;
  isReconciliationSended?: boolean;
  isAdvanceReconciliationSended?: boolean;
  isFailedAdvanceReconciliation?: boolean;
  techErrorsReport?: boolean;
  merging?: boolean;
  nonReconciledReport?: boolean;
  offlineUploadSent?: boolean;
  batchUploadSent?: boolean;
}
