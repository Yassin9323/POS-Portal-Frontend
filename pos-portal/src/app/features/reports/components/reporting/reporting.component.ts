import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { ApiService } from '../../../../core/services/api.service';
import { ReportsSummary, PaginatedTechnicalErrors, PaginatedNonReconciled } from '../../../../models/report.model';

@Component({
  selector: 'app-reporting',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  template: `
    <div class="h-full bg-gray-50 overflow-auto">
      <!-- Header Section -->
      <div class="bg-white shadow-sm border-b px-6 py-4 sticky top-0 z-10">
        <div class="flex items-center gap-4">
          <button (click)="goBack()" 
                  class="text-gray-600 hover:text-gray-900 transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
            </svg>
          </button>
          <div class="flex-1">
            <h1 class="text-2xl font-bold text-gray-900">{{ 'sidebar.reports' | translate }}</h1>
            <p class="text-sm text-gray-600 mt-1">{{ 'reports.viewBatchReports' | translate }}</p>
          </div>
        </div>
      </div>

      <!-- Search Section -->
      <div class="bg-white border-b px-6 py-6">
        <h2 class="text-lg font-semibold text-gray-900 mb-4">{{ 'reports.searchBatch' | translate }}</h2>
        <p class="text-sm text-gray-600 mb-4">{{ 'reports.enterBatchIdentifiers' | translate }}</p>
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">{{ 'batchTracking.mid' | translate }}</label>
            <input [(ngModel)]="searchMid" 
                   type="number" 
                   [placeholder]="'batchTracking.enterMid' | translate"
                   class="w-full border border-gray-300 rounded-lg px-4 py-2.5 bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all">
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">{{ 'batchTracking.tid' | translate }}</label>
            <input [(ngModel)]="searchTid" 
                   type="number" 
                   [placeholder]="'batchTracking.enterTid' | translate"
                   class="w-full border border-gray-300 rounded-lg px-4 py-2.5 bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all">
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">{{ 'batchTracking.batchId' | translate }}</label>
            <input [(ngModel)]="searchBatchId" 
                   type="number" 
                   [placeholder]="'batchTracking.enterBid' | translate"
                   class="w-full border border-gray-300 rounded-lg px-4 py-2.5 bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all">
          </div>
          <div class="flex items-end">
            <button (click)="handleSearch()" 
                    class="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-2.5 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all shadow-sm text-sm font-medium">
              <span class="flex items-center justify-center gap-2">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
                {{ 'common.search' | translate }}
              </span>
            </button>
          </div>
        </div>
      </div>

      <!-- Loading State -->
      <div *ngIf="loading" class="flex items-center justify-center py-12">
        <div class="text-center">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p class="mt-4 text-gray-600">{{ 'common.loading' | translate }}...</p>
        </div>
      </div>

      <!-- Error State -->
      <div *ngIf="error && !loading" class="flex items-center justify-center px-6 py-12">
        <div class="bg-red-50 border border-red-200 text-red-800 px-6 py-4 rounded-lg max-w-md">
          <p class="font-medium">{{ 'reports.errorLoadingReports' | translate }}</p>
          <p class="text-sm mt-1">{{ error }}</p>
        </div>
      </div>

      <!-- Empty State (before search) -->
      <div *ngIf="!loading && !error && !searchPerformed" class="flex items-center justify-center px-6 py-12">
        <div class="text-center max-w-md">
          <svg class="mx-auto h-16 w-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
          <h3 class="text-lg font-medium text-gray-900 mb-2">{{ 'reports.searchForReports' | translate }}</h3>
          <p class="text-sm text-gray-500">{{ 'reports.enterBatchIdentifiers' | translate }}</p>
        </div>
      </div>

      <!-- Reports Section -->
      <div *ngIf="searchPerformed && !loading" class="px-6 py-6">
        <div class="space-y-6">
          <!-- Technical Errors Report (J2) -->
          <div *ngIf="technicalErrors && technicalErrors.items.length > 0" 
               class="bg-white rounded-lg shadow-md overflow-hidden border-2 border-orange-200">
            <div class="bg-orange-50 px-6 py-4 border-b border-orange-200">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <div class="bg-orange-100 p-2 rounded-lg">
                    <svg class="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-xl font-bold text-orange-900">{{ 'pages.technicalErrors' | translate }}</h3>
                    <p class="text-sm text-orange-700">
                      <span class="bg-orange-200 text-orange-900 px-2 py-1 rounded-full text-xs font-semibold mr-2">
                        {{ technicalErrors.totalCount }} {{ 'reports.total' | translate }}
                      </span>
                      {{ 'reports.technicalErrorsDescription' | translate }}
                    </p>
                  </div>
                </div>
                <button (click)="exportTechnicalErrorsToCSV()" 
                        class="bg-white text-orange-700 border border-orange-300 px-4 py-2 rounded-lg hover:bg-orange-50 transition-colors text-sm font-medium">
                  <span class="flex items-center gap-2">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                    </svg>
                    {{ 'common.exportCSV' | translate }}
                  </span>
                </button>
              </div>
            </div>
            <div class="overflow-x-auto">
              <table class="min-w-full divide-y divide-gray-200">
                <thead class="bg-gray-700">
                  <tr>
                    <th class="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">{{ 'table.id' | translate }}</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">{{ 'table.transactionId' | translate }}</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">{{ 'table.terminalId' | translate }}</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">{{ 'table.merchantId' | translate }}</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">{{ 'table.reconciliationDate' | translate }}</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">{{ 'table.settlementDate' | translate }}</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">{{ 'table.amount' | translate }}</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">{{ 'table.batchId' | translate }}</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">{{ 'table.isSettled' | translate }}</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">{{ 'batchTracking.creditAmount' | translate }}</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">{{ 'batchTracking.debitAmount' | translate }}</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">{{ 'table.rrn' | translate }}</th>
                  </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-200">
                  <tr *ngFor="let error of technicalErrors.items" class="hover:bg-gray-50">
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ error.id }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ error.transactionId }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{ error.tid }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{ error.mid }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{ formatDate(error.reconciliationDate) }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{ formatDate(error.settlementDate) }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{{ formatCurrency(error.amount) }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{ error.batchId }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{ error.isSettled ? ('common.yes' | translate) : ('common.no' | translate) }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{ formatCurrency(error.creditAmount) }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{ formatCurrency(error.debitAmount) }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-600">{{ error.rrn }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <!-- Pagination -->
            <div *ngIf="technicalErrors.totalPages > 1" class="bg-white px-6 py-4 border-t-2 border-orange-400 shadow-sm">
              <div class="flex items-center justify-between">
                <p class="text-sm font-medium text-gray-700">
                  {{ 'common.showing' | translate }} <span class="text-blue-600 font-semibold">{{ getTechErrorsStartIndex() }}</span> {{ 'common.to' | translate }} 
                  <span class="text-blue-600 font-semibold">{{ getTechErrorsEndIndex() }}</span> {{ 'common.of' | translate }} 
                  <span class="text-orange-600 font-semibold">{{ technicalErrors.totalCount }}</span> {{ 'common.results' | translate }}
                </p>
                <div class="flex items-center gap-2">
                  <button (click)="prevTechErrorsPage()" 
                          [disabled]="!technicalErrors.hasPreviousPage"
                          [ngClass]="{'opacity-40 cursor-not-allowed bg-gray-100': !technicalErrors.hasPreviousPage, 'bg-blue-600 text-white hover:bg-blue-700': technicalErrors.hasPreviousPage}"
                          class="px-4 py-2 rounded-md text-sm font-medium shadow-sm transition-all">
                    {{ 'common.previous' | translate }}
                  </button>
                  <div class="px-4 py-2 text-sm font-semibold bg-blue-600 text-white rounded-md shadow-sm">
                    {{ 'common.page' | translate }} {{ technicalErrors.pageNumber }} / {{ technicalErrors.totalPages }}
                  </div>
                  <button (click)="nextTechErrorsPage()" 
                          [disabled]="!technicalErrors.hasNextPage"
                          [ngClass]="{'opacity-40 cursor-not-allowed bg-gray-100': !technicalErrors.hasNextPage, 'bg-blue-600 text-white hover:bg-blue-700': technicalErrors.hasNextPage}"
                          class="px-4 py-2 rounded-md text-sm font-medium shadow-sm transition-all">
                    {{ 'common.next' | translate }}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Non-Reconciled Report (J3) -->
          <div *ngIf="nonReconciledReports && nonReconciledReports.items.length > 0" 
               class="bg-white rounded-lg shadow-md overflow-hidden border-2 border-yellow-200">
            <div class="bg-yellow-50 px-6 py-4 border-b border-yellow-200">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <div class="bg-yellow-100 p-2 rounded-lg">
                    <svg class="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-xl font-bold text-yellow-900">{{ 'pages.nonReconciled' | translate }}</h3>
                    <p class="text-sm text-yellow-700">
                      <span class="bg-yellow-200 text-yellow-900 px-2 py-1 rounded-full text-xs font-semibold mr-2">
                        {{ nonReconciledReports.totalCount }} {{ 'reports.total' | translate }}
                      </span>
                      {{ 'reports.nonReconciledDescription' | translate }}
                    </p>
                  </div>
                </div>
                <button (click)="exportNonReconciledToCSV()" 
                        class="bg-white text-yellow-700 border border-yellow-300 px-4 py-2 rounded-lg hover:bg-yellow-50 transition-colors text-sm font-medium">
                  <span class="flex items-center gap-2">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                    </svg>
                    {{ 'common.exportCSV' | translate }}
                  </span>
                </button>
              </div>
            </div>
            <div class="overflow-x-auto">
              <table class="min-w-full divide-y divide-gray-200">
                <thead class="bg-gray-700">
                  <tr>
                    <th class="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">{{ 'table.id' | translate }}</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">{{ 'table.transactionId' | translate }}</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">{{ 'table.terminalId' | translate }}</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">{{ 'table.merchantId' | translate }}</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">{{ 'table.reconciliationDate' | translate }}</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">{{ 'table.settlementDate' | translate }}</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">{{ 'table.amount' | translate }}</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">{{ 'table.batchId' | translate }}</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">{{ 'table.isSettled' | translate }}</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">{{ 'batchTracking.creditAmount' | translate }}</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">{{ 'batchTracking.debitAmount' | translate }}</th>
                    <th class="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">{{ 'table.rrn' | translate }}</th>
                  </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-200">
                  <tr *ngFor="let report of nonReconciledReports.items" class="hover:bg-gray-50">
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ report.id }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ report.transactionId }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{ report.tid }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{ report.mid }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{ formatDate(report.reconciliationDate) }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{ formatDate(report.settlementDate) }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{{ formatCurrency(report.amount) }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{ report.batchId }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{ report.isSettled ? ('common.yes' | translate) : ('common.no' | translate) }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{ formatCurrency(report.creditAmount) }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{ formatCurrency(report.debitAmount) }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-600">{{ report.rrn }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <!-- Pagination -->
            <div *ngIf="nonReconciledReports.totalPages > 1" class="bg-white px-6 py-4 border-t-2 border-yellow-400 shadow-sm">
              <div class="flex items-center justify-between">
                <p class="text-sm font-medium text-gray-700">
                  {{ 'common.showing' | translate }} <span class="text-blue-600 font-semibold">{{ getNonReconciledStartIndex() }}</span> {{ 'common.to' | translate }} 
                  <span class="text-blue-600 font-semibold">{{ getNonReconciledEndIndex() }}</span> {{ 'common.of' | translate }} 
                  <span class="text-yellow-700 font-semibold">{{ nonReconciledReports.totalCount }}</span> {{ 'common.results' | translate }}
                </p>
                <div class="flex items-center gap-2">
                  <button (click)="prevNonReconciledPage()" 
                          [disabled]="!nonReconciledReports.hasPreviousPage"
                          [ngClass]="{'opacity-40 cursor-not-allowed bg-gray-100': !nonReconciledReports.hasPreviousPage, 'bg-blue-600 text-white hover:bg-blue-700': nonReconciledReports.hasPreviousPage}"
                          class="px-4 py-2 rounded-md text-sm font-medium shadow-sm transition-all">
                    {{ 'common.previous' | translate }}
                  </button>
                  <div class="px-4 py-2 text-sm font-semibold bg-blue-600 text-white rounded-md shadow-sm">
                    {{ 'common.page' | translate }} {{ nonReconciledReports.pageNumber }} / {{ nonReconciledReports.totalPages }}
                  </div>
                  <button (click)="nextNonReconciledPage()" 
                          [disabled]="!nonReconciledReports.hasNextPage"
                          [ngClass]="{'opacity-40 cursor-not-allowed bg-gray-100': !nonReconciledReports.hasNextPage, 'bg-blue-600 text-white hover:bg-blue-700': nonReconciledReports.hasNextPage}"
                          class="px-4 py-2 rounded-md text-sm font-medium shadow-sm transition-all">
                    {{ 'common.next' | translate }}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- No Reports Found -->
          <div *ngIf="searchPerformed && (!technicalErrors || technicalErrors.items.length === 0) && (!nonReconciledReports || nonReconciledReports.items.length === 0)" 
               class="bg-white rounded-lg shadow-md p-12 text-center">
            <svg class="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
            </svg>
            <h3 class="text-lg font-medium text-gray-900 mb-2">No reports found</h3>
            <p class="text-sm text-gray-500">This batch has no technical errors or non-reconciled transactions</p>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ReportingComponent implements OnInit {
  summary: ReportsSummary | null = null;
  technicalErrors: PaginatedTechnicalErrors | null = null;
  nonReconciledReports: PaginatedNonReconciled | null = null;
  loading = false;
  error: string | null = null;
  searchPerformed = false;
  searchMid: number | null = null;
  searchTid: number | null = null;
  searchBatchId: number | null = null;
  techErrorsPage = 1;
  nonReconciledPage = 1;
  pageSize = 10;

  constructor(
    private apiService: ApiService, 
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void { 
    // Check if we have query params (coming from technical errors page)
    this.route.queryParams.subscribe(params => {
      if (params['batchId'] || params['mid'] || params['tid']) {
        this.searchBatchId = params['batchId'] ? +params['batchId'] : null;
        this.searchMid = params['mid'] ? +params['mid'] : null;
        this.searchTid = params['tid'] ? +params['tid'] : null;
        this.handleSearch();
      }
    });
  }

  handleSearch(): void {
    this.searchPerformed = true;
    this.techErrorsPage = 1;
    this.nonReconciledPage = 1;
    this.loadReports();
  }

  loadReports(): void {
    this.loading = true;
    this.error = null;
    
    const params: any = { 
      pageNumber: this.techErrorsPage, 
      pageSize: this.pageSize 
    };
    if (this.searchTid) params.tid = this.searchTid;
    if (this.searchMid) params.mid = this.searchMid;
    if (this.searchBatchId) params.batchId = this.searchBatchId;

    // Fetch Technical Errors
    this.apiService.getTechnicalErrorsReport(params).subscribe({
      next: (response) => {
        this.technicalErrors = response.data;
      },
      error: (err) => {
        this.error = 'Failed to load technical errors';
      }
    });

    // Fetch Non-Reconciled Reports
    const params2 = { ...params, pageNumber: this.nonReconciledPage };
    this.apiService.getNonReconciledReport(params2).subscribe({
      next: (response) => {
        this.nonReconciledReports = response.data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load non-reconciled reports';
        this.loading = false;
      }
    });
  }

  prevTechErrorsPage(): void {
    if (this.technicalErrors?.hasPreviousPage) {
      this.techErrorsPage--;
      this.loadReports();
    }
  }

  nextTechErrorsPage(): void {
    if (this.technicalErrors?.hasNextPage) {
      this.techErrorsPage++;
      this.loadReports();
    }
  }

  prevNonReconciledPage(): void {
    if (this.nonReconciledReports?.hasPreviousPage) {
      this.nonReconciledPage--;
      this.loadReports();
    }
  }

  nextNonReconciledPage(): void {
    if (this.nonReconciledReports?.hasNextPage) {
      this.nonReconciledPage++;
      this.loadReports();
    }
  }

  getTechErrorsStartIndex(): number {
    return this.technicalErrors ? (this.technicalErrors.pageNumber - 1) * this.technicalErrors.pageSize + 1 : 0;
  }

  getTechErrorsEndIndex(): number {
    return this.technicalErrors ? Math.min(this.technicalErrors.pageNumber * this.technicalErrors.pageSize, this.technicalErrors.totalCount) : 0;
  }

  getNonReconciledStartIndex(): number {
    return this.nonReconciledReports ? (this.nonReconciledReports.pageNumber - 1) * this.nonReconciledReports.pageSize + 1 : 0;
  }

  getNonReconciledEndIndex(): number {
    return this.nonReconciledReports ? Math.min(this.nonReconciledReports.pageNumber * this.nonReconciledReports.pageSize, this.nonReconciledReports.totalCount) : 0;
  }

  exportTechnicalErrorsToCSV(): void {
    if (!this.technicalErrors) return;
    const headers = ['ID', 'Transaction ID', 'TID', 'MID', 'Reconciliation Date', 'Settlement Date', 'Amount', 'Batch ID', 'Is Settled', 'Credit Amount', 'Debit Amount', 'RRN'];
    const rows = this.technicalErrors.items.map(e => [
      e.id,
      e.transactionId,
      e.tid,
      e.mid,
      this.formatDate(e.reconciliationDate),
      this.formatDate(e.settlementDate),
      e.amount.toFixed(2),
      e.batchId,
      e.isSettled ? 'Yes' : 'No',
      e.creditAmount.toFixed(2),
      e.debitAmount.toFixed(2),
      e.rrn
    ]);
    let csv = headers.join(',') + '\n';
    rows.forEach(row => { csv += row.join(',') + '\n'; });
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `technical-errors-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  }

  exportNonReconciledToCSV(): void {
    if (!this.nonReconciledReports) return;
    const headers = ['ID', 'Transaction ID', 'TID', 'MID', 'Reconciliation Date', 'Settlement Date', 'Amount', 'Batch ID', 'Is Settled', 'Credit Amount', 'Debit Amount', 'RRN'];
    const rows = this.nonReconciledReports.items.map(e => [
      e.id,
      e.transactionId,
      e.tid,
      e.mid,
      this.formatDate(e.reconciliationDate),
      this.formatDate(e.settlementDate),
      e.amount.toFixed(2),
      e.batchId,
      e.isSettled ? 'Yes' : 'No',
      e.creditAmount.toFixed(2),
      e.debitAmount.toFixed(2),
      e.rrn
    ]);
    let csv = headers.join(',') + '\n';
    rows.forEach(row => { csv += row.join(',') + '\n'; });
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `non-reconciled-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  }
  
  goBack(): void { 
    this.router.navigate(['/eod/dashboard']); 
  }
  
  formatCurrency(amount: number): string { 
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount); 
  }
  
  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  }
}

