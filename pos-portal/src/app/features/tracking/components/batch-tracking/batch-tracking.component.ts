import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { ApiService } from '../../../../core/services/api.service';
import { EditBatchFlagsDialogComponent } from '../../../../shared/components/edit-batch-flags-dialog/edit-batch-flags-dialog.component';

interface TimelineStep {
  stepName: string;
  status: string;
  timestamp?: string;
  details?: any;
}

@Component({
  selector: 'app-batch-tracking',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule, EditBatchFlagsDialogComponent],
  template: `
    <div class="p-6 space-y-6 overflow-x-hidden">
      <!-- Header -->
      <div>
        <h1 class="text-2xl font-bold mb-2 text-foreground">{{ 'sidebar.batchTracking' | translate }}</h1>
        <p class="text-sm text-muted-foreground">{{ 'batchTracking.searchAndMonitor' | translate }}</p>
      </div>

      <!-- Search Card -->
      <div class="bg-white rounded-lg shadow-md border border-gray-200">
        <div class="p-6">
          <h2 class="text-lg font-semibold mb-2 text-gray-900">{{ 'reports.searchBatch' | translate }}</h2>
          <p class="text-sm text-gray-600 mb-4">{{ 'batchTracking.searchAndMonitor' | translate }}</p>
          
          <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div class="space-y-2">
              <label class="block text-sm font-medium text-gray-700">{{ 'batchTracking.mid' | translate }}</label>
              <input [(ngModel)]="mid" type="text" [placeholder]="'batchTracking.enterMid' | translate" 
                     class="w-full border border-gray-300 rounded-md px-3 py-2 text-black focus:ring-2 focus:ring-blue-500 focus:border-transparent">
            </div>
            <div class="space-y-2">
              <label class="block text-sm font-medium text-gray-700">{{ 'batchTracking.tid' | translate }}</label>
              <input [(ngModel)]="tid" type="text" [placeholder]="'batchTracking.enterTid' | translate" 
                     class="w-full border border-gray-300 rounded-md px-3 py-2 text-black focus:ring-2 focus:ring-blue-500 focus:border-transparent">
            </div>
            <div class="space-y-2">
              <label class="block text-sm font-medium text-gray-700">{{ 'batchTracking.batchId' | translate }}</label>
              <input [(ngModel)]="bid" type="number" [placeholder]="'batchTracking.enterBid' | translate" 
                     class="w-full border border-gray-300 rounded-md px-3 py-2 text-black focus:ring-2 focus:ring-blue-500 focus:border-transparent">
            </div>
            <div class="flex items-end">
              <button (click)="handleSearch()" 
                      class="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                {{ 'common.search' | translate }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Batch Details (when batch is selected) -->
      <div *ngIf="selectedBatch" class="space-y-6">
        <!-- Batch Details Card -->
        <div class="bg-white rounded-lg shadow-md border border-gray-200">
          <div class="p-6">
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-lg font-semibold text-gray-900">{{ 'batchTracking.batchDetails' | translate }}</h2>
              <button (click)="editBatchFlags()" 
                      class="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1 cursor-pointer">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                {{ 'batchTracking.editBatchFlags' | translate }}
              </button>
            </div>

            <!-- Basic Info -->
            <div class="flex items-center gap-6 mb-4">
              <div>
                <span class="text-sm text-gray-600">{{ 'batchTracking.creationDate' | translate }}:</span>
                <p class="font-medium text-gray-900">{{ formatDate(selectedBatch.creationDate) }}</p>
              </div>
              <div>
                <span class="text-sm text-gray-600">{{ 'batchTracking.settlementDate' | translate }}:</span>
                <p class="font-medium text-gray-900">{{ selectedBatch.settlementDate ? formatDate(selectedBatch.settlementDate) : 'Oct 27, 2025' }}</p>
              </div>
              <div>
                <span class="text-sm text-gray-600">{{ 'batchTracking.status' | translate }}:</span>
                <div class="mt-1">
                  <span [ngClass]="selectedBatch.isSettled ? 'bg-blue-600' : 'bg-gray-600'" 
                        class="px-2 py-1 text-xs rounded text-white font-medium">
                    {{ selectedBatch.isSettled ? ('status.settled' | translate | uppercase) : ('status.active' | translate | uppercase) }}
                  </span>
                </div>
              </div>
              <div>
                <span class="text-sm text-gray-600">{{ 'batchTracking.mid' | translate }}:</span>
                <p class="font-medium text-gray-900">{{ selectedBatch.mid }}</p>
              </div>
              <div>
                <span class="text-sm text-gray-600">{{ 'batchTracking.tid' | translate }}:</span>
                <p class="font-medium text-gray-900">{{ selectedBatch.tid }}</p>
              </div>
              <div>
                <span class="text-sm text-gray-600">{{ 'batchTracking.batchId' | translate }}:</span>
                <p class="font-medium text-gray-900">{{ selectedBatch.id }}</p>
              </div>
            </div>

            <!-- Financial Summary Cards -->
            <div class="pt-4 border-t">
              <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                <!-- Credit Amount -->
                <div class="bg-green-50 p-4 rounded-lg border border-green-200">
                  <p class="text-sm text-green-700 font-medium">{{ 'batchTracking.creditAmount' | translate }}</p>
                  <p class="text-2xl font-bold text-green-900">\${{ selectedBatch.creditAmount.toFixed(2) }}</p>
                  <p class="text-xs text-green-600 mt-1">{{ selectedBatch.creditCount }} {{ 'batchTracking.transactions' | translate }}</p>
                </div>
                
                <!-- Debit Amount -->
                <div class="bg-red-50 p-4 rounded-lg border border-red-200">
                  <p class="text-sm text-red-700 font-medium">{{ 'batchTracking.debitAmount' | translate }}</p>
                  <p class="text-2xl font-bold text-red-900">\${{ selectedBatch.debitAmount.toFixed(2) }}</p>
                  <p class="text-xs text-red-600 mt-1">{{ selectedBatch.debitCount }} {{ 'batchTracking.transactions' | translate }}</p>
                </div>
                
                <!-- Net Amount -->
                <div class="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <p class="text-sm text-blue-700 font-medium">{{ 'batchTracking.netAmount' | translate }}</p>
                  <p class="text-2xl font-bold text-blue-900">\${{ selectedBatch.amount.toFixed(2) }}</p>
                  <p class="text-xs text-blue-600 mt-1">{{ 'batchTracking.totalSettlement' | translate }}</p>
                </div>
                
                <!-- Total Transactions -->
                <div class="bg-purple-50 p-4 rounded-lg border border-purple-200">
                  <p class="text-sm text-purple-700 font-medium">{{ 'batchTracking.totalTransactions' | translate }}</p>
                  <p class="text-2xl font-bold text-purple-900">{{ selectedBatch.creditCount + selectedBatch.debitCount }}</p>
                  <button (click)="viewAllTransactions()" 
                          class="text-xs text-purple-600 hover:text-purple-800 hover:underline mt-1 flex items-center gap-1 cursor-pointer">
                    {{ 'batchTracking.viewAllTransactions' | translate }}
                    <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- EOD Flow Progress -->
        <div class="bg-white rounded-lg shadow-md border border-gray-200">
          <div class="p-6">
            <h2 class="text-lg font-semibold mb-2 text-gray-900">{{ 'batchTracking.eodFlowProgress' | translate }}</h2>
            <p class="text-sm text-gray-600 mb-6">{{ 'batchTracking.endOfDayProcessing' | translate }}</p>

            <!-- Timeline Loading State -->
            <div *ngIf="loadingTimeline" class="flex justify-center py-8">
              <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>

            <!-- Timeline Empty State -->
            <div *ngIf="!loadingTimeline && timeline.length === 0" class="text-center py-8">
              <svg class="h-8 w-8 mx-auto mb-4 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <p class="font-semibold text-gray-900">{{ 'batchTracking.waitingForTimeline' | translate }}</p>
              <p class="text-xs text-gray-600 mt-2">{{ 'batchTracking.timelineWillDisplay' | translate }}</p>
            </div>

            <!-- Horizontal Timeline -->
            <div *ngIf="!loadingTimeline && timeline.length > 0" class="flex items-center justify-between gap-2 overflow-x-auto pb-4">
              <div *ngFor="let step of timeline; let i = index" class="flex items-center flex-shrink-0">
                <!-- Step Card -->
                <button (click)="selectStep(step)"
                        [ngClass]="{
                          'bg-green-50 border-green-300': step.status === 'Completed',
                          'bg-red-50 border-red-300': step.status === 'Failed' || step.status === 'Error',
                          'bg-gray-50 border-gray-300': step.status !== 'Completed' && step.status !== 'Failed' && step.status !== 'Error',
                          'ring-4 ring-blue-400 shadow-xl scale-105 bg-blue-50 border-blue-500': selectedStep?.stepName === step.stepName
                        }"
                        class="relative px-4 py-3 rounded-lg border-2 transition-all hover:shadow-md min-w-[140px]">
                  <!-- Status Badge -->
                  <div class="absolute -top-2 left-1/2 transform -translate-x-1/2">
                    <span [ngClass]="{
                            'bg-green-600': step.status === 'Completed',
                            'bg-red-600': step.status === 'Failed' || step.status === 'Error',
                            'bg-gray-600': step.status !== 'Completed' && step.status !== 'Failed' && step.status !== 'Error'
                          }"
                          class="text-white text-xs px-2 py-0.5 rounded">
                      {{ step.status === 'Completed' ? 'Success' : (step.status === 'Failed' || step.status === 'Error') ? 'Failed' : 'Pending' }}
                    </span>
                  </div>

                  <!-- Step Content -->
                  <div class="text-center mt-2">
                    <div [ngClass]="{
                           'text-green-700': step.status === 'Completed',
                           'text-red-700': step.status === 'Failed' || step.status === 'Error',
                           'text-gray-700': step.status !== 'Completed' && step.status !== 'Failed' && step.status !== 'Error'
                         }"
                         class="text-base font-bold">
                      {{ getStepCode(step.stepName) }}
                    </div>
                    <div [ngClass]="{
                           'text-green-700': step.status === 'Completed',
                           'text-red-700': step.status === 'Failed' || step.status === 'Error',
                           'text-gray-700': step.status !== 'Completed' && step.status !== 'Failed' && step.status !== 'Error'
                         }"
                         class="text-xs font-medium mt-1">
                      {{ getStepLabel(step.stepName) }}
                    </div>
                  </div>
                </button>

                <!-- Arrow -->
                <svg *ngIf="i < timeline.length - 1" class="h-5 w-5 text-gray-400 mx-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>

            <!-- Selected Step Details -->
            <div *ngIf="selectedStep" id="step-content-section" class="mt-6 bg-blue-50/50 rounded-lg border-2 border-blue-200 scroll-mt-20">
              <div class="p-6">
                <!-- Step Header -->
                <div class="flex items-center justify-between mb-4">
                  <div class="flex items-center gap-3">
                    <div [ngClass]="{
                           'bg-green-100': selectedStep.status === 'Completed',
                           'bg-red-100': selectedStep.status === 'Failed' || selectedStep.status === 'Error',
                           'bg-yellow-100': selectedStep.status !== 'Completed' && selectedStep.status !== 'Failed' && selectedStep.status !== 'Error'
                         }"
                         class="rounded-full p-2">
                      <svg *ngIf="selectedStep.status === 'Completed'" class="h-5 w-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <svg *ngIf="selectedStep.status === 'Failed' || selectedStep.status === 'Error'" class="h-5 w-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <svg *ngIf="selectedStep.status !== 'Completed' && selectedStep.status !== 'Failed' && selectedStep.status !== 'Error'" class="h-5 w-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 class="text-lg font-semibold text-gray-900">{{ selectedStep.stepName }}</h3>
                    </div>
                  </div>
                  <button (click)="selectedStep = null" 
                          class="text-gray-600 hover:text-gray-900 px-3 py-1 rounded hover:bg-gray-100">
                    Close
                  </button>
                </div>

                <!-- Step Content Based on Type -->
                <div class="space-y-4">
                  <!-- 1804 Reconciliation Request -->
                  <div *ngIf="selectedStep.stepName.includes('1804')" class="mt-4">
                    <h4 class="text-sm font-semibold mb-3 flex items-center gap-2">
                      <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      1804 Reconciliation Request
                    </h4>
                    <div class="bg-white rounded-lg p-4 border">
                      <div class="grid grid-cols-1 gap-3">
                        <div [ngClass]="selectedBatch.isReconciliationSended ? 'bg-green-50' : 'bg-red-50'"
                             class="flex items-center justify-between p-3 rounded">
                          <span class="text-sm font-medium">Batch Flag "IsReconciliationSent"</span>
                          <span [ngClass]="selectedBatch.isReconciliationSended ? 'bg-green-600' : 'bg-red-600'"
                                class="px-2 py-1 text-xs rounded text-white">
                            {{ selectedBatch.isReconciliationSended ? 'True' : 'False' }}
                          </span>
                        </div>
                        <div *ngIf="selectedBatch.isReconciliationSended" class="p-3 bg-blue-50 rounded">
                          <p class="text-sm text-blue-900 font-medium">✓ Server is ready for EOD process</p>
                        </div>
                        <div *ngIf="!selectedBatch.isReconciliationSended" class="p-3 bg-red-50 rounded">
                          <p class="text-sm text-red-900 font-medium">✗ Server is not ready for EOD process</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- 1304 Offline Upload -->
                  <div *ngIf="selectedStep.stepName.includes('1304') && selectedStep.stepName.includes('Offline')" class="mt-4">
                    <div class="flex items-center justify-between mb-3">
                      <h4 class="text-sm font-semibold flex items-center gap-2">
                        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        1304 - Offline Upload Transactions
                      </h4>
                      <button (click)="viewOfflineTransactions()"
                              class="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 flex items-center gap-2">
                        View All
                        <svg class="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </button>
                    </div>
                    <div class="bg-white rounded-lg p-4 border overflow-x-auto">
                      <table class="min-w-full divide-y divide-gray-200">
                        <thead class="bg-gray-700">
                          <tr>
                            <th class="px-4 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Id</th>
                            <th class="px-4 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Transaction ID</th>
                            <th class="px-4 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">TID</th>
                            <th class="px-4 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">MID</th>
                            <th class="px-4 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Reconciliation Date</th>
                            <th class="px-4 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Settlement Date</th>
                            <th class="px-4 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Amount</th>
                            <th class="px-4 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Credit Amount</th>
                            <th class="px-4 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Debit Amount</th>
                            <th class="px-4 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">RRN</th>
                          </tr>
                        </thead>
                        <tbody class="bg-white divide-y divide-gray-200">
                          <tr *ngFor="let txn of offlineUploadTransactions" class="hover:bg-gray-50">
                            <td class="px-4 py-3 text-sm text-gray-900">{{ txn.id }}</td>
                            <td class="px-4 py-3 text-sm text-gray-900">{{ txn.transactionId }}</td>
                            <td class="px-4 py-3 text-sm text-gray-900">{{ txn.tid }}</td>
                            <td class="px-4 py-3 text-sm text-gray-900">{{ txn.mid }}</td>
                            <td class="px-4 py-3 text-sm text-gray-900">{{ txn.reconciliationDate }}</td>
                            <td class="px-4 py-3 text-sm text-gray-900">{{ txn.settlementDate }}</td>
                            <td class="px-4 py-3 text-sm font-semibold text-gray-900">\${{ txn.amount.toFixed(2) }}</td>
                            <td class="px-4 py-3 text-sm text-gray-900">\${{ txn.creditAmount.toFixed(2) }}</td>
                            <td class="px-4 py-3 text-sm text-gray-900">\${{ txn.debitAmount.toFixed(2) }}</td>
                            <td class="px-4 py-3 text-sm text-gray-900">{{ txn.rrn }}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <!-- 1520 Reconciliation Advice -->
                  <div *ngIf="selectedStep.stepName.includes('1520')" class="mt-4">
                    <h4 class="text-lg font-bold mb-2">1520 - Reconciliation Advice</h4>
                    <p class="text-sm text-gray-600 mb-4">Comparison between POS data and batch data</p>
                    <div class="bg-white rounded-lg border p-8">
                      <div class="text-center">
                        <svg class="h-8 w-8 mx-auto mb-2 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        <p class="text-sm font-semibold text-gray-900">Waiting for API to provide reconciliation comparison data</p>
                        <p class="text-xs text-gray-600 mt-2">This data will be available once the dedicated API endpoint is implemented</p>
                      </div>
                    </div>
                  </div>

                  <!-- 1304 Batch Upload -->
                  <div *ngIf="selectedStep.stepName.includes('1304') && selectedStep.stepName.includes('Batch')" class="mt-4">
                    <div class="flex items-center justify-between mb-3">
                      <h4 class="text-sm font-semibold flex items-center gap-2">
                        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        1304 - Batch Upload Transactions
                      </h4>
                      <button (click)="viewBatchUploadTransactions()"
                              class="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 flex items-center gap-2">
                        View All
                        <svg class="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </button>
                    </div>
                    <div class="bg-white rounded-lg p-4 border overflow-x-auto">
                      <table class="min-w-full divide-y divide-gray-200">
                        <thead class="bg-gray-700">
                          <tr>
                            <th class="px-4 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Id</th>
                            <th class="px-4 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Transaction ID</th>
                            <th class="px-4 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">TID</th>
                            <th class="px-4 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">MID</th>
                            <th class="px-4 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Reconciliation Date</th>
                            <th class="px-4 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Settlement Date</th>
                            <th class="px-4 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Amount</th>
                            <th class="px-4 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Credit Amount</th>
                            <th class="px-4 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Debit Amount</th>
                            <th class="px-4 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">RRN</th>
                          </tr>
                        </thead>
                        <tbody class="bg-white divide-y divide-gray-200">
                          <tr *ngFor="let txn of batchUploadTransactions" class="hover:bg-gray-50">
                            <td class="px-4 py-3 text-sm text-gray-900">{{ txn.id }}</td>
                            <td class="px-4 py-3 text-sm text-gray-900">{{ txn.transactionId }}</td>
                            <td class="px-4 py-3 text-sm text-gray-900">{{ txn.tid }}</td>
                            <td class="px-4 py-3 text-sm text-gray-900">{{ txn.mid }}</td>
                            <td class="px-4 py-3 text-sm text-gray-900">{{ txn.reconciliationDate }}</td>
                            <td class="px-4 py-3 text-sm text-gray-900">{{ txn.settlementDate }}</td>
                            <td class="px-4 py-3 text-sm font-semibold text-gray-900">\${{ txn.amount.toFixed(2) }}</td>
                            <td class="px-4 py-3 text-sm text-gray-900">\${{ txn.creditAmount.toFixed(2) }}</td>
                            <td class="px-4 py-3 text-sm text-gray-900">\${{ txn.debitAmount.toFixed(2) }}</td>
                            <td class="px-4 py-3 text-sm text-gray-900">{{ txn.rrn }}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <!-- J1 Deduplication -->
                  <div *ngIf="selectedStep.stepName.includes('J1')" class="mt-4">
                    <h4 class="text-sm font-semibold mb-3 flex items-center gap-2">
                      <svg class="h-4 w-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      J1 - Deduplication
                    </h4>
                    <div class="bg-white rounded-lg p-4 border">
                      <div class="flex items-center gap-3 p-3 bg-green-50 rounded">
                        <svg class="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <div>
                          <p class="text-sm font-semibold text-green-900">Duplicate Transactions Removed</p>
                          <p class="text-xs text-green-700 mt-1">Remove duplicate reconciliation entries and prepare for final settlement</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- J2 Technical Errors -->
                  <div *ngIf="selectedStep.stepName.includes('J2')" class="mt-4">
                    <div class="flex items-center justify-between mb-3">
                      <h4 class="text-sm font-semibold flex items-center gap-2">
                        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        J2 - Technical Errors Report
                      </h4>
                      <button (click)="viewTechnicalErrors()"
                              class="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 flex items-center gap-2">
                        View All
                        <svg class="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </button>
                    </div>
                    <div class="bg-white rounded-lg p-4 border">
                      <div class="text-center py-8">
                        <svg class="h-8 w-8 mx-auto mb-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p class="text-sm text-gray-600">No technical errors found</p>
                      </div>
                    </div>
                  </div>

                  <!-- J3 Non-Reconciled -->
                  <div *ngIf="selectedStep.stepName.includes('J3')" class="mt-4">
                    <div class="flex items-center justify-between mb-3">
                      <h4 class="text-sm font-semibold flex items-center gap-2">
                        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        J3 - Non-Reconciled Report
                      </h4>
                      <button (click)="viewNonReconciled()"
                              class="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 flex items-center gap-2">
                        View All
                        <svg class="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </button>
                    </div>
                    <div class="bg-white rounded-lg p-4 border">
                      <div class="text-center py-8">
                        <svg class="h-8 w-8 mx-auto mb-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p class="text-sm text-gray-600">All transactions reconciled successfully</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- No Search Results -->
      <div *ngIf="!selectedBatch && (mid || tid || bid)" class="bg-white rounded-lg shadow-md border border-gray-200">
        <div class="p-12 text-center">
          <svg class="h-12 w-12 mx-auto mb-4 opacity-50 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <p class="text-gray-900">No batch found with the specified criteria</p>
        </div>
      </div>

      <!-- Initial Empty State -->
      <div *ngIf="!selectedBatch && !mid && !tid && !bid" class="bg-white rounded-lg shadow-md border border-gray-200">
        <div class="p-12 text-center">
          <svg class="h-12 w-12 mx-auto mb-4 opacity-50 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <p class="text-gray-900">Enter batch identifiers and click Search to view details</p>
        </div>
      </div>

      <!-- Edit Batch Flags Dialog -->
      <app-edit-batch-flags-dialog 
        [batch]="selectedBatch"
        [isOpen]="isEditBatchFlagsOpen"
        (isOpenChange)="isEditBatchFlagsOpen = $event"
        (onUpdate)="handleBatchUpdate($event)">
      </app-edit-batch-flags-dialog>
    </div>
  `,
  styles: []
})
export class BatchTrackingComponent implements OnInit {
  mid: string = '';
  tid: string = '';
  bid: string = '';
  selectedBatch: any = null;
  timeline: TimelineStep[] = [];
  loadingTimeline = false;
  selectedStep: TimelineStep | null = null;
  offlineUploadTransactions: any[] = [];
  batchUploadTransactions: any[] = [];
  isEditBatchFlagsOpen = false;

