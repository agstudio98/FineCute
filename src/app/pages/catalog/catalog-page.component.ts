import { Component, signal, computed } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { CurrencyPipe, CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-catalog-page',
  standalone: true,
  imports: [TranslateModule, CurrencyPipe, CommonModule, FormsModule],
  template: `
    <section class="py-12 relative z-10">
      <div class="max-w-7xl mx-auto px-4">
        <div class="bg-white/80 dark:bg-black/80 backdrop-blur-xl p-8 md:p-12 rounded-[3rem] border-4 border-black dark:border-white shadow-2xl text-black dark:text-white">
          
          <!-- Encabezado -->
          <div class="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
            <div>
              <h1 class="text-6xl md:text-9xl font-logo text-accent drop-shadow-sm leading-none">{{ 'CATALOG.TITLE' | translate }}</h1>
              <div class="h-3 w-48 bg-black dark:bg-white mt-4 rounded-full"></div>
            </div>
            <p class="text-xs font-black uppercase tracking-[0.5em] opacity-40">Edición Limitada 2026</p>
          </div>
          
          <!-- Filtros y Buscador -->
          <div class="max-w-7xl mx-auto py-8 flex flex-wrap items-center justify-between gap-6 mb-8">
            <div class="relative flex-grow max-w-md group">
              <input type="text" [(ngModel)]="searchTerm" (input)="resetPagination()" [placeholder]="'CATALOG.FILTER' | translate" 
                     class="w-full px-8 py-4 bg-white dark:bg-black border-4 border-black dark:border-white rounded-full focus:outline-none focus:ring-4 focus:ring-accent font-black text-black dark:text-white uppercase text-xs tracking-widest shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="3" stroke="currentColor" class="w-6 h-6 absolute right-6 top-1/2 -translate-y-1/2 text-black dark:text-white group-focus-within:text-accent transition-colors">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </div>
            
            <div class="flex gap-4 flex-wrap">
              <button (click)="setCategory('all')" [class.bg-accent]="category() === 'all'" [class.text-white]="category() === 'all'"
                      class="flex items-center gap-3 px-6 py-3 rounded-full border-4 border-black dark:border-white transition-all font-black uppercase text-xs tracking-widest shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="w-5 h-5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25a2.25 2.25 0 01-2.25 2.25h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25h-2.25a2.25 2.25 0 01-2.25-2.25v-2.25z" />
                </svg>
                Todos
              </button>
              <button (click)="setCategory('Hombre')" [class.bg-accent]="category() === 'Hombre'" [class.text-white]="category() === 'Hombre'"
                      class="flex items-center gap-3 px-6 py-3 rounded-full border-4 border-black dark:border-white bg-white dark:bg-black text-black dark:text-white transition-all font-black uppercase text-xs tracking-widest shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="w-5 h-5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                </svg>
                Hombres
              </button>
              <button (click)="setCategory('Mujer')" [class.bg-accent]="category() === 'Mujer'" [class.text-white]="category() === 'Mujer'"
                      class="flex items-center gap-3 px-6 py-3 rounded-full border-4 border-black dark:border-white bg-white dark:bg-black text-black dark:text-white transition-all font-black uppercase text-xs tracking-widest shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="w-5 h-5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Mujeres
              </button>
            </div>
          </div>

          <!-- Grid de Productos -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mt-12 text-black dark:text-white">
             @for (i of paginatedItems(); track i.id) {
               <div (click)="confirmOrder(i)" class="group cursor-pointer">
                  <div class="aspect-[3/4] bg-white dark:bg-black border-4 border-black dark:border-white rounded-3xl overflow-hidden relative shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] dark:shadow-[12px_12px_0px_0px_rgba(255,255,255,0.2)] transition-all group-hover:translate-x-2 group-hover:translate-y-2 group-hover:shadow-none">
                     <div class="absolute inset-0 flex items-center justify-center p-16 opacity-10 group-hover:opacity-30 transition-all duration-500 scale-100 group-hover:scale-110">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1" stroke="currentColor" class="w-full h-full">
                           @if (i.type === 'blazer' || i.type === 'saco') { <path d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" /> }
                           @else if (i.type === 'pantalon') { <path d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205l3 1.091m-17.318 5.69l-1.182.43M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /> }
                           @else if (i.type === 'camisa') { <path d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.25 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" /> }
                           @else { <path d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" /> }
                        </svg>
                     </div>
                     <div class="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all flex items-center justify-center">
                        <button class="opacity-0 group-hover:opacity-100 bg-black dark:bg-white text-white dark:text-black px-8 py-3 rounded-full font-black transition-all transform translate-y-4 group-hover:translate-y-0 uppercase text-xs tracking-[0.2em] border-4 border-white dark:border-black">Detalles</button>
                     </div>
                  </div>
                  <div class="mt-8 text-center">
                     <h3 class="font-black text-2xl uppercase tracking-tighter">{{i.name}}</h3>
                     <p class="text-accent font-black text-3xl">{{i.price | currency}}</p>
                  </div>
               </div>
             }
          </div>

          <!-- Paginación -->
          <div class="flex justify-center items-center gap-4 mt-20">
            <button (click)="prevPage()" [disabled]="page() === 1" 
                    class="p-4 rounded-full border-4 border-black dark:border-white disabled:opacity-20 transition-all hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="3" stroke="currentColor" class="w-6 h-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>
            <div class="flex gap-2">
              @for (p of totalPagesArray(); track p) {
                <button (click)="setPage(p)" [class.bg-accent]="page() === p" [class.text-white]="page() === p"
                        class="w-12 h-12 rounded-full border-4 border-black dark:border-white font-black transition-all hover:scale-110">
                  {{p}}
                </button>
              }
            </div>
            <button (click)="nextPage()" [disabled]="page() === totalPages()" 
                    class="p-4 rounded-full border-4 border-black dark:border-white disabled:opacity-20 transition-all hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="3" stroke="currentColor" class="w-6 h-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </div>

        </div>
      </div>
    </section>

    <!-- Modal de Confirmación (Reutilizado) -->
    @if (showDialog) {
      <div class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl">
        <div class="bg-white dark:bg-black p-12 rounded-[4rem] max-w-md w-full shadow-2xl border-[6px] border-black dark:border-white text-center text-black dark:text-white">
          <h2 class="text-5xl font-logo mb-6 text-accent italic underline decoration-black dark:decoration-white decoration-4 underline-offset-8 uppercase">{{ 'CATALOG.ORDER_CONFIRM' | translate }}</h2>
          <div class="mb-10 p-8 border-4 border-black dark:border-white rounded-[2rem] bg-black/5 dark:bg-white/5 shadow-inner">
            <p class="text-4xl font-black uppercase tracking-tighter">{{selectedItem?.name}}</p>
            <p class="text-3xl font-black text-accent mt-4">{{selectedItem?.price | currency}}</p>
          </div>
          <div class="flex flex-col gap-5">
             <button (click)="showDialog = false" class="w-full py-6 bg-black dark:bg-white text-white dark:text-black font-black rounded-full text-2xl uppercase border-4 border-black dark:border-white">Confirmar Pago</button>
             <button (click)="showDialog = false" class="w-full py-4 border-4 border-black dark:border-white font-black rounded-full uppercase text-[10px] tracking-[0.3em]">Cancelar</button>
          </div>
        </div>
      </div>
    }
  `
})
export class CatalogPageComponent {
  items = [
    { id: 1, name: 'Blazer Ejecutivo A', category: 'Mujer', price: 15900, type: 'blazer' },
    { id: 2, name: 'Pantalón Gabardina', category: 'Hombre', price: 8500, type: 'pantalon' },
    { id: 3, name: 'Camisa Oxford Blanca', category: 'Hombre', price: 6200, type: 'camisa' },
    { id: 4, name: 'Vestido Cocktail Noir', category: 'Mujer', price: 12400, type: 'vestido' },
    { id: 5, name: 'Saco Formal Slim', category: 'Hombre', price: 21000, type: 'saco' },
    { id: 6, name: 'Falda Tubo Office', category: 'Mujer', price: 7800, type: 'falda' },
    { id: 7, name: 'Corbata Seda Azul', category: 'Hombre', price: 3500, type: 'corbata' },
    { id: 8, name: 'Zapatos Oxford', category: 'Hombre', price: 18900, type: 'zapatos' },
    { id: 9, name: 'Blazer Velvet', category: 'Mujer', price: 17500, type: 'blazer' },
    { id: 10, name: 'Camisa Lino', category: 'Hombre', price: 5800, type: 'camisa' },
    { id: 11, name: 'Pantalón Chino', category: 'Hombre', price: 9200, type: 'pantalon' },
    { id: 12, name: 'Vestido Gala', category: 'Mujer', price: 25000, type: 'vestido' },
    { id: 13, name: 'Zapatos Stiletto', category: 'Mujer', price: 14500, type: 'zapatos' },
    { id: 14, name: 'Saco Tweed', category: 'Mujer', price: 19800, type: 'saco' },
    { id: 15, name: 'Camisa Formal Black', category: 'Hombre', price: 6500, type: 'camisa' },
    { id: 16, name: 'Cinturón Cuero', category: 'Hombre', price: 4200, type: 'accesorio' },
  ];

  searchTerm = '';
  category = signal('all');
  page = signal(1);
  pageSize = 8;

  filteredItems = computed(() => {
    return this.items.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesCategory = this.category() === 'all' || item.category === this.category();
      return matchesSearch && matchesCategory;
    });
  });

  paginatedItems = computed(() => {
    const start = (this.page() - 1) * this.pageSize;
    return this.filteredItems().slice(start, start + this.pageSize);
  });

  totalPages = computed(() => Math.ceil(this.filteredItems().length / this.pageSize));
  totalPagesArray = computed(() => Array.from({length: this.totalPages()}, (_, i) => i + 1));

  showDialog = false;
  selectedItem: any = null;

  setCategory(cat: string) {
    this.category.set(cat);
    this.page.set(1);
  }

  resetPagination() {
    this.page.set(1);
  }

  setPage(p: number) { this.page.set(p); window.scrollTo({top: 0, behavior: 'smooth'}); }
  prevPage() { if(this.page() > 1) this.setPage(this.page() - 1); }
  nextPage() { if(this.page() < this.totalPages()) this.setPage(this.page() + 1); }

  confirmOrder(item: any) {
    this.selectedItem = item;
    this.showDialog = true;
  }
}
