import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { ApiService } from '../../../../core/services/api.service';
import { Batch } from '../../../../models/batch.model';
import { ReconciliationSettlement, PaginatedReconciliationSettlements } from '../../../../models/transaction.model';

@Component({
  selector: 'app-batch-transactions',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  template: `
    <div class="p-6 space-y-6">
      <!-- Header -->
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-4">
          <button (click)="goBack()" class="h-9 w-9 inline-flex items-center justify-center rounded-md border border-gray-300 bg-white hover:bg-gray-50 transition-colors">
            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <h1 class="text-2xl font-bold text-gray-900">{{ 'pages.batchTransactions' | translate }}</h1>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <div *ngIf="batch" class="flex flex-col items-end">
            <span class="text-xs text-gray-600">{{ 'batchTracking.status' | translate }}</span>
            <span [ngClass]="batch.isSettled ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800'" 
                  class="inline-flex items-center px-3 py-1 text-xs font-semibold rounded-md mt-1">
              {{ batch.isSettled ? ('status.settled' | translate) : ('status.pending' | translate) }}
            </span>
          </div>
          <button (click)="exportToCsv()" class="inline-flex items-center gap-2 border border-gray-300 bg-white text-gray-700 px-4 py-2 rounded-md hover:bg-gray-50 transition-colors">
            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            {{ 'common.exportCSV' | translate }}
          </button>
        </div>
      </div>

      <!-- Batch Summary Card -->
      <div *ngIf="batch && !loading" class="bg-white rounded-lg border border-gray-200 shadow-sm">
        <div class="p-6">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">{{ 'transactions.batchSummary' | translate }}</h3>
          <div class="grid grid-cols-2 md:grid-cols-6 gap-4">
            <div>
              <span class="text-sm text-gray-600">{{ 'batchTracking.batchId' | translate }}:</span>
              <p class="font-medium text-gray-900">{{ batch.id }}</p>
            </div>
            <div>
              <span class="text-sm text-gray-600">{{ 'batchTracking.mid' | translate }}:</span>
              <p class="font-medium text-gray-900">{{ batch.mid }}</p>
            </div>
            <div>
              <span class="text-sm text-gray-600">{{ 'batchTracking.tid' | translate }}:</span>
              <p class="font-medium text-gray-900">{{ batch.tid }}</p>
            </div>
            <div>
              <span class="text-sm text-gray-600">{{ 'batchTracking.status' | translate }}:</span>
              <span [ngClass]="batch.isSettled ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800'" 
                    class="inline-flex items-center px-3 py-1 text-xs font-semibold rounded-md mt-1">
                {{ batch.isSettled ? ('status.settled' | translate) : ('status.active' | translate) }}
              </span>
            </div>
            <div>
              <span class="text-sm text-gray-600">{{ 'batchTracking.netAmount' | translate }}:</span>
              <p class="font-medium text-blue-600">{{ formatCurrency(batch.amount) }}</p>
            </div>
            <div>
              <span class="text-sm text-gray-600">{{ 'batchTracking.totalTransactions' | translate }}:</span>
              <p class="font-medium text-gray-900">{{ getTotalTransactions() }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Filters Card -->
      <div class="bg-white rounded-lg border border-gray-200 shadow-sm">
        <div class="p-6">
          <div class="flex items-center gap-2 mb-2">
            <svg class="h-5 w-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            <h3 class="text-lg font-semibold text-gray-900">{{ 'transactions.filters' | translate }}</h3>
          </div>
          <p class="text-sm text-gray-600 mb-4">{{ 'transactions.filterAndSearch' | translate }}</p>
          <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div class="space-y-2">
              <label for="mode" class="text-sm font-medium text-gray-700">{{ 'transactions.mode' | translate }}</label>
              <select id="mode" [(ngModel)]="modeFilter" (change)="onFilterChange()" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option [ngValue]="undefined">{{ 'transactions.allModes' | translate }}</option>
                <option [ngValue]="1">{{ 'transactions.online' | translate }}</option>
                <option [ngValue]="2">{{ 'transactions.offline' | translate }}</option>
                <option [ngValue]="3">{{ 'transactions.batch' | translate }}</option>
              </select>
            </div>
            <div class="space-y-2">
              <label for="rrn" class="text-sm font-medium text-gray-700">{{ 'transactions.searchByRRN' | translate }}</label>
              <input id="rrn" type="text" [(ngModel)]="searchRRN" [placeholder]="'transactions.enterRRN' | translate" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
            </div>
            <div class="space-y-2">
              <label for="stan" class="text-sm font-medium text-gray-700">{{ 'transactions.searchBySTAN' | translate }}</label>
              <input id="stan" type="text" [(ngModel)]="searchSTAN" [placeholder]="'transactions.enterSTAN' | translate" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
            </div>
            <div class="flex items-end">
              <button (click)="handleSearch()" class="w-full inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                {{ 'common.search' | translate }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Loading State -->
      <div *ngIf="loading" class="bg-white rounded-lg border border-gray-200 shadow-sm p-12">
        <div class="text-center">
          <div class="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>
          <p class="mt-4 text-gray-600">{{ 'transactions.loadingTransactions' | translate }}</p>
        </div>
      </div>

      <!-- Error State -->
      <div *ngIf="error && !loading" class="bg-red-50 border border-red-200 text-red-800 px-6 py-4 rounded-lg">
        <p class="font-medium">{{ 'transactions.errorLoadingTransactions' | translate }}</p>
        <p class="text-sm mt-1">{{ error }}</p>
      </div>

      <!-- Transactions Table Card -->
      <div *ngIf="paginatedTransactions && !loading" class="bg-white rounded-lg border border-gray-200 shadow-sm">
        <div class="p-6">
          <div class="flex items-center justify-between mb-4">
            <div>
              <h3 class="text-lg font-semibold text-gray-900">{{ 'batchTracking.transactions' | translate }}</h3>
              <p class="text-sm text-gray-600 mt-1">
                {{ 'transactions.showing' | translate }} {{ getFilteredTransactions().length }} {{ 'common.of' | translate }} {{ paginatedTransactions.totalCount }} {{ 'batchTracking.transactions' | translate }}
              </p>
            </div>
            <div class="flex items-center gap-2">
              <label for="pageSize" class="text-sm font-medium text-gray-700">{{ 'transactions.show' | translate }}:</label>
              <select id="pageSize" [(ngModel)]="pageSize" (change)="onPageSizeChange()" class="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option [value]="10">10</option>
                <option [value]="25">25</option>
                <option [value]="50">50</option>
                <option [value]="100">100</option>
              </select>
            </div>
          </div>

          <!-- Table -->
          <div *ngIf="getFilteredTransactions().length > 0" class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200">
              <thead>
                <tr style="background-color: #4a4a4a;">
                  <th class="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider" style="color: #fff; background-color: #4a4a4a;">{{ 'table.id' | translate }}</th>
                  <th class="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider" style="color: #fff; background-color: #4a4a4a;">{{ 'table.transactionId' | translate }}</th>
                  <th class="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider" style="color: #fff; background-color: #4a4a4a;">{{ 'table.rrn' | translate }}</th>
                  <th class="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider" style="color: #fff; background-color: #4a4a4a;">{{ 'table.stan' | translate }}</th>
                  <th class="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider" style="color: #fff; background-color: #4a4a4a;">{{ 'table.terminalId' | translate }}</th>
                  <th class="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider" style="color: #fff; background-color: #4a4a4a;">{{ 'table.merchantId' | translate }}</th>
                  <th class="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider" style="color: #fff; background-color: #4a4a4a;">{{ 'table.amount' | translate }}</th>
                  <th class="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider" style="color: #fff; background-color: #4a4a4a;">{{ 'table.credit' | translate }}</th>
                  <th class="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider" style="color: #fff; background-color: #4a4a4a;">{{ 'table.debit' | translate }}</th>
                  <th class="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider" style="color: #fff; background-color: #4a4a4a;">{{ 'table.source' | translate }}</th>
                  <th class="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider" style="color: #fff; background-color: #4a4a4a;">{{ 'table.reconciliationDate' | translate }}</th>
                  <th class="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider" style="color: #fff; background-color: #4a4a4a;">{{ 'table.settlementDate' | translate }}</th>
                  <th class="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider" style="color: #fff; background-color: #4a4a4a;">{{ 'batchTracking.status' | translate }}</th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr *ngFor="let txn of getFilteredTransactions()" class="hover:bg-gray-50">
                  <td class="px-6 py-4 text-sm text-gray-900">{{ txn.id }}</td>
                  <td class="px-6 py-4 text-sm font-medium text-gray-900">{{ txn.transactionId || 'N/A' }}</td>
                  <td class="px-6 py-4 text-sm font-mono text-gray-600">{{ txn.rrn || 'N/A' }}</td>
                  <td class="px-6 py-4 text-sm font-mono text-gray-600">{{ txn.stan || 'N/A' }}</td>
                  <td class="px-6 py-4 text-sm text-gray-900">{{ txn.tid || 'N/A' }}</td>
                  <td class="px-6 py-4 text-sm text-gray-900">{{ txn.mid || 'N/A' }}</td>
                  <td class="px-6 py-4 text-sm font-semibold text-gray-900">{{ formatCurrency(txn.amount || 0) }}</td>
                  <td class="px-6 py-4 text-sm text-green-600 font-medium">{{ formatCurrency(txn.creditAmount || 0) }}</td>
                  <td class="px-6 py-4 text-sm text-red-600 font-medium">{{ formatCurrency(txn.debitAmount || 0) }}</td>
                  <td class="px-6 py-4 text-sm">
                    <span [ngClass]="txn.mode === 2 ? 'bg-blue-600 text-white' : txn.mode === 3 ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-800'" 
                          class="inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold">
                      {{ txn.mode === 2 ? 'Offline' : txn.mode === 3 ? 'Batch' : 'Online' }}
                    </span>
                  </td>
                  <td class="px-6 py-4 text-sm text-gray-600">{{ formatDate(txn.reconciliationDate || '') }}</td>
                  <td class="px-6 py-4 text-sm text-gray-600">{{ formatDate(txn.settlementDate || '') }}</td>
                  <td class="px-6 py-4 text-sm">
                    <span [ngClass]="txn.isSettled ? 'bg-blue-600 text-white' : 'border border-gray-300 text-gray-700'" 
                          class="inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold">
                      {{ txn.isSettled ? ('status.settled' | translate) : ('status.pending' | translate) }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Empty State -->
          <div *ngIf="getFilteredTransactions().length === 0" class="text-center py-12">
            <p class="text-gray-600">{{ 'transactions.noTransactions' | translate }}</p>
          </div>

          <!-- Pagination -->
          <div *ngIf="paginatedTransactions.totalPages > 1 && getFilteredTransactions().length > 0" class="mt-6 flex items-center justify-center gap-2">
            <button (click)="previousPage()" 
                    [disabled]="currentPage === 1" 
                    [ngClass]="{'opacity-50 cursor-not-allowed': currentPage === 1, 'hover:bg-gray-100': currentPage > 1}"
                    class="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white transition-colors">
              <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
              </svg>
              {{ 'common.previous' | translate }}
            </button>

            <ng-container *ngFor="let page of getPageNumbers()">
              <button *ngIf="page !== '...'" 
                      (click)="goToPage(page)" 
                      [ngClass]="currentPage === page ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'"
                      class="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium transition-colors">
                {{ page }}
              </button>
              <span *ngIf="page === '...'" class="px-2 text-gray-500">...</span>
            </ng-container>

            <button (click)="nextPage()" 
                    [disabled]="currentPage >= paginatedTransactions.totalPages" 
                    [ngClass]="{'opacity-50 cursor-not-allowed': currentPage >= paginatedTransactions.totalPages, 'hover:bg-gray-100': currentPage < paginatedTransactions.totalPages}"
                    class="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white transition-colors">
              {{ 'common.next' | translate }}
              <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class BatchTransactionsComponent implements OnInit {
  batch: Batch | null = null;
  paginatedTransactions: PaginatedReconciliationSettlements | null = null;
  loading = false;
  error = '';
  batchId = 0;
  currentPage = 1;
  pageSize = 10;
  modeFilter: number | undefined = undefined; // 2 = Offline, 3 = Batch
  searchRRN = '';
  searchSTAN = '';

  constructor(private route: ActivatedRoute, private router: Router, private apiService: ApiService) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.batchId = +params['batchId'];
      if (this.batchId) {
        this.loadBatchDetails();
        this.loadTransactions();
      }
    });
  }

  loadBatchDetails(): void {
    this.apiService.getBatchById(this.batchId).subscribe({
      next: (r) => { this.batch = r.data; },
      error: (e) => { this.error = e.message; }
    });
  }

  loadTransactions(): void {
    this.loading = true;
    this.apiService.getReconciliationSettlements({ 
      batchId: this.batchId,
      pageNumber: this.currentPage, 
      pageSize: this.pageSize,
      mode: this.modeFilter
    }).subscribe({
      next: (r) => { this.paginatedTransactions = r.data; this.loading = false; },
      error: (e) => { this.error = e.message; this.loading = false; }
    });
  }

  getFilteredTransactions(): ReconciliationSettlement[] {
    if (!this.paginatedTransactions) return [];
    
    return this.paginatedTransactions.items.filter(txn => {
      if (this.searchRRN && txn.rrn && !txn.rrn.toLowerCase().includes(this.searchRRN.toLowerCase())) {
        return false;
      }
      if (this.searchSTAN && txn.stan && !txn.stan.toLowerCase().includes(this.searchSTAN.toLowerCase())) {
        return false;
      }
      return true;
    });
  }

  onFilterChange(): void {
    this.currentPage = 1;
    this.loadTransactions();
  }

  onPageSizeChange(): void {
    this.currentPage = 1;
    this.loadTransactions();
  }

  handleSearch(): void {
    // Local filtering is already applied via getFilteredTransactions()
    // Could also reload from server if needed
  }

  previousPage(): void { 
    if (this.currentPage > 1) { 
      this.currentPage--; 
      this.loadTransactions(); 
    }
  }

  nextPage(): void { 
    if (this.paginatedTransactions && this.currentPage < this.paginatedTransactions.totalPages) { 
      this.currentPage++; 
      this.loadTransactions(); 
    }
  }

  goToPage(page: number | string): void {
    if (typeof page === 'number' && page !== this.currentPage) {
      this.currentPage = page;
      this.loadTransactions();
    }
  }

  getPageNumbers(): (number | string)[] {
    if (!this.paginatedTransactions) return [];
    
    const totalPages = this.paginatedTransactions.totalPages;
    const current = this.currentPage;
    const pages: (number | string)[] = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);
      
      if (current > 3) {
        pages.push('...');
      }
      
      for (let i = Math.max(2, current - 1); i <= Math.min(totalPages - 1, current + 1); i++) {
        pages.push(i);
      }
      
      if (current < totalPages - 2) {
        pages.push('...');
      }
      
      pages.push(totalPages);
    }
    
    return pages;
  }

  getTotalTransactions(): number {
    return this.batch ? (this.batch.creditCount || 0) + (this.batch.debitCount || 0) : 0;
  }

  goBack(): void { this.router.navigate(['/eod/batch-tracking']); }
  
  formatDate(d: string): string { 
    if (!d) return '-';
    return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); 
  }
  
  formatCurrency(amount: number): string { 
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount || 0); 
  }
  
  exportToCsv(): void {
    if (!this.paginatedTransactions) return;
    
    const headers = ['ID', 'Transaction ID', 'TID', 'MID', 'RRN', 'STAN', 'Amount', 'Credit', 'Debit', 'Mode', 'Reconciliation Date', 'Settlement Date', 'Status'];
    let csv = headers.join(',') + '\n';
    
    this.getFilteredTransactions().forEach(t => {
      const modeText = t.mode === 2 ? 'Offline' : t.mode === 3 ? 'Batch' : 'Online';
      csv += [
        t.id,
        t.transactionId || '',
        t.tid || '',
        t.mid || '',
        t.rrn || '',
        t.stan || '',
        (t.amount || 0).toFixed(2),
        (t.creditAmount || 0).toFixed(2),
        (t.debitAmount || 0).toFixed(2),
        modeText,
        this.formatDate(t.reconciliationDate || ''),
        this.formatDate(t.settlementDate || ''),
        t.isSettled ? 'Settled' : 'Pending'
      ].join(',') + '\n';
    });
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `batch-${this.batchId}-transactions-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    window.URL.revokeObjectURL(url);
  }
}
