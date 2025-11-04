import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { ApiService } from '../../../../core/services/api.service';
import { Batch, PaginatedBatches } from '../../../../models/batch.model';
import { EditBatchFlagsDialogComponent } from '../../../../shared/components/edit-batch-flags-dialog/edit-batch-flags-dialog.component';

@Component({
  selector: 'app-total-batches',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule, EditBatchFlagsDialogComponent],
  template: `
    <div class="h-full bg-gray-50 flex flex-col">
      <!-- Header Section -->
      <div class="bg-white shadow-sm border-b px-6 py-4 flex-shrink-0">
        <div class="max-w-full flex items-center gap-4">
          <button (click)="goBack()" class="text-gray-600 hover:text-gray-900 transition-colors p-2 hover:bg-gray-100 rounded-full" [title]="'common.back' | translate">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div class="flex-1">
            <h1 class="text-2xl font-bold text-gray-900">{{ 'pages.totalBatches' | translate }}</h1>
            <p class="text-gray-600 text-sm">{{ 'pages.allBatches' | translate }}</p>
          </div>
          <button (click)="exportToCsv()" class="flex items-center gap-2 bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-2.5 rounded-lg hover:from-green-700 hover:to-green-800 transition-all shadow-sm hover:shadow-md">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span class="font-medium">{{ 'common.export' | translate }}</span>
          </button>
        </div>
      </div>

      <!-- Search and Filter Section -->
      <div class="bg-white border-b px-6 py-4 flex-shrink-0">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input [(ngModel)]="searchTid" (ngModelChange)="onSearch()" type="number" [placeholder]="'batches.searchByTid' | translate" class="border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-paysky-primary focus:border-transparent outline-none transition-all">
          <input [(ngModel)]="searchMid" (ngModelChange)="onSearch()" type="number" [placeholder]="'batches.searchByMid' | translate" class="border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-paysky-primary focus:border-transparent outline-none transition-all">
          <input [(ngModel)]="searchBatchNumber" (ngModelChange)="onSearch()" type="text" [placeholder]="'batches.searchByBatchId' | translate" class="border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-paysky-primary focus:border-transparent outline-none transition-all">
          <select [(ngModel)]="filterStatus" (ngModelChange)="onSearch()" class="border border-gray-300 rounded-lg px-4 py-2.5 bg-white focus:ring-2 focus:ring-paysky-primary focus:border-transparent outline-none transition-all">
            <option value="">{{ 'batches.allStatuses' | translate }}</option>
            <option value="true">{{ 'status.settled' | translate }}</option>
            <option value="false">{{ 'status.active' | translate }}</option>
          </select>
        </div>
      </div>

      <!-- Loading State -->
      <div *ngIf="loading" class="flex-1 flex items-center justify-center">
        <div class="text-center">
          <div class="animate-spin rounded-full h-16 w-16 border-b-4 border-paysky-primary mx-auto"></div>
          <p class="mt-4 text-gray-600">{{ 'batches.loading' | translate }}</p>
        </div>
      </div>

      <!-- Error State -->
      <div *ngIf="error && !loading" class="mx-6 mt-4 bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg flex-shrink-0">
        <p class="font-medium">Error loading batches</p>
        <p class="text-sm">{{ error }}</p>
      </div>

      <!-- Table Section with Scrollbar -->
      <div *ngIf="paginatedData && !loading" class="flex-1 overflow-auto px-6 py-4 min-h-0">
        <div class="bg-white rounded-lg shadow-sm border">
          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{{ 'batchTracking.batchId' | translate }}</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{{ 'batchTracking.tid' | translate }}</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{{ 'batchTracking.mid' | translate }}</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{{ 'batches.creationDate' | translate }}</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{{ 'batches.settlementDate' | translate }}</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{{ 'batches.netAmount' | translate }}</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{{ 'batches.transactions' | translate }}</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{{ 'batchTracking.status' | translate }}</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{{ 'table.actions' | translate }}</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr *ngFor="let batch of paginatedData.items" class="hover:bg-gray-50 transition-colors">
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {{ batch.id }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  {{ batch.tid }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  {{ batch.mid }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  {{ formatDate(batch.creationDate) }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  {{ batch.settlementDate ? formatDate(batch.settlementDate) : 'N/A' }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                  {{ formatCurrency(batch.amount) }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  {{ batch.creditCount + batch.debitCount }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span [ngClass]="getStatusClass(batch)" 
                        class="inline-flex items-center px-3 py-1 text-xs leading-5 font-semibold rounded-full">
                    {{ getStatusText(batch) }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm">
                  <div class="flex flex-col gap-2 w-full">
                      <button (click)="viewDetails(batch)" 
                              class="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition-colors duration-150 text-xs min-h-[36px]">
                        <svg class="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        {{ 'batches.viewDetails' | translate }}
                      </button>
                      <button (click)="editBatchFlags(batch)" 
                              class="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-md transition-colors duration-150 text-xs min-h-[36px]">
                        <svg class="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        {{ 'batchTracking.editBatchFlags' | translate }}
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Pagination Footer -->
      <div *ngIf="paginatedData && !loading" class="bg-white border-t px-6 py-4 flex-shrink-0">
        <div class="flex items-center justify-between">
          <div class="text-sm text-gray-600">
            {{ 'common.showing' | translate }} <span class="font-semibold text-gray-900">{{ getStartIndex() }}</span> {{ 'common.to' | translate }} <span class="font-semibold text-gray-900">{{ getEndIndex() }}</span> {{ 'common.of' | translate }} <span class="font-semibold text-gray-900">{{ paginatedData.totalCount }}</span> {{ 'common.results' | translate }}
          </div>
          <div class="flex items-center gap-3">
            <button (click)="previousPage()" [disabled]="!paginatedData.hasPreviousPage" [ngClass]="!paginatedData.hasPreviousPage ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'" class="flex items-center gap-2 bg-white border border-gray-300 px-4 py-2 rounded-lg transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
              </svg>
              <span class="font-medium">{{ 'common.previous' | translate }}</span>
            </button>
            <span class="text-sm font-medium text-gray-700 px-4">{{ 'common.page' | translate }} {{ paginatedData.pageNumber }} {{ 'common.of' | translate }} {{ paginatedData.totalPages }}</span>
            <button (click)="nextPage()" [disabled]="!paginatedData.hasNextPage" [ngClass]="!paginatedData.hasNextPage ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'" class="flex items-center gap-2 bg-white border border-gray-300 px-4 py-2 rounded-lg transition-all">
              <span class="font-medium">{{ 'common.next' | translate }}</span>
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div *ngIf="paginatedData && paginatedData.items.length === 0 && !loading" class="flex-1 flex items-center justify-center px-6">
        <div class="bg-white rounded-lg shadow-sm border p-12 text-center max-w-md">
          <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
          </svg>
          <h3 class="mt-4 text-sm font-medium text-gray-900">{{ 'batches.noBatches' | translate }}</h3>
          <p class="mt-2 text-sm text-gray-500">{{ 'batches.tryAdjusting' | translate }}</p>
        </div>
      </div>

      <!-- Edit Batch Flags Dialog -->
      <app-edit-batch-flags-dialog 
        [batch]="selectedBatchForEdit"
        [isOpen]="isEditBatchFlagsOpen"
        (isOpenChange)="isEditBatchFlagsOpen = $event"
        (onUpdate)="handleBatchUpdate($event)">
      </app-edit-batch-flags-dialog>
    </div>
  `,
  styles: []
})
export class TotalBatchesComponent implements OnInit {
  paginatedData: PaginatedBatches | null = null;
  loading = false;
  error: string | null = null;
  
