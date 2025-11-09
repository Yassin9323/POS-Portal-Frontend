import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import {
  LucideAngularModule,
  Clock,
  TrendingUp,
  Activity,
  Shield,
  Workflow,
  Database,
  ArrowRight
} from 'lucide-angular';

interface Feature {
  id: string;
  title: string;
  description: string;
  icon: any;
  route: string;
  colorFrom: string;
  colorTo: string;
  gradientBg: string;
  available: boolean;
  comingSoon?: boolean;
}

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, TranslateModule],
  template: `
    <div class="min-h-screen w-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-auto">
      <!-- Animated Background Grid -->
      <div class="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]"></div>
      
      <!-- Animated Gradient Orbs -->
      <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-pulse"></div>
      <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse delay-700"></div>
      <div class="absolute top-1/2 left-1/2 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>

      <!-- Content Container -->
      <div class="relative z-10 min-h-screen flex flex-col items-center justify-center p-8">
        
        <!-- Header Section -->
        <div class="text-center mb-16 animate-fadeInUp">
          <!-- Paysky Logo/Icon -->
          <div class="mb-8 flex justify-center animate-scaleIn">
            <div class="relative z-20">
              <div class="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 blur-2xl opacity-50 rounded-full"></div>
              <div class="relative z-20 bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-3xl border border-slate-700 shadow-2xl">
                <!-- Paysky Icon - SVG Chevrons -->
                <svg class="w-24 h-24 relative z-20" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 60 L60 100 L20 140" stroke="white" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M70 60 L110 100 L70 140" stroke="white" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M120 60 L160 100 L120 140" stroke="white" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
            </div>
          </div>

          <!-- Title -->
          <h1 class="text-7xl font-bold mb-4 bg-gradient-to-r from-white via-cyan-200 to-blue-400 bg-clip-text text-transparent animate-fadeIn">
            {{ 'landing.title' | translate }}
          </h1>

          <!-- Subtitle -->
          <p class="text-2xl text-slate-400 font-light tracking-wide animate-fadeIn delay-300">
            {{ 'landing.subtitle' | translate }}
          </p>

          <!-- Paysky Branding -->
          <div class="mt-6 flex flex-col items-center gap-3 animate-fadeIn delay-500 relative z-20">
            <div class="flex items-center gap-2 text-slate-400">
              <span class="text-sm font-light">{{ 'landing.poweredBy' | translate }}</span>
              <div class="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-lg border border-white/10 backdrop-blur-sm">
                <!-- Paysky Mini Icon - SVG -->
                <svg class="w-5 h-5" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 60 L60 100 L20 140" stroke="white" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M70 60 L110 100 L70 140" stroke="white" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M120 60 L160 100 L120 140" stroke="white" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <span class="text-white font-bold text-lg tracking-tight">Paysky</span>
              </div>
            </div>
            <p class="text-sm text-slate-500 font-light italic">
              Democratizing Financial Services
            </p>
          </div>
        </div>

        <!-- Features Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl w-full animate-fadeInUp delay-700">
          @for (feature of features; track feature.id; let i = $index) {
            <div 
              class="relative group overflow-hidden border border-slate-700/50 bg-slate-900/50 backdrop-blur-xl rounded-lg transition-all duration-500 animate-fadeInUp"
              [class.cursor-pointer]="feature.available"
              [class.hover:border-cyan-500/50]="feature.available"
              [class.hover:shadow-2xl]="feature.available"
              [class.hover:shadow-cyan-500/20]="feature.available"
              [class.hover:-translate-y-2]="feature.available"
              [class.cursor-not-allowed]="!feature.available"
              [class.opacity-60]="!feature.available"
              [style.animation-delay]="(0.7 + i * 0.1) + 's'"
              (mouseenter)="hoveredFeature.set(feature.id)"
              (mouseleave)="hoveredFeature.set(null)"
              (click)="handleFeatureClick(feature)"
            >
              <!-- Background Gradient Effect -->
              <div 
                class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                [ngClass]="feature.gradientBg"
              ></div>

              <!-- Coming Soon Badge -->
              @if (feature.comingSoon) {
                <div class="absolute top-4 right-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg z-10">
                  {{ 'landing.comingSoon' | translate }}
                </div>
              }

              <!-- Content -->
              <div class="relative p-8">
                <!-- Icon -->
                <div 
                  class="mb-6 inline-flex p-4 rounded-2xl transition-transform duration-500"
                  [class.scale-110]="hoveredFeature() === feature.id && feature.available"
                  [ngClass]="feature.gradientBg"
                >
                  <lucide-icon 
                    [img]="feature.icon" 
                    class="w-8 h-8"
                    [ngClass]="'bg-gradient-to-r from-' + feature.colorFrom + ' to-' + feature.colorTo + ' bg-clip-text text-transparent'"
                  ></lucide-icon>
                </div>

                <!-- Title -->
                <h3 class="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors duration-300">
                  {{ feature.title }}
                </h3>

                <!-- Description -->
                <p class="text-slate-400 text-sm leading-relaxed mb-6">
                  {{ feature.description }}
                </p>

                <!-- Action Button -->
                @if (feature.available) {
                  <div 
                    class="flex items-center gap-2 text-cyan-400 font-medium transition-transform duration-300"
                    [class.translate-x-1]="hoveredFeature() === feature.id"
                  >
                    <span>Launch</span>
                    <lucide-icon [img]="ArrowRightIcon" class="w-5 h-5"></lucide-icon>
                  </div>
                }
              </div>

              <!-- Hover Border Effect -->
              <div 
                class="absolute inset-0 border-2 border-transparent rounded-lg transition-all duration-500 pointer-events-none"
                [class.opacity-20]="hoveredFeature() === feature.id && feature.available"
                [ngStyle]="hoveredFeature() === feature.id && feature.available ? {
                  'background': 'linear-gradient(to right, var(--tw-gradient-stops))',
                  '--tw-gradient-from': feature.colorFrom,
                  '--tw-gradient-to': feature.colorTo
                } : {}"
              ></div>
            </div>
          }
        </div>

        <!-- Footer -->
        <div class="mt-16 text-center space-y-4 animate-fadeIn delay-1000 relative z-20">
          <!-- Paysky Footer Branding -->
          <div class="flex items-center justify-center gap-3 mb-4">
            <div class="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-slate-800/50 to-slate-900/50 rounded-xl border border-slate-700/50 backdrop-blur-sm">
              <!-- Paysky Icon - SVG -->
              <svg class="w-7 h-7" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 60 L60 100 L20 140" stroke="white" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M70 60 L110 100 L70 140" stroke="white" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M120 60 L160 100 L120 140" stroke="white" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <div class="text-left">
                <div class="text-white font-bold text-xl tracking-tight">Paysky</div>
                <div class="text-slate-400 text-xs">Democratizing Financial Services</div>
              </div>
            </div>
          </div>
          <p class="text-slate-500 text-sm">
            © 2025 Paysky. All rights reserved. | POS Portal v2.0.0
          </p>
        </div>
      </div>

      <!-- Floating Particles Animation -->
      <div class="absolute inset-0 overflow-hidden pointer-events-none">
        @for (particle of particles; track particle.id) {
          <div 
            class="absolute w-1 h-1 bg-cyan-400/30 rounded-full animate-float"
            [style.left]="particle.x + 'px'"
            [style.top]="particle.y + 'px'"
            [style.animation-duration]="particle.duration + 's'"
            [style.animation-delay]="particle.delay + 's'"
          ></div>
        }
      </div>
    </div>
  `,
  styles: [`
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(50px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }

    @keyframes scaleIn {
      from {
        transform: scale(0);
      }
      to {
        transform: scale(1);
      }
    }

    @keyframes float {
      0%, 100% {
        transform: translateY(0);
        opacity: 0;
      }
      50% {
        opacity: 1;
      }
      100% {
        transform: translateY(-100vh);
        opacity: 0;
      }
    }

    .animate-fadeInUp {
      animation: fadeInUp 0.8s ease-out forwards;
    }

    .animate-fadeIn {
      animation: fadeIn 0.8s ease-out forwards;
    }

    .animate-scaleIn {
      animation: scaleIn 0.5s ease-out forwards;
      animation-delay: 0.2s;
      opacity: 0;
      animation-fill-mode: forwards;
    }

    .animate-float {
      animation: float linear infinite;
    }

    .delay-300 {
      animation-delay: 0.3s;
      opacity: 0;
      animation-fill-mode: forwards;
    }

    .delay-500 {
      animation-delay: 0.5s;
      opacity: 0;
      animation-fill-mode: forwards;
    }

    .delay-700 {
      animation-delay: 0.7s;
      opacity: 0;
      animation-fill-mode: forwards;
    }

    .delay-1000 {
      animation-delay: 1s;
      opacity: 0;
      animation-fill-mode: forwards;
    }

    /* Pulse animation delays */
    @keyframes pulse {
      0%, 100% {
        opacity: 1;
      }
      50% {
        opacity: 0.5;
      }
    }

    .animate-pulse {
      animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }

    .delay-700 {
      animation-delay: 0.7s;
    }

    .delay-1000 {
      animation-delay: 1s;
    }
  `]
})
export class LandingComponent {
  hoveredFeature = signal<string | null>(null);
  ArrowRightIcon = ArrowRight;

