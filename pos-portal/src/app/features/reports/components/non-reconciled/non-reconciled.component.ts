import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { ApiService } from '../../../../core/services/api.service';
import { BatchNonReconciled, PaginatedBatchNonReconciled, NonReconciledReport } from '../../../../models/report.model';

@Component({
  selector: 'app-non-reconciled',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  template: `
    <div class="h-full bg-gray-50 flex flex-col">
      <!-- Header Section -->
      <div class="bg-white shadow-sm border-b px-6 py-4 flex-shrink-0">
        <div class="flex items-center gap-4">
          <button (click)="goBack()" 
                  class="text-gray-600 hover:text-gray-900 transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
            </svg>
          </button>
          <div class="flex-1">
            <h1 class="text-2xl font-bold text-gray-900">{{ 'pages.nonReconciledReport' | translate }}</h1>
            <p class="text-sm text-gray-600 mt-1">{{ 'pages.batchesWithNonReconciled' | translate }}</p>
          </div>
          <button (click)="exportToCsv()" 
                  class="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-2.5 rounded-lg hover:from-green-600 hover:to-green-700 transition-all shadow-sm text-sm font-medium">
            <span class="flex items-center gap-2">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
              {{ 'common.export' | translate }}
            </span>
          </button>
        </div>
      </div>

      <!-- Alert Banner -->
      <div class="bg-red-50 border-l-4 border-red-400 px-6 py-3 flex-shrink-0">
        <div class="flex">
          <div class="flex-shrink-0">
            <svg class="h-5 w-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"></path>
            </svg>
          </div>
          <div class="ml-3">
            <p class="text-sm text-red-700">
              J3 Report: Non-reconciled transactions requiring investigation
            </p>
          </div>
        </div>
      </div>

      <!-- Search and Filter Section -->
      <div class="bg-white border-b px-6 py-4 flex-shrink-0">
        <div class="flex gap-4">
          <input [(ngModel)]="searchTid" 
                 (ngModelChange)="onSearch()"
                 type="number" 
                 [placeholder]="'batches.searchByTid' | translate"
                 class="flex-1 border border-gray-300 rounded-lg px-4 py-2.5 bg-white focus:ring-2 focus:ring-paysky-primary focus:border-transparent outline-none transition-all">
          <input [(ngModel)]="searchMid" 
                 (ngModelChange)="onSearch()"
                 type="number" 
                 [placeholder]="'batches.searchByMid' | translate"
                 class="flex-1 border border-gray-300 rounded-lg px-4 py-2.5 bg-white focus:ring-2 focus:ring-paysky-primary focus:border-transparent outline-none transition-all">
          <input [(ngModel)]="searchBatchId" 
                 (ngModelChange)="onSearch()"
                 type="number" 
                 [placeholder]="'batches.searchByBatchId' | translate"
                 class="flex-1 border border-gray-300 rounded-lg px-4 py-2.5 bg-white focus:ring-2 focus:ring-paysky-primary focus:border-transparent outline-none transition-all">
        </div>
      </div>

      <!-- Loading State -->
      <div *ngIf="loading" class="flex-1 flex items-center justify-center">
        <div class="text-center">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-paysky-primary mx-auto"></div>
          <p class="mt-4 text-gray-600">{{ 'reports.loadingNonReconciled' | translate }}</p>
        </div>
      </div>

      <!-- Error State -->
      <div *ngIf="error && !loading" class="flex-1 flex items-center justify-center px-6">
        <div class="bg-red-50 border border-red-200 text-red-800 px-6 py-4 rounded-lg max-w-md">
          <p class="font-medium">Error loading non-reconciled transactions</p>
          <p class="text-sm mt-1">{{ error }}</p>
        </div>
      </div>

      <!-- Table Section with Scrollbar -->
      <div *ngIf="paginatedData && !loading" class="flex-1 overflow-auto px-6 py-4 min-h-0">
        <div class="bg-white rounded-lg shadow-sm overflow-hidden">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{{ 'batchTracking.batchId' | translate }}</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{{ 'batchTracking.tid' | translate }}</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{{ 'batchTracking.mid' | translate }}</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{{ 'reports.transactionCount' | translate }}</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{{ 'reports.totalAmount' | translate }}</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{{ 'batchTracking.reconciliationDate' | translate }}</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{{ 'table.actions' | translate }}</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr *ngFor="let batch of paginatedData.items" class="hover:bg-gray-50 transition-colors">
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{{ batch.batchId }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{ batch.tid }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{ batch.mid }}</td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span class="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                    {{ batch.errorCount }} {{ batch.errorCount === 1 ? 'Transaction' : 'Transactions' }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{{ formatCurrency(batch.totalAmount) }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{ formatDate(batch.reconciliationDate) }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm">
                  <button (click)="viewReport(batch)" 
                          class="bg-white text-gray-900 border-2 border-black hover:bg-gray-50 font-medium px-4 py-2 rounded-lg transition-colors">
                    {{ 'reports.viewReport' | translate }}
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Empty State -->
        <div *ngIf="paginatedData.items.length === 0" 
             class="bg-white rounded-lg shadow-sm p-12 text-center mt-4">
          <svg class="mx-auto h-12 w-12 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <h3 class="mt-2 text-sm font-medium text-gray-900">{{ 'batches.noBatches' | translate }}</h3>
          <p class="mt-1 text-sm text-gray-500">{{ 'batches.tryAdjusting' | translate }}</p>
        </div>
      </div>

      <!-- Pagination Footer -->
      <div *ngIf="paginatedData && !loading" class="bg-white border-t-2 border-blue-400 px-6 py-4 flex-shrink-0 shadow-md">
        <div class="flex items-center justify-between">
          <div class="text-sm font-medium text-gray-700">
            {{ 'common.showing' | translate }} <span class="text-blue-600 font-semibold">{{ getStartIndex() }}</span> {{ 'common.to' | translate }} 
            <span class="text-blue-600 font-semibold">{{ getEndIndex() }}</span> {{ 'common.of' | translate }} 
            <span class="text-red-600 font-semibold">{{ paginatedData.totalCount }}</span> {{ 'common.results' | translate }}
          </div>
          <div class="flex items-center gap-2">
            <button (click)="previousPage()" 
                    [disabled]="!paginatedData.hasPreviousPage"
                    [ngClass]="{
                      'opacity-40 cursor-not-allowed bg-gray-100': !paginatedData.hasPreviousPage,
                      'bg-blue-600 text-white hover:bg-blue-700': paginatedData.hasPreviousPage
                    }"
                    class="px-4 py-2 rounded-md text-sm font-medium shadow-sm transition-all">
              {{ 'common.previous' | translate }}
            </button>
            <div class="px-4 py-2 text-sm font-semibold bg-blue-600 text-white rounded-md shadow-sm">
              {{ 'common.page' | translate }} {{ paginatedData.pageNumber }} / {{ paginatedData.totalPages }}
            </div>
            <button (click)="nextPage()" 
                    [disabled]="!paginatedData.hasNextPage"
                    [ngClass]="{
                      'opacity-40 cursor-not-allowed bg-gray-100': !paginatedData.hasNextPage,
                      'bg-blue-600 text-white hover:bg-blue-700': paginatedData.hasNextPage
                    }"
                    class="px-4 py-2 rounded-md text-sm font-medium shadow-sm transition-all">
              {{ 'common.next' | translate }}
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class NonReconciledComponent implements OnInit {
  paginatedData: PaginatedBatchNonReconciled | null = null;
  loading = false;
  error: string | null = null;
  currentPage = 1;
  pageSize = 10;
  searchTid: number | null = null;
  searchMid: number | null = null;
  searchBatchId: number | null = null;

  constructor(private apiService: ApiService, private router: Router) {}

  ngOnInit(): void { this.loadReports(); }

  loadReports(): void {
    this.loading = true;
    this.error = null;
    const params: any = { pageNumber: 1, pageSize: 1000 }; // Get all transactions to group them
    if (this.searchTid) params.tid = this.searchTid;
    if (this.searchMid) params.mid = this.searchMid;
    if (this.searchBatchId) params.batchId = this.searchBatchId;
    
    // Use the existing transaction-level endpoint and group on frontend
    this.apiService.getNonReconciledReport(params).subscribe({
      next: (response) => { 
        // Group transactions by batch
        const grouped = this.groupTransactionsByBatch(response.data.items);
        
        // Apply pagination to grouped batches
        const startIndex = (this.currentPage - 1) * this.pageSize;
        const endIndex = startIndex + this.pageSize;
        const paginatedItems = grouped.slice(startIndex, endIndex);
        
        this.paginatedData = {
          items: paginatedItems,
          totalCount: grouped.length,
          pageNumber: this.currentPage,
          pageSize: this.pageSize,
          totalPages: Math.ceil(grouped.length / this.pageSize),
          hasPreviousPage: this.currentPage > 1,
          hasNextPage: this.currentPage < Math.ceil(grouped.length / this.pageSize)
        };
        
        this.loading = false; 
      },
      error: (err) => { 
        this.error = err.message; 
        this.loading = false; 
      }
    });
  }
  
  private groupTransactionsByBatch(transactions: NonReconciledReport[]): BatchNonReconciled[] {
    const batchMap = new Map<string, BatchNonReconciled>();
    
    transactions.forEach(txn => {
      const key = `${txn.batchId}-${txn.tid}-${txn.mid}`;
      
      if (!batchMap.has(key)) {
        batchMap.set(key, {
          batchId: txn.batchId,
          tid: txn.tid,
          mid: txn.mid,
          errorCount: 0,
          totalAmount: 0,
          reconciliationDate: txn.reconciliationDate,
          settlementDate: txn.settlementDate,
          reports: []
        });
      }
      
      const batch = batchMap.get(key)!;
      batch.errorCount++;
      batch.totalAmount += txn.amount;
      batch.reports.push(txn);
    });
    
    return Array.from(batchMap.values()).sort((a, b) => b.batchId - a.batchId);
  }

  onSearch(): void { this.currentPage = 1; this.loadReports(); }
  
  previousPage(): void { 
    if (this.paginatedData?.hasPreviousPage) { 
      this.currentPage--; 
      this.loadReports(); 
    }
  }
  
  nextPage(): void { 
    if (this.paginatedData?.hasNextPage) { 
      this.currentPage++; 
      this.loadReports(); 
    }
  }
  
  viewReport(batch: BatchNonReconciled): void { 
    // Navigate to reporting page to view full report details
    this.router.navigate(['/eod/reporting'], { 
      queryParams: { 
        batchId: batch.batchId,
        mid: batch.mid,
        tid: batch.tid
      } 
    });
  }
  
  goBack(): void { this.router.navigate(['/eod/dashboard']); }
  
  formatCurrency(amount: number): string { 
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount); 
  }
  
  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  }
  
  getStartIndex(): number { return this.paginatedData ? (this.paginatedData.pageNumber - 1) * this.paginatedData.pageSize + 1 : 0; }
  getEndIndex(): number { return this.paginatedData ? Math.min(this.paginatedData.pageNumber * this.paginatedData.pageSize, this.paginatedData.totalCount) : 0; }
  
  exportToCsv(): void {
    if (!this.paginatedData) return;
    const headers = ['Batch ID', 'TID', 'MID', 'Transaction Count', 'Total Amount', 'Reconciliation Date', 'Settlement Date'];
    const rows = this.paginatedData.items.map(b => [
      b.batchId, 
      b.tid, 
      b.mid, 
      b.errorCount, 
      b.totalAmount, 
      b.reconciliationDate, 
      b.settlementDate
    ]);
    let csv = headers.join(',') + '\n';
    rows.forEach(row => { csv += row.join(',') + '\n'; });
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `non-reconciled-batches-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  }
}

