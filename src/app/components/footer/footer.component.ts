import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="mt-20 border-t-2 border-black/10 dark:border-white/10 py-16 bg-white/30 dark:bg-black/30 backdrop-blur-md relative z-10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-black dark:text-white">
        <h2 class="font-logo text-5xl mb-6 text-accent">FineCute</h2>
        <p class="max-w-xl mx-auto mb-10 text-lg font-bold leading-relaxed">
          Elegancia y distinción en cada prenda. <br>
          <span class="opacity-60 uppercase text-sm tracking-widest">Nueva Córdoba, Av. Intendencia 290</span>
        </p>
        
        <div class="flex justify-center flex-wrap gap-8 mb-12">
           <a href="#" class="font-black uppercase text-xs tracking-widest hover:text-accent transition-colors border-b-2 border-black dark:border-white pb-1">Instagram</a>
           <a href="#" class="font-black uppercase text-xs tracking-widest hover:text-accent transition-colors border-b-2 border-black dark:border-white pb-1">Facebook</a>
           <a href="#" class="font-black uppercase text-xs tracking-widest hover:text-accent transition-colors border-b-2 border-black dark:border-white pb-1">WhatsApp</a>
        </div>
        
        <div class="h-px w-20 bg-accent mx-auto mb-8"></div>
        
        <p class="text-xs font-black uppercase tracking-[0.2em] opacity-40">
          © 2026 FineCute. Desarrollado por <span class="text-accent">Ag Studio's</span>.
        </p>
      </div>
    </footer>
  `
})
export class FooterComponent {}
