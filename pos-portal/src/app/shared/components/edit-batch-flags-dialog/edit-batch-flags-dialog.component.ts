import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { ApiService } from '../../../core/services/api.service';
import { Batch } from '../../../models/batch.model';

@Component({
  selector: 'app-edit-batch-flags-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  template: `
    <!-- Modal Overlay -->
    <div *ngIf="isOpen" class="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <!-- Backdrop -->
      <div class="fixed inset-0 bg-black bg-opacity-50 transition-opacity" (click)="onCancel()"></div>
      
      <!-- Modal Content -->
      <div class="flex min-h-full items-center justify-center p-4">
        <div class="relative w-full max-w-2xl bg-white rounded-lg shadow-xl" (click)="$event.stopPropagation()">
          <!-- Header -->
          <div class="border-b border-gray-200 px-6 py-4">
            <h3 class="text-xl font-semibold text-gray-900">{{ 'editBatchFlags.title' | translate }}</h3>
            <p class="text-sm text-gray-600 mt-1">
              {{ 'editBatchFlags.description' | translate }} #{{ batch?.id }} ({{ 'batchTracking.mid' | translate }}: {{ batch?.mid }}, {{ 'batchTracking.tid' | translate }}: {{ batch?.tid }})
            </p>
          </div>

          <!-- Loading State -->
          <div *ngIf="loading" class="px-6 py-12">
            <div class="text-center">
              <div class="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>
              <p class="mt-4 text-gray-600">{{ 'editBatchFlags.updating' | translate }}</p>
            </div>
          </div>

          <!-- Flags Form -->
          <div *ngIf="!loading" class="px-6 py-4 max-h-[60vh] overflow-y-auto">
            <div class="space-y-3">
              <!-- Is Settled -->
              <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                <div class="flex-1 pr-4">
                  <label for="isSettled" class="text-sm font-semibold text-gray-900 block">
                    {{ 'editBatchFlags.isSettled' | translate }}
                  </label>
                  <p class="text-xs text-gray-600 mt-1">{{ 'editBatchFlags.isSettledDesc' | translate }}</p>
                </div>
                <label class="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" id="isSettled" [(ngModel)]="flags.isSettled" class="sr-only peer">
                  <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <!-- Is Reconciliation Sent (1804) -->
              <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                <div class="flex-1 pr-4">
                  <label for="isReconciliationSended" class="text-sm font-semibold text-gray-900 block">
                    {{ 'editBatchFlags.reconciliationSent' | translate }}
                  </label>
                  <p class="text-xs text-gray-600 mt-1">{{ 'editBatchFlags.reconciliationSentDesc' | translate }}</p>
                </div>
                <label class="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" id="isReconciliationSended" [(ngModel)]="flags.isReconciliationSended" class="sr-only peer">
                  <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <!-- Offline Upload Sent (1304) -->
              <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                <div class="flex-1 pr-4">
                  <label for="offlineUploadSent" class="text-sm font-semibold text-gray-900 block">
                    {{ 'editBatchFlags.offlineUploadSent' | translate }}
                  </label>
                  <p class="text-xs text-gray-600 mt-1">{{ 'editBatchFlags.offlineUploadSentDesc' | translate }}</p>
                </div>
                <label class="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" id="offlineUploadSent" [(ngModel)]="flags.offlineUploadSent" class="sr-only peer">
                  <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <!-- Is Advance Reconciliation Sent (1520) -->
              <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                <div class="flex-1 pr-4">
                  <label for="isAdvanceReconciliationSended" class="text-sm font-semibold text-gray-900 block">
                    {{ 'editBatchFlags.advanceReconciliationSent' | translate }}
                  </label>
                  <p class="text-xs text-gray-600 mt-1">{{ 'editBatchFlags.advanceReconciliationSentDesc' | translate }}</p>
                </div>
                <label class="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" id="isAdvanceReconciliationSended" [(ngModel)]="flags.isAdvanceReconciliationSended" class="sr-only peer">
                  <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <!-- Is Failed Advance Reconciliation -->
              <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                <div class="flex-1 pr-4">
                  <label for="isFailedAdvanceReconciliation" class="text-sm font-semibold text-gray-900 block">
                    {{ 'editBatchFlags.failedAdvanceReconciliation' | translate }}
                  </label>
                  <p class="text-xs text-gray-600 mt-1">{{ 'editBatchFlags.failedAdvanceReconciliationDesc' | translate }}</p>
                </div>
                <label class="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" id="isFailedAdvanceReconciliation" [(ngModel)]="flags.isFailedAdvanceReconciliation" class="sr-only peer">
                  <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <!-- Batch Upload Sent (1304) -->
              <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                <div class="flex-1 pr-4">
                  <label for="batchUploadSent" class="text-sm font-semibold text-gray-900 block">
                    {{ 'editBatchFlags.batchUploadSent' | translate }}
                  </label>
                  <p class="text-xs text-gray-600 mt-1">{{ 'editBatchFlags.batchUploadSentDesc' | translate }}</p>
                </div>
                <label class="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" id="batchUploadSent" [(ngModel)]="flags.batchUploadSent" class="sr-only peer">
                  <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <!-- Technical Errors Report (J2) -->
              <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                <div class="flex-1 pr-4">
                  <label for="techErrorsReport" class="text-sm font-semibold text-gray-900 block">
                    {{ 'editBatchFlags.techErrorsReport' | translate }}
                  </label>
                  <p class="text-xs text-gray-600 mt-1">{{ 'editBatchFlags.techErrorsReportDesc' | translate }}</p>
                </div>
                <label class="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" id="techErrorsReport" [(ngModel)]="flags.techErrorsReport" class="sr-only peer">
                  <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <!-- Merging -->
              <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                <div class="flex-1 pr-4">
                  <label for="merging" class="text-sm font-semibold text-gray-900 block">
                    {{ 'editBatchFlags.merging' | translate }}
                  </label>
                  <p class="text-xs text-gray-600 mt-1">{{ 'editBatchFlags.mergingDesc' | translate }}</p>
                </div>
                <label class="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" id="merging" [(ngModel)]="flags.merging" class="sr-only peer">
                  <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <!-- Non-Reconciled Report (J3) -->
              <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                <div class="flex-1 pr-4">
                  <label for="nonReconciledReport" class="text-sm font-semibold text-gray-900 block">
                    {{ 'editBatchFlags.nonReconciledReport' | translate }}
                  </label>
                  <p class="text-xs text-gray-600 mt-1">{{ 'editBatchFlags.nonReconciledReportDesc' | translate }}</p>
                </div>
                <label class="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" id="nonReconciledReport" [(ngModel)]="flags.nonReconciledReport" class="sr-only peer">
                  <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          </div>

          <!-- Footer -->
          <div class="border-t border-gray-200 px-6 py-4 flex items-center justify-end gap-3">
            <button 
              type="button" 
              (click)="onCancel()" 
              [disabled]="loading"
              class="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
              {{ 'common.cancel' | translate }}
            </button>
            <button 
              type="button" 
              (click)="onSave()" 
              [disabled]="loading"
              class="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              {{ 'editBatchFlags.saveChanges' | translate }}
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class EditBatchFlagsDialogComponent {
  @Input() batch: Batch | null = null;
  @Input() isOpen = false;
  @Output() isOpenChange = new EventEmitter<boolean>();
  @Output() onUpdate = new EventEmitter<Batch>();

  loading = false;
  flags: any = {};

  constructor(private apiService: ApiService) {}

  ngOnChanges() {
    if (this.isOpen && this.batch) {
      // Reset flags when dialog opens
      this.flags = {
        isSettled: this.batch.isSettled ?? false,
        isReconciliationSended: this.batch.isReconciliationSended ?? false,
        offlineUploadSent: this.batch.offlineUploadSent ?? false,
        isAdvanceReconciliationSended: this.batch.isAdvanceReconciliationSended ?? false,
        isFailedAdvanceReconciliation: this.batch.isFailedAdvanceReconciliation ?? false,
        batchUploadSent: this.batch.batchUploadSent ?? false,
        techErrorsReport: this.batch.techErrorsReport ?? false,
        merging: this.batch.merging ?? false,
        nonReconciledReport: this.batch.nonReconciledReport ?? false,
      };
    }
  }

  onCancel(): void {
    this.isOpen = false;
    this.isOpenChange.emit(false);
  }

  onSave(): void {
    if (!this.batch) return;
    
    this.loading = true;
    this.apiService.updateBatchFlags(this.batch.id, this.flags).subscribe({
      next: (response) => {
        this.loading = false;
        if (response.success && response.data) {
          alert('Success: Batch flags updated successfully');
          this.onUpdate.emit(response.data);
          this.onCancel();
        } else {
          alert('Error: ' + (response.message || 'Failed to update batch flags'));
        }
      },
      error: (error) => {
        this.loading = false;
        alert('Error: ' + (error.message || 'An error occurred while updating batch flags'));
      }
    });
  }
}
