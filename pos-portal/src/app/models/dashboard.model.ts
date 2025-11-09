// Dashboard Statistics Model
export interface DashboardStats {
  totalMerchants: number;
  totalTerminals: number;
  totalBatches: number;
  activeBatches: number;
  settledBatches: number; // Changed from closedBatches to match backend
  failedBatches: number;
  technicalErrorsCount: number;
  nonReconciledCount: number;
  totalBatchAmount: number;
  lastBatchDate: string;
}