  features: Feature[] = [
    {
      id: 'eod',
      title: 'EOD Engine',
      description: 'End-of-Day batch processing & reconciliation system',
      icon: Clock,
      route: '/eod/dashboard',
      colorFrom: 'blue-500',
      colorTo: 'cyan-500',
      gradientBg: 'bg-gradient-to-br from-blue-500/10 to-cyan-500/10',
      available: true,
    },
    {
      id: 'analytics',
      title: 'Analytics Hub',
      description: 'Transaction analytics & insights dashboard',
      icon: TrendingUp,
      route: '/analytics',
      colorFrom: 'purple-500',
      colorTo: 'pink-500',
      gradientBg: 'bg-gradient-to-br from-purple-500/10 to-pink-500/10',
      available: false,
      comingSoon: true,
    },
    {
      id: 'monitoring',
      title: 'System Monitor',
      description: 'Live system health & performance monitoring',
      icon: Activity,
      route: '/monitoring',
      colorFrom: 'green-500',
      colorTo: 'emerald-500',
      gradientBg: 'bg-gradient-to-br from-green-500/10 to-emerald-500/10',
      available: false,
      comingSoon: true,
    },
    {
      id: 'security',
      title: 'Security Center',
      description: 'Access control, audit logs & compliance',
      icon: Shield,
      route: '/security',
      colorFrom: 'orange-500',
      colorTo: 'red-500',
      gradientBg: 'bg-gradient-to-br from-orange-500/10 to-red-500/10',
      available: false,
      comingSoon: true,
    },
    {
      id: 'integration',
      title: 'Integration Hub',
      description: 'API management & third-party integrations',
      icon: Workflow,
      route: '/integration',
      colorFrom: 'indigo-500',
      colorTo: 'blue-500',
      gradientBg: 'bg-gradient-to-br from-indigo-500/10 to-blue-500/10',
      available: false,
      comingSoon: true,
    },
    {
      id: 'database',
      title: 'Data Management',
      description: 'Database operations & backup management',
      icon: Database,
      route: '/database',
      colorFrom: 'teal-500',
      colorTo: 'cyan-500',
      gradientBg: 'bg-gradient-to-br from-teal-500/10 to-cyan-500/10',
      available: false,
      comingSoon: true,
    },
  ];

  particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1920),
    y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1080),
    duration: Math.random() * 10 + 10,
    delay: Math.random() * 5,
  }));

  constructor(private router: Router) {}

  handleFeatureClick(feature: Feature): void {
    if (feature.available) {
      this.router.navigate([feature.route]);
    }
  }
}

