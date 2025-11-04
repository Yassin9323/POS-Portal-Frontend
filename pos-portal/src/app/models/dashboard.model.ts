// Dashboard Statistics Model
export interface DashboardStats {
  totalMerchants: number;
  totalTerminals: number;
  totalBatches: number;
  activeBatches: number;
  closedBatches: number;
  failedBatches: number;
  technicalErrorsCount: number;
  nonReconciledCount: number;
  totalBatchAmount: number;
  lastBatchDate: string;
}
