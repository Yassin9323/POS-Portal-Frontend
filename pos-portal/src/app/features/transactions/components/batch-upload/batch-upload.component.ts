import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-batch-upload',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-gray-50 p-6">
      <div class="max-w-6xl mx-auto">
        <div class="mb-6 flex items-center justify-between">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">1304 - Batch Upload Transactions</h1>
            <p class="text-gray-600 mt-1">Monitor batch upload transaction processing</p>
          </div>
          <button (click)="goBack()" class="bg-gray-200 px-4 py-2 rounded-md hover:bg-gray-300">← Back</button>
        </div>

        <div class="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6">
          <p class="text-sm text-blue-700"><strong>1304 Message:</strong> Batch upload for settlement processing</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div class="bg-white rounded-lg shadow-md p-6">
            <div class="flex items-center">
              <div class="bg-blue-100 p-3 rounded-full">
                <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                </svg>
              </div>
              <div class="ml-4">
                <p class="text-sm text-gray-600">Total Uploads</p>
                <p class="text-2xl font-bold">156</p>
              </div>
            </div>
          </div>
          <div class="bg-white rounded-lg shadow-md p-6">
            <div class="flex items-center">
              <div class="bg-green-100 p-3 rounded-full">
                <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <div class="ml-4">
                <p class="text-sm text-gray-600">Sent</p>
                <p class="text-2xl font-bold text-green-600">142</p>
              </div>
            </div>
          </div>
          <div class="bg-white rounded-lg shadow-md p-6">
            <div class="flex items-center">
              <div class="bg-yellow-100 p-3 rounded-full">
                <svg class="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <div class="ml-4">
                <p class="text-sm text-gray-600">Pending</p>
                <p class="text-2xl font-bold text-yellow-600">14</p>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-md p-6">
          <h2 class="text-xl font-bold mb-4">Recent Upload History</h2>
          <div class="space-y-4">
            <div *ngFor="let i of [1,2,3,4,5]" class="border rounded-lg p-4 hover:border-blue-400 transition-colors">
              <div class="flex justify-between items-center">
                <div>
                  <p class="font-bold">Batch #{{ 12340 + i }}</p>
                  <p class="text-sm text-gray-600">{{ getDate(i) }}</p>
                </div>
                <span [ngClass]="i <= 3 ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'" 
                      class="px-3 py-1 rounded-full text-sm font-semibold">
                  {{ i <= 3 ? 'Sent' : 'Pending' }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div class="mt-6 grid grid-cols-2 gap-4">
          <button (click)="navigateTo('/batches/total')" class="bg-purple-600 text-white px-6 py-3 rounded-md hover:bg-purple-700">📦 View Batches</button>
          <button (click)="navigateTo('/transactions/offline-upload')" class="bg-orange-600 text-white px-6 py-3 rounded-md hover:bg-orange-700">📡 Offline Upload</button>
        </div>
      </div>
    </div>
  `
})
export class BatchUploadComponent {
  constructor(private router: Router) {}
  goBack(): void { this.router.navigate(['/eod/dashboard']); }
  navigateTo(route: string): void { this.router.navigate([route]); }
  getDate(i: number): string { return new Date(Date.now() - i * 86400000).toLocaleDateString(); }
}

