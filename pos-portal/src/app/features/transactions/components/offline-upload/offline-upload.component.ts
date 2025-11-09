import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-offline-upload',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-gray-50 p-6">
      <div class="max-w-6xl mx-auto">
        <div class="mb-6 flex items-center justify-between">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">1304 - Offline Upload Transactions</h1>
            <p class="text-gray-600 mt-1">Monitor offline transaction uploads and synchronization</p>
          </div>
          <button (click)="goBack()" class="bg-gray-200 px-4 py-2 rounded-md hover:bg-gray-300">← Back</button>
        </div>

        <div class="bg-orange-50 border-l-4 border-orange-400 p-4 mb-6">
          <p class="text-sm text-orange-700"><strong>Offline Mode:</strong> Transactions uploaded when connection restored</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div class="bg-white rounded-lg shadow-md p-6">
            <div class="flex items-center">
              <div class="bg-orange-100 p-3 rounded-full">
                <svg class="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"></path>
                </svg>
              </div>
              <div class="ml-4">
                <p class="text-sm text-gray-600">Total Offline</p>
                <p class="text-2xl font-bold">89</p>
              </div>
            </div>
          </div>
          <div class="bg-white rounded-lg shadow-md p-6">
            <div class="flex items-center">
              <div class="bg-green-100 p-3 rounded-full">
                <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <div class="ml-4">
                <p class="text-sm text-gray-600">Synced</p>
                <p class="text-2xl font-bold text-green-600">78</p>
              </div>
            </div>
          </div>
          <div class="bg-white rounded-lg shadow-md p-6">
            <div class="flex items-center">
              <div class="bg-yellow-100 p-3 rounded-full">
                <svg class="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <div class="ml-4">
                <p class="text-sm text-gray-600">Pending Sync</p>
                <p class="text-2xl font-bold text-yellow-600">11</p>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 class="text-xl font-bold mb-4">Offline Upload Queue</h2>
          <div class="space-y-4">
            <div *ngFor="let i of [1,2,3,4,5,6]" class="border rounded-lg p-4 hover:border-orange-400 transition-colors">
              <div class="flex justify-between items-center">
                <div>
                  <p class="font-bold">Terminal {{ 5000 + i }} - Batch #{{ 8000 + i }}</p>
                  <p class="text-sm text-gray-600">{{ getDate(i) }} • {{ 15 + i * 2 }} transactions</p>
                </div>
                <div class="text-right">
                  <span [ngClass]="i <= 4 ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'" 
                        class="px-3 py-1 rounded-full text-sm font-semibold">
                    {{ i <= 4 ? 'Synced' : 'Pending' }}
                  </span>
                  <p class="text-sm text-gray-600 mt-1">{{ i <= 4 ? 'Completed' : 'In Queue' }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-md p-6">
          <h3 class="text-lg font-bold mb-4">Synchronization Information</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="border rounded-lg p-4">
              <p class="text-sm text-gray-600">Last Sync</p>
              <p class="font-bold text-lg">{{ getDate(0) }}</p>
            </div>
            <div class="border rounded-lg p-4">
              <p class="text-sm text-gray-600">Next Scheduled Sync</p>
              <p class="font-bold text-lg">In 2 hours</p>
            </div>
            <div class="border rounded-lg p-4">
              <p class="text-sm text-gray-600">Success Rate</p>
              <p class="font-bold text-lg text-green-600">87.6%</p>
            </div>
            <div class="border rounded-lg p-4">
              <p class="text-sm text-gray-600">Avg Sync Time</p>
              <p class="font-bold text-lg">2.3 min</p>
            </div>
          </div>
        </div>

        <div class="mt-6 grid grid-cols-2 gap-4">
          <button (click)="navigateTo('/transactions/batch-upload')" class="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700">📤 Batch Upload</button>
          <button (click)="navigateTo('/dashboard')" class="bg-gray-600 text-white px-6 py-3 rounded-md hover:bg-gray-700">🏠 Dashboard</button>
        </div>
      </div>
    </div>
  `
})
export class OfflineUploadComponent {
  constructor(private router: Router) {}
  goBack(): void { this.router.navigate(['/eod/dashboard']); }
  navigateTo(route: string): void { this.router.navigate([route]); }
  getDate(i: number): string { 
    const date = new Date(Date.now() - i * 86400000);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  }
}