  currentPage = 1;
  pageSize = 10;
  searchTid: number | null = null;
  searchMid: number | null = null;
  searchBatchNumber = '';
  filterStatus = '';
  
  isEditBatchFlagsOpen = false;
  selectedBatchForEdit: Batch | null = null;

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadBatches();
  }

  loadBatches(): void {
    this.loading = true;
    this.error = null;

    const params: any = {
      pageNumber: this.currentPage,
      pageSize: this.pageSize,
      orderBy: 'id',
      orderDirection: 'desc'
    };

    if (this.searchTid) params.tid = this.searchTid;
    if (this.searchMid) params.mid = this.searchMid;
    if (this.searchBatchNumber) params.batchNumber = this.searchBatchNumber;
    if (this.filterStatus) params.isSettled = this.filterStatus === 'true';

    this.apiService.getBatches(params).subscribe({
      next: (response) => {
        this.paginatedData = response.data;
        // Sort batches by ID in descending order on the client side
        if (this.paginatedData && this.paginatedData.items) {
          this.paginatedData.items.sort((a, b) => b.id - a.id);
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = err.message || 'Failed to load batches';
        this.loading = false;
      }
    });
  }

  onSearch(): void {
    this.currentPage = 1;
    this.loadBatches();
  }

  previousPage(): void {
    if (this.paginatedData?.hasPreviousPage) {
      this.currentPage--;
      this.loadBatches();
    }
  }

  nextPage(): void {
    if (this.paginatedData?.hasNextPage) {
      this.currentPage++;
      this.loadBatches();
    }
  }

  goToPage(page: number): void {
    this.currentPage = page;
    this.loadBatches();
  }

  changePageSize(): void {
    this.currentPage = 1;
    this.loadBatches();
  }

  getPageNumbers(): number[] {
    if (!this.paginatedData) return [];
    
    const current = this.paginatedData.pageNumber;
    const total = this.paginatedData.totalPages;
    const pages: number[] = [];

    // Show current page and 2 pages on each side
    let start = Math.max(1, current - 2);
    let end = Math.min(total, current + 2);

    // Adjust if we're at the beginning or end
    if (current <= 3) {
      end = Math.min(total, 5);
    } else if (current >= total - 2) {
      start = Math.max(1, total - 4);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return pages;
  }

  viewDetails(batch: Batch): void {
    this.router.navigate(['/eod/batch-tracking'], { 
      queryParams: { 
        bid: batch.id,
        mid: batch.mid,
        tid: batch.tid
      } 
    });
  }

  editBatchFlags(batch: Batch): void {
    this.selectedBatchForEdit = batch;
    this.isEditBatchFlagsOpen = true;
  }

  handleBatchUpdate(updatedBatch: Batch): void {
    if (updatedBatch && this.paginatedData) {
      // Find and update the batch in the current list
      const index = this.paginatedData.items.findIndex(b => b.id === updatedBatch.id);
      if (index !== -1) {
        this.paginatedData.items[index] = { ...this.paginatedData.items[index], ...updatedBatch };
      }
    }
  }

  goBack(): void {
    this.router.navigate(['/eod/dashboard']);
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  }

  getStatusText(batch: Batch): string {
    if (batch.isSettled) return 'Settled';
    if (batch.techErrorsReport || batch.nonReconciledReport) return 'Failed';
    return 'Active';
  }

  getStatusClass(batch: Batch): string {
    if (batch.isSettled) return 'bg-green-100 text-green-800';
    if (batch.techErrorsReport || batch.nonReconciledReport) return 'bg-red-100 text-red-800';
    return 'bg-yellow-100 text-yellow-800';
  }

  getStartIndex(): number {
    if (!this.paginatedData) return 0;
    return (this.paginatedData.pageNumber - 1) * this.paginatedData.pageSize + 1;
  }

  getEndIndex(): number {
    if (!this.paginatedData) return 0;
    return Math.min(
      this.paginatedData.pageNumber * this.paginatedData.pageSize,
      this.paginatedData.totalCount
    );
  }

  exportToCsv(): void {
    if (!this.paginatedData) return;
    
    const headers = ['Batch ID', 'TID', 'MID', 'Creation Date', 'Settlement Date', 'Amount', 'Transactions', 'Status'];
    const rows = this.paginatedData.items.map(batch => [
      batch.batchNumber,
      batch.tid,
      batch.mid,
      this.formatDate(batch.creationDate),
      batch.settlementDate ? this.formatDate(batch.settlementDate) : 'Pending',
      batch.amount,
      batch.creditCount + batch.debitCount,
      this.getStatusText(batch)
    ]);

    let csvContent = headers.join(',') + '\n';
    rows.forEach(row => {
      csvContent += row.join(',') + '\n';
    });

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `total-batches-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    window.URL.revokeObjectURL(url);
  }
}