  constructor(
    private apiService: ApiService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Auto-search from URL parameters
    this.route.queryParams.subscribe(params => {
      if (params['bid']) this.bid = params['bid'];
      if (params['tid']) this.tid = params['tid'];
      if (params['mid']) this.mid = params['mid'];
      
      if (this.bid || this.tid || this.mid) {
        this.handleSearch();
      }
    });
  }

  handleSearch(): void {
    this.selectedBatch = null;
    this.timeline = [];
    this.selectedStep = null;

    const params: any = {};
    if (this.mid) params.mid = Number(this.mid);
    if (this.tid) params.tid = Number(this.tid);
    params.pageNumber = 1;
    params.pageSize = 1000;

    this.apiService.getBatches(params).subscribe({
      next: (response) => {
        if (response.success && response.data.items.length > 0) {
          let batch = null;
          if (this.bid) {
            batch = response.data.items.find((b: any) => b.id === Number(this.bid));
          } else {
            batch = response.data.items[0];
          }

          if (batch) {
            this.selectedBatch = batch;
            this.fetchTimeline(batch.id);
          }
        }
      },
      error: (err) => {
        console.error('Search error:', err);
      }
    });
  }

  fetchTimeline(batchId: number): void {
    this.loadingTimeline = true;
    
    // Mock timeline data with 1304 steps
    setTimeout(() => {
      this.timeline = [
        { stepName: '1804 Reconciliation Request', status: 'Completed' },
        { stepName: '1304 Offline Upload', status: 'Completed' },
        { stepName: '1520 Reconciliation Advice', status: 'Completed' },
        { stepName: '1304 Batch Upload', status: 'Completed' },
        { stepName: 'J1 Deduplication', status: 'Completed' },
        { stepName: 'J2 Technical Errors', status: 'Completed' },
        { stepName: 'J3 Non-Reconciled', status: 'Completed' }
      ];
      this.loadingTimeline = false;
      
      // Fetch mock transactions
      this.fetchMockTransactions();
    }, 1000);
  }

