import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import { DashboardStats } from '../../models/dashboard.model';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  template: `
    <div class="p-6 space-y-6 animate-fade-in overflow-hidden">
      <!-- Title -->
      <div class="mb-8">
        <h1 class="text-2xl font-bold text-black mb-2">
          {{ 'dashboard.title' | translate }}
        </h1>
        <p class="text-gray-600">{{ 'dashboard.subtitle' | translate }}</p>
      </div>

      <!-- Loading State -->
      <div *ngIf="loading" class="flex items-center justify-center min-h-[400px]">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>

      <!-- Error State -->
      <div *ngIf="error" class="p-6 bg-red-50 border border-red-200 rounded-lg">
        <h3 class="text-lg font-semibold text-red-900 mb-2">Error loading dashboard</h3>
        <p class="text-red-700">{{ error }}</p>
      </div>

      <!-- Dashboard Content -->
      <div *ngIf="!loading && !error">
        <!-- First Row: 5 Stat Cards -->
        <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-5 mb-8">
          <!-- Total Merchants -->
          <div (click)="navigate('/eod/merchants')"
               class="bg-slate-50 border border-slate-200 rounded-lg p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer">
            <div class="flex flex-row items-center justify-between space-y-0 pb-2">
              <div class="text-sm font-semibold text-slate-600">{{ 'dashboard.totalMerchants' | translate }}</div>
              <div class="bg-slate-100 p-3 rounded-xl shadow-sm">
                <svg class="h-5 w-5 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
            </div>
            <div class="pt-4">
              <div class="text-4xl font-bold text-slate-900 mb-2">
                {{ stats.totalMerchants }}
              </div>
              <p class="text-xs text-slate-600 font-medium mb-1">
                {{ 'dashboard.uniqueMerchantAccounts' | translate }}
              </p>
              <p class="text-xs text-slate-500">
                {{ 'dashboard.activeInSystem' | translate }}
              </p>
            </div>
          </div>

          <!-- Total Terminals -->
          <div (click)="navigate('/eod/terminals')"
               class="bg-slate-50 border border-slate-200 rounded-lg p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer">
            <div class="flex flex-row items-center justify-between space-y-0 pb-2">
              <div class="text-sm font-semibold text-slate-600">{{ 'dashboard.totalTerminals' | translate }}</div>
              <div class="bg-slate-100 p-3 rounded-xl shadow-sm">
                <svg class="h-5 w-5 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
            <div class="pt-4">
              <div class="text-4xl font-bold text-slate-900 mb-2">
                {{ stats.totalTerminals }}
              </div>
              <p class="text-xs text-slate-600 font-medium mb-1">
                {{ 'dashboard.activePosTerminals' | translate }}
              </p>
              <p class="text-xs text-slate-500">
                {{ 'dashboard.acrossAllMerchants' | translate }}
              </p>
            </div>
          </div>

          <!-- Total Batches -->
          <div (click)="navigate('/eod/batches/total')"
               class="bg-slate-50 border border-slate-200 rounded-lg p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer">
            <div class="flex flex-row items-center justify-between space-y-0 pb-2">
              <div class="text-sm font-semibold text-slate-600">{{ 'dashboard.totalBatches' | translate }}</div>
              <div class="bg-slate-100 p-3 rounded-xl shadow-sm">
                <svg class="h-5 w-5 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
            </div>
            <div class="pt-4">
              <div class="text-4xl font-bold text-slate-900 mb-2">
                {{ stats.totalBatches }}
              </div>
              <p class="text-xs text-slate-600 font-medium mb-1">
                {{ 'dashboard.allBatches' | translate }}
              </p>
              <p class="text-xs text-slate-500">
                {{ 'dashboard.eodCycleActive' | translate }}
              </p>
            </div>
          </div>

          <!-- Settled Batches -->
          <div (click)="navigate('/eod/batches/closed')"
               class="bg-emerald-50 border border-emerald-200 rounded-lg p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer">
            <div class="flex flex-row items-center justify-between space-y-0 pb-2">
              <div class="text-sm font-semibold text-slate-600">{{ 'dashboard.closedBatches' | translate }}</div>
              <div class="bg-emerald-100 p-3 rounded-xl shadow-sm">
                <svg class="h-5 w-5 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div class="pt-4">
              <div class="text-4xl font-bold text-emerald-900 mb-2">
                {{ stats.settledBatches }}
              </div>
              <p class="text-xs text-slate-600 font-medium mb-1">
                {{ 'dashboard.successfullyCompleted' | translate }}
              </p>
              <p class="text-xs text-slate-500">
                {{ 'dashboard.finalizedBatches' | translate }}
              </p>
            </div>
          </div>

          <!-- Active Batches -->
          <div (click)="navigate('/eod/batches/active')"
               class="bg-blue-50 border border-blue-200 rounded-lg p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer">
            <div class="flex flex-row items-center justify-between space-y-0 pb-2">
              <div class="text-sm font-semibold text-slate-600">{{ 'dashboard.activeBatches' | translate }}</div>
              <div class="bg-blue-100 p-3 rounded-xl shadow-sm">
                <svg class="h-5 w-5 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1M5 19h14a2 2 0 002-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5a2 2 0 01-2 2z" />
                </svg>
              </div>
            </div>
            <div class="pt-4">
              <div class="text-4xl font-bold text-blue-900 mb-2">
                {{ stats.activeBatches }}
              </div>
              <p class="text-xs text-slate-600 font-medium mb-1">
                {{ 'dashboard.inProgress' | translate }}
              </p>
              <p class="text-xs text-slate-500">
                {{ 'dashboard.currentlyProcessing' | translate }}
              </p>
            </div>
          </div>
        </div>

        <!-- Second Row: 3 Alert Cards -->
        <div class="grid gap-6 md:grid-cols-3">
          <!-- Failed Batches -->
          <div (click)="navigate('/eod/batches/failed')"
               class="bg-red-50 border border-red-200 rounded-lg p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer">
            <div class="flex flex-row items-center justify-between space-y-0 pb-2">
              <div class="text-sm font-semibold text-slate-600 flex items-center gap-2">
                <svg class="h-4 w-4 text-red-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {{ 'dashboard.failedBatches' | translate }}
              </div>
              <div class="bg-red-100 p-3 rounded-xl shadow-sm">
                <svg class="h-5 w-5 text-red-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div class="pt-2">
              <div class="text-4xl font-bold text-red-900 mb-2">
                {{ stats.failedBatches }}
              </div>
              <p class="text-xs text-slate-600 font-medium mb-1">{{ 'dashboard.reconciliationMismatches' | translate }}</p>
              <p class="text-xs text-slate-500">{{ 'dashboard.clickToViewDetails' | translate }}</p>
            </div>
          </div>

          <!-- Technical Errors -->
          <div (click)="navigate('/eod/reports/technical-errors')"
               class="bg-orange-50 border border-orange-200 rounded-lg p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer">
            <div class="flex flex-row items-center justify-between space-y-0 pb-2">
              <div class="text-sm font-semibold text-slate-600 flex items-center gap-2">
                <svg class="h-4 w-4 text-orange-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                {{ 'dashboard.technicalErrors' | translate }}
              </div>
              <div class="bg-orange-100 p-3 rounded-xl shadow-sm">
                <svg class="h-5 w-5 text-orange-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </div>
            <div class="pt-2">
              <div class="text-4xl font-bold text-orange-900 mb-2">
                {{ stats.technicalErrorsCount }}
              </div>
              <p class="text-xs text-slate-600 font-medium mb-1">{{ 'dashboard.batchesWithTechErrors' | translate }}</p>
              <p class="text-xs text-slate-500">{{ 'dashboard.clickToViewReports' | translate }}</p>
            </div>
          </div>

          <!-- Non-Reconciled -->
          <div (click)="navigate('/eod/reports/non-reconciled')"
               class="bg-yellow-50 border border-yellow-200 rounded-lg p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer">
            <div class="flex flex-row items-center justify-between space-y-0 pb-2">
              <div class="text-sm font-semibold text-slate-600 flex items-center gap-2">
                <svg class="h-4 w-4 text-yellow-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {{ 'dashboard.nonReconciled' | translate }}
              </div>
              <div class="bg-yellow-100 p-3 rounded-xl shadow-sm">
                <svg class="h-5 w-5 text-yellow-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div class="pt-2">
              <div class="text-4xl font-bold text-yellow-900 mb-2">
                {{ stats.nonReconciledCount }}
              </div>
              <p class="text-xs text-slate-600 font-medium mb-1">{{ 'dashboard.batchesWithNonReconciled' | translate }}</p>
              <p class="text-xs text-slate-500">{{ 'dashboard.clickToViewReports' | translate }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    @keyframes fade-in {
      from {
        opacity: 0;
        transform: translateY(10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .animate-fade-in {
      animation: fade-in 0.3s ease-out;
    }
  `]
})
export class DashboardComponent implements OnInit {
  stats: DashboardStats = {
    totalMerchants: 0,
    totalTerminals: 0,
    totalBatches: 0,
    activeBatches: 0,
    settledBatches: 0,  // Changed from closedBatches
    failedBatches: 0,
    technicalErrorsCount: 0,
    nonReconciledCount: 0,
    totalBatchAmount: 0,
    lastBatchDate: ''
  };

  loading = true;
  error: string | null = null;

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadDashboardStats();
  }

  loadDashboardStats(): void {
    this.loading = true;
    this.apiService.getDashboardStats().subscribe({
      next: (response) => {
        if (response.success) {
          this.stats = response.data;
          this.error = null;
        } else {
          this.error = response.message || 'Failed to load dashboard statistics';
        }
        this.loading = false;
      },
      error: (err) => {
        console.error('Dashboard API Error:', err);
        this.error = 'Failed to load dashboard statistics';
        this.loading = false;
      }
    });
  }

  navigate(route: string): void {
    this.router.navigate([route]);
  }
}
