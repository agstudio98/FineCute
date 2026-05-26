import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-user-page',
  standalone: true,
  imports: [TranslateModule],
  template: `
    <section class="min-h-[80vh] flex items-center justify-center px-4 py-12 relative z-10">
      <div class="bg-white/80 dark:bg-black/80 backdrop-blur-2xl p-8 md:p-12 rounded-[3rem] shadow-2xl max-w-md w-full border-4 border-black dark:border-white text-black dark:text-white">
        <h1 class="text-6xl font-logo text-center mb-4 text-accent italic drop-shadow-sm">FineCute</h1>
        <p class="text-center text-xs font-black uppercase tracking-[0.4em] opacity-60 mb-10">Acceso Exclusivo</p>
        
        <div class="space-y-8">
          <div class="space-y-3">
            <label class="block text-xs font-black uppercase tracking-widest ml-4">Correo Electrónico</label>
            <input type="email" 
                   class="w-full px-8 py-4 bg-white rounded-full border-4 border-black dark:border-white focus:outline-none focus:ring-4 focus:ring-accent font-black text-black placeholder:opacity-30 shadow-inner"
                   placeholder="tu@email.com">
          </div>
          <div class="space-y-3">
            <label class="block text-xs font-black uppercase tracking-widest ml-4">Contraseña</label>
            <input type="password" 
                   class="w-full px-8 py-4 bg-white rounded-full border-4 border-black dark:border-white focus:outline-none focus:ring-4 focus:ring-accent font-black text-black placeholder:opacity-30 shadow-inner"
                   placeholder="••••••••">
          </div>
          
          <button (click)="showAlert()" 
                  class="w-full py-5 bg-black dark:bg-white text-white dark:text-black font-black rounded-full shadow-[8px_8px_0px_0px_rgba(139,69,19,1)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all uppercase tracking-tighter text-xl border-2 border-black dark:border-white">
            Iniciar Sesión
          </button>
          
          <div class="relative flex items-center py-4">
            <div class="flex-grow border-t-2 border-black/20 dark:border-white/20"></div>
            <span class="flex-shrink mx-6 text-[10px] font-black uppercase tracking-[0.2em] opacity-40">O continuar con</span>
            <div class="flex-grow border-t-2 border-black/20 dark:border-white/20"></div>
          </div>
          
          <button (click)="showAlert()" 
                  class="w-full py-4 bg-white dark:bg-black text-black dark:text-white border-4 border-black dark:border-white font-black rounded-full shadow-lg flex items-center justify-center gap-4 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all uppercase text-xs tracking-widest group">
            <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" 
                 class="w-6 h-6 grayscale brightness-0 dark:invert transition-all group-hover:invert dark:group-hover:invert-0" 
                 alt="Google">
            Google Account
          </button>
        </div>
        
        <p class="mt-10 text-center text-xs font-bold uppercase tracking-widest">
          ¿No tienes una cuenta? <br>
          <a href="#" (click)="$event.preventDefault(); showAlert()" class="text-accent font-black underline underline-offset-4 decoration-2">Crea una ahora</a>
        </p>
      </div>
    </section>

    @if (showMaintenanceAlert) {
      <div class="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl">
        <div class="bg-white dark:bg-black p-12 rounded-[3rem] max-w-sm w-full shadow-2xl border-8 border-accent text-center text-black dark:text-white">
          <div class="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl border-4 border-black dark:border-white">
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="w-10 h-10 text-white">
               <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
             </svg>
          </div>
          <h2 class="text-4xl font-logo mb-4 text-accent italic underline decoration-black dark:decoration-white decoration-2 underline-offset-8 uppercase">Error de Conexión</h2>
          <p class="mb-10 text-sm font-black uppercase tracking-widest leading-relaxed opacity-80">El sistema de autenticación se encuentra en mantenimiento técnico.</p>
          <button (click)="showMaintenanceAlert = false" 
                  class="w-full py-5 bg-black dark:bg-white text-white dark:text-black font-black rounded-full text-lg shadow-xl hover:scale-105 transition-transform uppercase tracking-widest border-2 border-black dark:border-white">
            Entendido
          </button>
        </div>
      </div>
    }
  `
})
export class UserPageComponent {
  showMaintenanceAlert = false;

  showAlert() {
    this.showMaintenanceAlert = true;
  }
}
