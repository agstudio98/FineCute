import { Component, inject } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { ThemeService } from '../../services/theme.service';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-home-main',
  standalone: true,
  imports: [TranslateModule],
  template: `
    <section class="min-h-screen flex flex-col items-center justify-center text-center px-4 relative">
      <div class="p-8 md:p-16 rounded-3xl bg-white/30 dark:bg-black/40 backdrop-blur-md border border-white/20 shadow-2xl max-w-4xl mx-auto animate-fade-in">
        <h1 class="text-7xl md:text-9xl font-logo text-accent mb-6 drop-shadow-xl">FineCute</h1>
        <p class="text-2xl md:text-4xl font-light opacity-90 leading-tight">
          {{ 'HOME.SLOGAN' | translate }}
        </p>
        <div class="mt-10 flex justify-center gap-4">
          <button class="px-8 py-4 bg-accent text-white rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-lg">Descubrir Colección</button>
        </div>
      </div>
      <div class="absolute bottom-10 animate-bounce text-accent">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-10 h-10">
          <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </div>
    </section>
  `,
  styles: [`
    @keyframes fade-in {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in { animation: fade-in 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
  `]
})
export class HomeMainComponent {}

@Component({
  selector: 'app-home-who',
  standalone: true,
  imports: [TranslateModule],
  template: `
    <section class="py-32 relative">
      <div class="max-w-5xl mx-auto px-4">
        <div class="bg-white/40 dark:bg-black/50 backdrop-blur-lg rounded-3xl p-10 md:p-16 border border-white/20 shadow-xl text-center">
          <h2 class="text-5xl md:text-6xl font-logo mb-10 text-accent">{{ 'HOME.WHO_ARE_WE' | translate }}</h2>
          <p class="text-xl md:text-2xl font-light leading-relaxed opacity-90">
            Nacidos en el corazón de Nueva Córdoba, redefinimos la elegancia contemporánea. 
            Nos especializamos en indumentaria formal y de trabajo, fusionando cortes clásicos con un minimalismo absoluto. 
            Diseñamos para quienes entienden que la verdadera distinción reside en los detalles y la sobriedad.
          </p>
        </div>
      </div>
    </section>
  `
})
export class HomeWhoComponent {}

@Component({
  selector: 'app-home-slogans',
  standalone: true,
  template: `
    <section class="py-12 bg-accent text-white overflow-hidden shadow-2xl relative z-10">
      <div class="flex space-x-16 animate-scroll whitespace-nowrap text-3xl font-light uppercase tracking-widest text-white">
        <span class="text-white">Diseño Refinado</span>
        <span class="text-white">•</span>
        <span class="text-white">Elegancia Atemporal</span>
        <span class="text-white">•</span>
        <span class="text-white">Calidad Excepcional</span>
        <span class="text-white">•</span>
        <span class="text-white">Minimalismo Puro</span>
        <span class="text-white">•</span>
        <span class="text-white">Diseño Refinado</span>
        <span class="text-white">•</span>
        <span class="text-white">Elegancia Atemporal</span>
      </div>
    </section>
  `,
  styles: [`
    @keyframes scroll {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }
    .animate-scroll { animation: scroll 20s linear infinite; }
  `]
})
export class HomeSlogansComponent {}

