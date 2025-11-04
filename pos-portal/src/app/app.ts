import { Component, OnInit, HostListener } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';
import { TranslateService, TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    TranslateModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  title = 'POS Portal';
  showLayout = true;
  showLanguageDropdown = false;
  currentLanguage = 'en';

  constructor(
    private router: Router,
    private translate: TranslateService
  ) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        // Hide layout on landing page
        this.showLayout = event.url !== '/';
      });
  }

  ngOnInit(): void {
    // Set up supported languages
    this.translate.addLangs(['en', 'fr']);
    
    // Get stored language preference or use default
    const savedLang = localStorage.getItem('language') || 'en';
    this.currentLanguage = savedLang;
    
    // Set the default language
    this.translate.setDefaultLang('en');
    
    // Use the saved or default language
    this.translate.use(savedLang);
  }

  toggleLanguageDropdown(): void {
    this.showLanguageDropdown = !this.showLanguageDropdown;
  }

  changeLanguage(lang: string): void {
    this.currentLanguage = lang;
    this.translate.use(lang);
    localStorage.setItem('language', lang);
    this.showLanguageDropdown = false;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    const clickedInside = target.closest('.relative');
    if (!clickedInside && this.showLanguageDropdown) {
      this.showLanguageDropdown = false;
    }
  }
}
