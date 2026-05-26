import { Component, AfterViewInit, ElementRef, ViewChild, inject, signal, effect } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ThreeBackgroundService } from './services/three-background.service';
import { ThemeService } from './services/theme.service';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { SupportButtonComponent } from './components/support/support-button.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent, SupportButtonComponent],
  template: `
    <div id="three-canvas" #threeCanvas></div>
    <div class="relative z-10 min-h-screen flex flex-col">
      <app-navbar />
      <main class="flex-grow pt-20">
        <router-outlet />
      </main>
      <app-footer />
      <app-support-button />
    </div>
  `,
  styles: [`
    #three-canvas {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 0;
    }
  `]
})
export class App implements AfterViewInit {
  @ViewChild('threeCanvas') threeCanvas!: ElementRef;
  
  private threeService = inject(ThreeBackgroundService);
  private themeService = inject(ThemeService);

  constructor() {
    effect(() => {
        const isDark = this.themeService.isDarkMode();
        // Update three.js particle color based on theme
        // Brown in light mode, Bordeaux in dark mode
        const color = isDark ? 0x800000 : 0x8b4513;
        this.threeService.updateColor(color);
    });
  }

  ngAfterViewInit() {
    this.threeService.init(this.threeCanvas.nativeElement);
  }
}