@Component({
  selector: 'app-home-top',
  standalone: true,
  imports: [TranslateModule, CurrencyPipe],
  template: `
    <section class="py-32 relative z-10">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center mb-16 bg-white/30 dark:bg-black/30 backdrop-blur-sm p-8 rounded-3xl inline-block mx-auto border border-white/10">
           <h2 class="text-5xl md:text-6xl font-logo text-accent">{{ 'HOME.PROMO' | translate }}</h2>
           <p class="text-xl mt-4 font-light opacity-80 text-black dark:text-white uppercase tracking-widest">Piezas icónicas en promoción</p>
        </div>
        
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
           @for (i of promoItems; track i.id) {
             <div (click)="confirmOrder(i)" class="group cursor-pointer">
                <div class="aspect-[3/4] bg-white dark:bg-black border-4 border-black dark:border-white rounded-2xl overflow-hidden relative shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] dark:shadow-[12px_12px_0px_0px_rgba(255,255,255,0.3)] transition-all group-hover:translate-x-1 group-hover:translate-y-1 group-hover:shadow-none">
                   
                   <div class="absolute inset-0 flex items-center justify-center p-12 opacity-10 group-hover:opacity-20 transition-opacity">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1" stroke="currentColor" class="w-full h-full text-black dark:text-white">
                           @if (i.type === 'blazer' || i.type === 'saco') {
                              <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                           } @else if (i.type === 'pantalon') {
                              <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205l3 1.091m-17.318 5.69l-1.182.43M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                           } @else if (i.type === 'camisa') {
                              <path stroke-linecap="round" stroke-linejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.25 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
                           } @else if (i.type === 'vestido' || i.type === 'falda') {
                              <path stroke-linecap="round" stroke-linejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 01-1.622-3.395m3.459 3.044c.927.38 1.897.639 2.904.775m-6.225-3.132a15.903 15.903 0 013.046-3.457m0 0a15.998 15.998 0 013.388 1.62m-5.043-.025a15.994 15.994 0 01-1.622-3.395m0 0a15.903 15.903 0 013.046-3.457" />
                           } @else if (i.type === 'corbata') {
                              <path stroke-linecap="round" stroke-linejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.25 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
                           } @else if (i.type === 'zapatos') {
                              <path stroke-linecap="round" stroke-linejoin="round" d="M21 7.5l-2.25-1.313M21 7.5v2.25m0-2.25l-2.25 1.313M3 7.5l2.25-1.313M3 7.5v2.25m0-2.25l2.25 1.313m0 0l2.25 1.313m0 0v2.25m0-2.25l2.25-1.313m0 0l2.25 1.313m0 0v2.25m0-2.25l2.25-1.313M3 16.5l2.25-1.313M3 16.5v2.25m0-2.25l2.25 1.313m0 0l2.25 1.313m0 0v2.25m0-2.25l2.25-1.313m0 0l2.25 1.313m0 0v2.25m0-2.25l2.25-1.313M21 16.5l-2.25-1.313M21 16.5v2.25m0-2.25l-2.25 1.313m0 0l-2.25 1.313m0 0v2.25m0-2.25l-2.25-1.313m0 0l-2.25 1.313m0 0v2.25m0-2.25l-2.25-1.313" />
                           }
                        </svg>
                   </div>

                   <div class="absolute inset-0 bg-accent/0 group-hover:bg-accent/10 transition-all flex items-center justify-center">
                        <button class="opacity-0 group-hover:opacity-100 bg-black dark:bg-white text-white dark:text-black px-8 py-3 rounded-full font-black transition-all transform translate-y-4 group-hover:translate-y-0 uppercase text-sm tracking-widest border-2 border-white dark:border-black shadow-2xl">
                          Confirmar Pedido
                        </button>
                   </div>
                </div>
                <div class="mt-8 text-center space-y-2">
                   <h3 class="text-2xl font-black uppercase tracking-tighter text-black dark:text-white">{{i.name}}</h3>
                   <p class="text-accent font-black text-3xl">{{i.price | currency}}</p>
                </div>
             </div>
           }
        </div>
      </div>
    </section>

    @if (showDialog) {
      <div class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl">
        <div class="bg-white dark:bg-black p-12 rounded-[3rem] max-w-md w-full shadow-2xl border-8 border-black dark:border-white text-center">
          <h2 class="text-6xl font-logo mb-8 text-accent italic underline decoration-black dark:decoration-white decoration-4 underline-offset-8">{{ 'CATALOG.ORDER_CONFIRM' | translate }}</h2>
          
          <div class="mb-10 p-8 border-4 border-black dark:border-white rounded-3xl bg-black/5 dark:bg-white/5 shadow-inner text-black dark:text-white">
            <p class="text-xs font-black uppercase tracking-[0.4em] opacity-50 mb-4">Artículo de Promoción</p>
            <p class="text-4xl font-black uppercase tracking-tighter mb-4">{{selectedItem?.name}}</p>
            <div class="h-1 w-12 bg-accent mx-auto mb-4"></div>
            <p class="text-3xl font-black text-accent">{{selectedItem?.price | currency}}</p>
          </div>

          <div class="flex flex-col gap-5">
             <button (click)="showDialog = false" class="w-full py-6 bg-black dark:bg-white text-white dark:text-black font-black rounded-full text-2xl shadow-[0px_10px_30px_rgba(0,0,0,0.3)] hover:scale-105 transition-transform uppercase tracking-tighter border-4 border-black dark:border-white">
               Finalizar Compra
             </button>
             <button (click)="showDialog = false" class="w-full py-4 border-4 border-black dark:border-white font-black rounded-full uppercase text-xs text-black dark:text-white hover:bg-accent hover:text-white hover:border-accent transition-all tracking-[0.2em]">
               Seguir Buscando
             </button>
          </div>
        </div>
      </div>
    }
  `
})
export class HomeTopComponent {
  promoItems = [
    { id: 1, name: 'Blazer Ejecutivo', category: 'Mujer', price: 15900, type: 'blazer' },
    { id: 2, name: 'Pantalón Gabardina', category: 'Hombre', price: 8500, type: 'pantalon' },
    { id: 3, name: 'Camisa Oxford', category: 'Hombre', price: 6200, type: 'camisa' },
    { id: 4, name: 'Vestido Cocktail', category: 'Mujer', price: 12400, type: 'vestido' },
    { id: 5, name: 'Saco Formal', category: 'Hombre', price: 21000, type: 'saco' },
    { id: 6, name: 'Falda Tubo', category: 'Mujer', price: 7800, type: 'falda' },
  ];