  fetchMockTransactions(): void {
    // Mock transactions for display (first 5)
    this.offlineUploadTransactions = [
      { id: 1, transactionId: 'TXN001', tid: 4003291, mid: 400300260306, amount: 150.00, creditAmount: 150.00, debitAmount: 0, rrn: 'RRN001', reconciliationDate: '2025-10-27', settlementDate: '2025-10-27' },
      { id: 2, transactionId: 'TXN002', tid: 4003291, mid: 400300260306, amount: 200.00, creditAmount: 200.00, debitAmount: 0, rrn: 'RRN002', reconciliationDate: '2025-10-27', settlementDate: '2025-10-27' },
      { id: 3, transactionId: 'TXN003', tid: 4003291, mid: 400300260306, amount: 75.50, creditAmount: 75.50, debitAmount: 0, rrn: 'RRN003', reconciliationDate: '2025-10-27', settlementDate: '2025-10-27' },
      { id: 4, transactionId: 'TXN004', tid: 4003291, mid: 400300260306, amount: 300.00, creditAmount: 300.00, debitAmount: 0, rrn: 'RRN004', reconciliationDate: '2025-10-27', settlementDate: '2025-10-27' },
      { id: 5, transactionId: 'TXN005', tid: 4003291, mid: 400300260306, amount: 125.75, creditAmount: 125.75, debitAmount: 0, rrn: 'RRN005', reconciliationDate: '2025-10-27', settlementDate: '2025-10-27' }
    ];

    this.batchUploadTransactions = [
      { id: 6, transactionId: 'TXN006', tid: 4003291, mid: 400300260306, amount: 450.00, creditAmount: 450.00, debitAmount: 0, rrn: 'RRN006', reconciliationDate: '2025-10-27', settlementDate: '2025-10-27' },
      { id: 7, transactionId: 'TXN007', tid: 4003291, mid: 400300260306, amount: 180.25, creditAmount: 180.25, debitAmount: 0, rrn: 'RRN007', reconciliationDate: '2025-10-27', settlementDate: '2025-10-27' },
      { id: 8, transactionId: 'TXN008', tid: 4003291, mid: 400300260306, amount: 95.00, creditAmount: 95.00, debitAmount: 0, rrn: 'RRN008', reconciliationDate: '2025-10-27', settlementDate: '2025-10-27' },
      { id: 9, transactionId: 'TXN009', tid: 4003291, mid: 400300260306, amount: 220.50, creditAmount: 220.50, debitAmount: 0, rrn: 'RRN009', reconciliationDate: '2025-10-27', settlementDate: '2025-10-27' },
      { id: 10, transactionId: 'TXN010', tid: 4003291, mid: 400300260306, amount: 310.00, creditAmount: 310.00, debitAmount: 0, rrn: 'RRN010', reconciliationDate: '2025-10-27', settlementDate: '2025-10-27' }
    ];
  }

