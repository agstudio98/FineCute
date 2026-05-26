import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-support-chat',
  standalone: true,
  imports: [TranslateModule, FormsModule],
  template: `
    <div class="bg-white/90 dark:bg-black/90 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[600px] border-4 border-black dark:border-white relative z-10">
      <div class="bg-black dark:bg-white p-6 text-white dark:text-black flex items-center gap-4 border-b-4 border-black dark:border-white">
        <div class="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-white shadow-lg border-2 border-white dark:border-black">
           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="w-7 h-7">
             <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
           </svg>
        </div>
        <div>
          <p class="font-black text-xl uppercase tracking-tighter italic">Centro de Soporte</p>
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 bg-green-500 rounded-full animate-ping"></span>
            <p class="text-xs font-black uppercase tracking-widest opacity-80">Agente disponible</p>
          </div>
        </div>
      </div>
      
      <div class="flex-grow p-6 overflow-y-auto space-y-6 bg-transparent">
        @for (msg of messages; track msg.id) {
          <div [class.flex-row-reverse]="msg.isUser" class="flex gap-3 items-end">
            <div [class.bg-accent]="msg.isUser" 
                 [class.text-white]="msg.isUser"
                 [class.border-accent]="msg.isUser"
                 [class.bg-black]="!msg.isUser"
                 [class.text-white]="!msg.isUser"
                 [class.dark:bg-white]="!msg.isUser"
                 [class.dark:text-black]="!msg.isUser"
                 class="px-6 py-4 rounded-2xl max-w-[85%] font-black shadow-lg border-2 border-black dark:border-white transition-all hover:scale-[1.02]">
              <p class="text-sm md:text-base leading-tight">{{msg.text}}</p>
              <p class="text-[10px] uppercase mt-2 opacity-60 tracking-widest">{{msg.time}}</p>
            </div>
          </div>
        }
      </div>

      <div class="p-6 border-t-4 border-black dark:border-white bg-black/5 dark:bg-white/5 flex gap-3">
        <input [(ngModel)]="newMessage" (keyup.enter)="sendMessage()" type="text" 
               placeholder="Escribe tu consulta aquí..." 
               class="flex-grow px-6 py-4 bg-white border-4 border-black dark:border-white rounded-full focus:outline-none focus:ring-4 focus:ring-accent font-black text-black uppercase text-xs tracking-widest shadow-inner">
        <button (click)="sendMessage()" class="p-4 bg-accent text-white rounded-full border-4 border-black dark:border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="3" stroke="currentColor" class="w-6 h-6">
             <path stroke-linecap="round" stroke-linejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
           </svg>
        </button>
      </div>
    </div>
  `
})
export class SupportChatComponent {
  messages = [
    { id: 1, text: 'Bienvenido a FineCute. ¿En qué podemos asesorarte hoy?', isUser: false, time: '10:00 AM' }
  ];
  newMessage = '';

  sendMessage() {
    if (!this.newMessage.trim()) return;
    this.messages.push({
      id: Date.now(),
      text: this.newMessage,
      isUser: true,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    this.newMessage = '';
    
    setTimeout(() => {
        this.messages.push({
            id: Date.now(),
            text: 'Recibimos tu mensaje. Un asesor especializado se pondrá en contacto contigo a la brevedad.',
            isUser: false,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        });
    }, 1200);
  }
}

@Component({
  selector: 'app-support-page',
  standalone: true,
  imports: [TranslateModule, SupportChatComponent],
  template: `
    <section class="py-12 px-4 max-w-7xl mx-auto relative z-10">
      <div class="bg-white/80 dark:bg-black/80 backdrop-blur-2xl p-8 md:p-16 rounded-[3rem] border-4 border-black dark:border-white shadow-2xl">
        <div class="mb-16">
          <h1 class="text-7xl md:text-9xl font-logo text-accent drop-shadow-sm">{{ 'SUPPORT.TITLE' | translate }}</h1>
          <div class="h-3 w-48 bg-black dark:bg-white mt-4 rounded-full"></div>
        </div>
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div class="space-y-10">
            <div>
              <h2 class="text-5xl font-logo mb-8 italic text-black dark:text-white underline decoration-accent decoration-4 underline-offset-8">{{ 'SUPPORT.HISTORY' | translate }}</h2>
              <p class="text-sm font-black uppercase tracking-[0.3em] opacity-50 mb-8">Tus gestiones anteriores</p>
            </div>
            
            <div class="space-y-8">
               @for (claim of claims; track claim.id) {
                 <div class="p-10 bg-white dark:bg-black rounded-3xl border-4 border-black dark:border-white shadow-[12px_12px_0px_0px_rgba(139,69,19,1)] dark:shadow-[12px_12px_0px_0px_rgba(255,77,77,0.5)] transition-transform hover:-translate-y-2 cursor-default">
                    <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                       <h3 class="font-black text-2xl uppercase tracking-tighter text-black dark:text-white">RECLAMO #{{claim.id}}</h3>
                       <span class="px-6 py-2 text-xs font-black rounded-full bg-black dark:bg-white text-white dark:text-black uppercase border-2 border-accent shadow-lg tracking-widest">{{claim.status}}</span>
                    </div>
                    <div class="space-y-2">
                      <p class="text-xl font-black text-accent uppercase tracking-tight">{{claim.subject}}</p>
                      <p class="text-sm font-bold opacity-60 uppercase tracking-[0.2em] text-black dark:text-white">{{claim.date}}</p>
                    </div>
                 </div>
               }
            </div>
          </div>
          
          <div class="space-y-10">
            <h2 class="text-5xl font-logo mb-8 italic text-black dark:text-white underline decoration-accent decoration-4 underline-offset-8">{{ 'SUPPORT.CHAT' | translate }}</h2>
            <app-support-chat />
          </div>
        </div>
      </div>
    </section>
  `
})
export class SupportPageComponent {
  claims = [
    { id: '10293', subject: 'Talle incorrecto blazer', status: 'En Proceso', date: '28 de Marzo, 2026' },
    { id: '10255', subject: 'Duda sobre envío regional', status: 'Finalizado', date: '20 de Marzo, 2026' }
  ];
}
