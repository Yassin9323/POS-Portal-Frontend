import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { ApiService } from '../../../../core/services/api.service';
import { Merchant, PaginatedMerchants } from '../../../../models/merchant.model';

@Component({
  selector: 'app-total-merchants',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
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
            <h1 class="text-2xl font-bold text-gray-900">{{ 'pages.totalMerchants' | translate }}</h1>
            <p class="text-gray-600 text-sm">{{ 'pages.allMerchants' | translate }}</p>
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
        <div class="max-w-full flex gap-4">
          <div class="flex-1">
            <input [(ngModel)]="searchTerm" (ngModelChange)="onSearch()" [placeholder]="'merchants.searchPlaceholder' | translate" class="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-paysky-primary focus:border-transparent outline-none transition-all">
          </div>
          <select [(ngModel)]="filterDeleted" (ngModelChange)="onSearch()" class="border border-gray-300 rounded-lg px-4 py-2.5 bg-white focus:ring-2 focus:ring-paysky-primary focus:border-transparent outline-none transition-all min-w-[150px]">
            <option value="">{{ 'merchants.filterAll' | translate }}</option>
            <option value="false">{{ 'status.active' | translate }}</option>
            <option value="true">{{ 'merchants.deleted' | translate }}</option>
          </select>
        </div>
      </div>

      <!-- Loading State -->
      <div *ngIf="loading" class="flex-1 flex items-center justify-center">
        <div class="text-center">
          <div class="animate-spin rounded-full h-16 w-16 border-b-4 border-paysky-primary mx-auto"></div>
          <p class="mt-4 text-gray-600">{{ 'merchants.loading' | translate }}</p>
        </div>
      </div>

      <!-- Table Section with Scrollbar -->
      <div *ngIf="paginatedData && !loading" class="flex-1 overflow-auto px-6 py-4 min-h-0">
        <div class="bg-white rounded-lg shadow-sm border">
          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200">
              <thead class="bg-gradient-to-r from-gray-50 to-gray-100 sticky top-0">
                <tr>
                  <th class="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">{{ 'table.merchantId' | translate }}</th>
                  <th class="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">{{ 'table.merchantRefId' | translate }}</th>
                  <th class="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">{{ 'table.merchantName' | translate }}</th>
                  <th class="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">{{ 'merchants.address' | translate }}</th>
                  <th class="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">{{ 'merchants.terminals' | translate }}</th>
                  <th class="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">{{ 'batchTracking.status' | translate }}</th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr *ngFor="let m of paginatedData.items" class="hover:bg-blue-50 transition-colors">
                  <td class="px-6 py-4 text-sm text-gray-900 font-mono">{{ m.merchantId }}</td>
                  <td class="px-6 py-4 text-sm text-gray-600 font-mono">{{ m.merchantRefId }}</td>
                  <td class="px-6 py-4 text-sm font-semibold text-gray-900">{{ m.merchantName }}</td>
                  <td class="px-6 py-4 text-sm text-gray-600">{{ m.address1 }}</td>
                  <td class="px-6 py-4 text-sm">
                    <span class="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 rounded-full font-medium">
                      {{ m.terminalsCount }}
                    </span>
                  </td>
                  <td class="px-6 py-4 text-sm">
                    <span [ngClass]="m.isDeleted ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'" class="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold">
                      {{ m.isDeleted ? ('merchants.deleted' | translate) : ('status.active' | translate) }}
                    </span>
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
            <button (click)="previousPage()" [disabled]="currentPage === 1" [ngClass]="currentPage === 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'" class="flex items-center gap-2 bg-white border border-gray-300 px-4 py-2 rounded-lg transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
              </svg>
              <span class="font-medium">{{ 'common.previous' | translate }}</span>
            </button>
            <span class="text-sm font-medium text-gray-700 px-4">{{ 'common.page' | translate }} {{ currentPage }} {{ 'common.of' | translate }} {{ paginatedData.totalPages }}</span>
            <button (click)="nextPage()" [disabled]="currentPage >= paginatedData.totalPages" [ngClass]="currentPage >= paginatedData.totalPages ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'" class="flex items-center gap-2 bg-white border border-gray-300 px-4 py-2 rounded-lg transition-all">
              <span class="font-medium">{{ 'common.next' | translate }}</span>
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class TotalMerchantsComponent implements OnInit {
  paginatedData: PaginatedMerchants | null = null;
  loading = false;
  error = '';
  currentPage = 1;
  pageSize = 10;
  searchTerm = '';
  filterDeleted = '';

  constructor(private apiService: ApiService, private router: Router) {}
  ngOnInit(): void { this.loadMerchants(); }
  loadMerchants(): void {
    this.loading = true;
    const params: any = { pageNumber: this.currentPage, pageSize: this.pageSize };
    if (this.searchTerm) params.searchTerm = this.searchTerm;
    if (this.filterDeleted) params.isDeleted = this.filterDeleted === 'true';
    this.apiService.getMerchants(params).subscribe({
      next: (r) => { this.paginatedData = r.data; this.loading = false; },
      error: (e) => { this.error = e.message; this.loading = false; }
    });
  }
  onSearch(): void { this.currentPage = 1; this.loadMerchants(); }
  previousPage(): void { if (this.currentPage > 1) { this.currentPage--; this.loadMerchants(); }}
  nextPage(): void { if (this.paginatedData && this.currentPage < this.paginatedData.totalPages) { this.currentPage++; this.loadMerchants(); }}
  goBack(): void { this.router.navigate(['/eod/dashboard']); }
  getStartIndex(): number { return this.paginatedData ? (this.currentPage - 1) * this.pageSize + 1 : 0; }
  getEndIndex(): number { return this.paginatedData ? Math.min(this.currentPage * this.pageSize, this.paginatedData.totalCount) : 0; }
  exportToCsv(): void {
    if (!this.paginatedData) return;
    let csv = 'Merchant ID,Merchant Ref ID,Merchant Name,Address,Terminals,Status\n';
    this.paginatedData.items.forEach(m => { csv += `${m.merchantId},${m.merchantRefId},${m.merchantName},${m.address1},${m.terminalsCount},${m.isDeleted ? 'Deleted' : 'Active'}\n`; });
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `merchants-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  }
}