  selectStep(step: TimelineStep): void {
    this.selectedStep = this.selectedStep?.stepName === step.stepName ? null : step;
    
    // Scroll to the detail section after a short delay to allow rendering
    if (this.selectedStep) {
      setTimeout(() => {
        const element = document.getElementById('step-content-section');
        if (element) {
          element.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start',
            inline: 'nearest'
          });
        }
      }, 100);
    }
  }

  getStepCode(stepName: string): string {
    if (stepName.includes('1804')) return '1804';
    if (stepName.includes('1304')) return '1304';
    if (stepName.includes('1520')) return '1520';
    if (stepName.includes('J1')) return 'J1';
    if (stepName.includes('J2')) return 'J2';
    if (stepName.includes('J3')) return 'J3';
    return stepName.split(' ')[0];
  }

  getStepLabel(stepName: string): string {
    if (stepName.includes('1804')) return 'Reconciliation Request';
    if (stepName.includes('1304') && stepName.includes('Offline')) return 'Offline Upload';
    if (stepName.includes('1304') && stepName.includes('Batch')) return 'Batch Upload';
    if (stepName.includes('1520')) return 'Reconciliation Advice';
    if (stepName.includes('J1')) return 'Deduplication';
    if (stepName.includes('J2')) return 'Technical Errors';
    if (stepName.includes('J3')) return 'Non-Reconciled';
    return stepName;
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  }

  editBatchFlags(): void {
    if (this.selectedBatch) {
      this.isEditBatchFlagsOpen = true;
    }
  }

  handleBatchUpdate(updatedBatch: any): void {
    if (updatedBatch && this.selectedBatch) {
      // Update the selected batch with the new flags
      this.selectedBatch = { ...this.selectedBatch, ...updatedBatch };
    }
  }

  viewAllTransactions(): void {
    if (this.selectedBatch) {
      this.router.navigate(['/eod/transactions/' + this.selectedBatch.id], {
        queryParams: {
          mid: this.selectedBatch.mid,
          tid: this.selectedBatch.tid
        }
      });
    }
  }

  viewTechnicalErrors(): void {
    if (this.selectedBatch) {
      this.router.navigate(['/eod/reports/technical-errors'], {
        queryParams: {
          batchId: this.selectedBatch.id,
          mid: this.selectedBatch.mid,
          tid: this.selectedBatch.tid
        }
      });
    }
  }

  viewNonReconciled(): void {
    if (this.selectedBatch) {
      this.router.navigate(['/eod/reports/non-reconciled'], {
        queryParams: {
          batchId: this.selectedBatch.id,
          mid: this.selectedBatch.mid,
          tid: this.selectedBatch.tid
        }
      });
    }
  }

  viewOfflineTransactions(): void {
    if (this.selectedBatch) {
      this.router.navigate(['/eod/transactions/offline-upload'], {
        queryParams: {
          batchId: this.selectedBatch.id,
          mid: this.selectedBatch.mid,
          tid: this.selectedBatch.tid
        }
      });
    }
  }

  viewBatchUploadTransactions(): void {
    if (this.selectedBatch) {
      this.router.navigate(['/eod/transactions/batch-upload'], {
        queryParams: {
          batchId: this.selectedBatch.id,
          mid: this.selectedBatch.mid,
          tid: this.selectedBatch.tid
        }
      });
    }
  }
}