  showDialog = false;
  selectedItem: any = null;

  confirmOrder(item: any) {
    this.selectedItem = item;
    this.showDialog = true;
  }
}

@Component({
  selector: 'app-home-pays',
  standalone: true,
  imports: [TranslateModule],
  template: `
    <section class="py-32 relative z-10">
      <div class="max-w-5xl mx-auto px-4">
        <div class="bg-white/40 dark:bg-black/50 backdrop-blur-lg rounded-3xl p-12 border-4 border-black dark:border-white shadow-2xl text-center">
          <h2 class="text-4xl md:text-6xl font-logo mb-12 text-accent">{{ 'HOME.PAYS' | translate }}</h2>
          <div class="flex flex-col md:flex-row justify-center items-center gap-10">
             <div class="p-10 border-4 border-black dark:border-white bg-white dark:bg-black rounded-[2rem] w-full md:w-72 transition-all hover:scale-105 shadow-[15px_15px_0px_0px_rgba(0,0,0,1)] dark:shadow-[15px_15px_0px_0px_rgba(255,255,255,0.2)] flex flex-col items-center">
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-20 h-20 mb-6 text-accent">
                 <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
               </svg>
               <h4 class="text-2xl font-black uppercase tracking-tighter mb-4 text-black dark:text-white">Tarjetas</h4>
               <p class="text-sm font-black text-white bg-black dark:bg-white dark:text-black px-6 py-2 rounded-full uppercase tracking-widest">3 Cuotas S/I</p>
             </div>
             <div class="p-10 border-4 border-black dark:border-white bg-white dark:bg-black rounded-[2rem] w-full md:w-72 transition-all hover:scale-105 shadow-[15px_15px_0px_0px_rgba(0,0,0,1)] dark:shadow-[15px_15px_0px_0px_rgba(255,255,255,0.2)] flex flex-col items-center">
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-20 h-20 mb-6 text-accent">
                 <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
               </svg>
               <h4 class="text-2xl font-black uppercase tracking-tighter mb-4 text-black dark:text-white">Efectivo</h4>
               <p class="text-sm font-black text-white bg-accent px-6 py-2 rounded-full uppercase tracking-widest shadow-lg">15% OFF</p>
             </div>
             <div class="p-10 border-4 border-black dark:border-white bg-white dark:bg-black rounded-[2rem] w-full md:w-72 transition-all hover:scale-105 shadow-[15px_15px_0px_0px_rgba(0,0,0,1)] dark:shadow-[15px_15px_0px_0px_rgba(255,255,255,0.2)] flex flex-col items-center">
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-20 h-20 mb-6 text-accent">
                 <path stroke-linecap="round" stroke-linejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
               </svg>
               <h4 class="text-2xl font-black uppercase tracking-tighter mb-4 text-black dark:text-white">Transferencia</h4>
               <p class="text-sm font-black text-white bg-black dark:bg-white dark:text-black px-6 py-2 rounded-full uppercase tracking-widest">10% OFF</p>
             </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class HomePaysComponent {}

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    HomeMainComponent, 
    HomeWhoComponent, 
    HomeSlogansComponent, 
    HomeTopComponent, 
    HomePaysComponent
  ],
  template: `
    <div class="space-y-12 pb-20">
      <app-home-main />
      <app-home-who />
      <app-home-slogans />
      <app-home-top />
      <app-home-pays />
    </div>
  `
})
export class HomePageComponent {}
