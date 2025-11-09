import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, retry, timeout } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

// Import Models
import { ApiResponse } from '../../models/api-response.model';
import { DashboardStats } from '../../models/dashboard.model';
import {
  Batch,
  PaginatedBatches,
  GetBatchesParams,
  SearchBatchesParams,
  UpdateBatchFlagsParams
} from '../../models/batch.model';
import {
  PaginatedTransactions,
  GetTransactionsParams,
  BatchTimeline,
  ReconciliationComparison,
  PaginatedReconciliationSettlements,
  PaginatedReconciliationStaging,
  GetReconciliationSettlementsParams,
  GetReconciliationStagingParams
} from '../../models/transaction.model';
import {
  Merchant,
  PaginatedMerchants,
  GetMerchantsParams
} from '../../models/merchant.model';
import {
  Terminal,
  PaginatedTerminals,
  GetTerminalsParams
} from '../../models/terminal.model';
import {
  ReportsSummary,
  PaginatedTechnicalErrors,
  TechnicalErrorReport,
  PaginatedNonReconciled,
  NonReconciledReport,
  GetReportsParams,
  BatchTechnicalError,
  PaginatedBatchTechnicalErrors
} from '../../models/report.model';
import { PaginationParams } from '../../models/pagination.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private readonly baseUrl = environment.apiUrl;
  private readonly apiTimeout = environment.apiTimeout;

  constructor(private http: HttpClient) {}

  // ========================================
  // 1. Dashboard API
  // ========================================

  getDashboardStats(): Observable<ApiResponse<DashboardStats>> {
    return this.http.get<ApiResponse<DashboardStats>>(`${this.baseUrl}/dashboard/stats`)
      .pipe(
        timeout(this.apiTimeout),
        retry(1),
        catchError(this.handleError)
      );
  }

  // ========================================
  // 2. Batch Management APIs
  // ========================================

  getBatches(params: GetBatchesParams = {}): Observable<ApiResponse<PaginatedBatches>> {
    const httpParams = this.buildHttpParams(params);
    return this.http.get<ApiResponse<PaginatedBatches>>(`${this.baseUrl}/batches`, { params: httpParams })
      .pipe(timeout(this.apiTimeout), catchError(this.handleError));
  }

  getBatchById(id: number): Observable<ApiResponse<Batch>> {
    return this.http.get<ApiResponse<Batch>>(`${this.baseUrl}/batches/${id}`)
      .pipe(timeout(this.apiTimeout), catchError(this.handleError));
  }

  // Use getBatches with status filter instead of separate endpoints
  getFailedBatches(params: PaginationParams = {}): Observable<ApiResponse<PaginatedBatches>> {
    const httpParams = this.buildHttpParams({ ...params, status: 'Failed' });
    return this.http.get<ApiResponse<PaginatedBatches>>(`${this.baseUrl}/batches`, { params: httpParams })
      .pipe(timeout(this.apiTimeout), catchError(this.handleError));
  }

  getClosedBatches(params: PaginationParams = {}): Observable<ApiResponse<PaginatedBatches>> {
    const httpParams = this.buildHttpParams({ ...params, status: 'Settled' });
    return this.http.get<ApiResponse<PaginatedBatches>>(`${this.baseUrl}/batches`, { params: httpParams })
      .pipe(timeout(this.apiTimeout), catchError(this.handleError));
  }

  getActiveBatches(params: PaginationParams = {}): Observable<ApiResponse<PaginatedBatches>> {
    const httpParams = this.buildHttpParams({ ...params, status: 'Active' });
    return this.http.get<ApiResponse<PaginatedBatches>>(`${this.baseUrl}/batches`, { params: httpParams })
      .pipe(timeout(this.apiTimeout), catchError(this.handleError));
  }

  updateBatchFlags(id: number, flags: UpdateBatchFlagsParams): Observable<ApiResponse<Batch>> {
    return this.http.put<ApiResponse<Batch>>(`${this.baseUrl}/batches/${id}/flags`, flags)
      .pipe(timeout(this.apiTimeout), catchError(this.handleError));
  }

  // ========================================
  // 3. Transactions APIs
  // ========================================

  // Get transactions from Transaction table
  getTransactions(params: GetTransactionsParams = {}): Observable<ApiResponse<PaginatedTransactions>> {
    const httpParams = this.buildHttpParams(params);
    return this.http.get<ApiResponse<PaginatedTransactions>>(`${this.baseUrl}/transactions`, { params: httpParams })
      .pipe(timeout(this.apiTimeout), catchError(this.handleError));
  }

  // Get reconciliation settlement records from ReconciliationSettlement table
  getReconciliationSettlements(params: GetReconciliationSettlementsParams = {}): Observable<ApiResponse<PaginatedReconciliationSettlements>> {
    const httpParams = this.buildHttpParams(params);
    return this.http.get<ApiResponse<PaginatedReconciliationSettlements>>(`${this.baseUrl}/transactions/reconciliation-settlements`, { params: httpParams })
      .pipe(timeout(this.apiTimeout), catchError(this.handleError));
  }

  // Get reconciliation staging records from ReconciliationStaging table
  getReconciliationStaging(params: GetReconciliationStagingParams = {}): Observable<ApiResponse<PaginatedReconciliationStaging>> {
    const httpParams = this.buildHttpParams(params);
    return this.http.get<ApiResponse<PaginatedReconciliationStaging>>(`${this.baseUrl}/transactions/staging`, { params: httpParams })
      .pipe(timeout(this.apiTimeout), catchError(this.handleError));
  }

  getTransactionById(id: number): Observable<ApiResponse<any>> {
    return this.http.get<ApiResponse<any>>(`${this.baseUrl}/transactions/${id}`)
      .pipe(timeout(this.apiTimeout), catchError(this.handleError));
  }

  // Get batch transactions using /transactions?bid={batchId}
  getBatchTransactions(batchId: number, params: GetTransactionsParams = {}): Observable<ApiResponse<PaginatedTransactions>> {
    const httpParams = this.buildHttpParams({ ...params, bid: batchId });
    return this.http.get<ApiResponse<PaginatedTransactions>>(`${this.baseUrl}/transactions`, { params: httpParams })
      .pipe(timeout(this.apiTimeout), catchError(this.handleError));
  }

  // ========================================
  // 4. Merchants APIs
  // ========================================

  getMerchants(params: GetMerchantsParams = {}): Observable<ApiResponse<PaginatedMerchants>> {
    const httpParams = this.buildHttpParams(params);
    return this.http.get<ApiResponse<PaginatedMerchants>>(`${this.baseUrl}/merchants`, { params: httpParams })
      .pipe(timeout(this.apiTimeout), catchError(this.handleError));
  }

  getMerchantById(merchantRefId: number): Observable<ApiResponse<Merchant>> {
    return this.http.get<ApiResponse<Merchant>>(`${this.baseUrl}/merchants/${merchantRefId}`)
      .pipe(timeout(this.apiTimeout), catchError(this.handleError));
  }

  // Get merchant batches using /batches?mid={merchantId}
  getMerchantBatches(merchantRefId: number, params: PaginationParams = {}): Observable<ApiResponse<PaginatedBatches>> {
    const httpParams = this.buildHttpParams({ ...params, mid: merchantRefId });
    return this.http.get<ApiResponse<PaginatedBatches>>(`${this.baseUrl}/batches`, { params: httpParams })
      .pipe(timeout(this.apiTimeout), catchError(this.handleError));
  }

  // ========================================
  // 5. Terminals APIs
  // ========================================

  getTerminals(params: GetTerminalsParams = {}): Observable<ApiResponse<PaginatedTerminals>> {
    const httpParams = this.buildHttpParams(params);
    return this.http.get<ApiResponse<PaginatedTerminals>>(`${this.baseUrl}/terminals`, { params: httpParams })
      .pipe(timeout(this.apiTimeout), catchError(this.handleError));
  }

  getTerminalById(nodeId: number): Observable<ApiResponse<Terminal>> {
    return this.http.get<ApiResponse<Terminal>>(`${this.baseUrl}/terminals/${nodeId}`)
      .pipe(timeout(this.apiTimeout), catchError(this.handleError));
  }

  // Get terminal batches using /batches?tid={terminalId}
  getTerminalBatches(nodeId: number, params: PaginationParams = {}): Observable<ApiResponse<PaginatedBatches>> {
    const httpParams = this.buildHttpParams({ ...params, tid: nodeId });
    return this.http.get<ApiResponse<PaginatedBatches>>(`${this.baseUrl}/batches`, { params: httpParams})
      .pipe(timeout(this.apiTimeout), catchError(this.handleError));
  }

  // ========================================
  // 6. Reports APIs
  // ========================================

  getTechnicalErrorsReport(params: GetReportsParams = {}): Observable<ApiResponse<PaginatedTechnicalErrors>> {
    const httpParams = this.buildHttpParams(params);
    return this.http.get<ApiResponse<PaginatedTechnicalErrors>>(`${this.baseUrl}/reports/technical-errors`, { params: httpParams })
      .pipe(timeout(this.apiTimeout), catchError(this.handleError));
  }

  getNonReconciledReport(params: GetReportsParams = {}): Observable<ApiResponse<PaginatedNonReconciled>> {
    const httpParams = this.buildHttpParams(params);
    return this.http.get<ApiResponse<PaginatedNonReconciled>>(`${this.baseUrl}/reports/non-reconciled`, { params: httpParams })
      .pipe(timeout(this.apiTimeout), catchError(this.handleError));
  }

  // ========================================
  // Utility Methods
  // ========================================

  private buildHttpParams(params: any): HttpParams {
    let httpParams = new HttpParams();
    
    Object.keys(params).forEach(key => {
      const value = params[key];
      if (value !== null && value !== undefined && value !== '') {
        httpParams = httpParams.set(key, value.toString());
      }
    });
    
    return httpParams;
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An unknown error occurred';
    
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else {
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
      if (error.error && error.error.message) {
        errorMessage = error.error.message;
      }
    }
    
    console.error('API Error:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
