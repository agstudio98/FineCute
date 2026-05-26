import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  private platformId = inject(PLATFORM_ID);

  constructor(private translate: TranslateService) {
    this.translate.addLangs(['es', 'en']);
    this.translate.setDefaultLang('es');

    if (isPlatformBrowser(this.platformId)) {
      const browserLang = this.translate.getBrowserLang();
      this.translate.use(browserLang?.match(/es|en/) ? browserLang : 'es');
    } else {
      this.translate.use('es');
    }
  }

  useLanguage(lang: string) {
    this.translate.use(lang);
  }

  getCurrentLang() {
    return this.translate.currentLang || 'es';
  }
}
