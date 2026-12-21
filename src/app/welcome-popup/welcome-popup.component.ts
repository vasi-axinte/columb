import { Component } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-welcome-popup',
  standalone: true,
  imports: [NgIf],
  template: `
    <div class="overlay" *ngIf="visible" (click)="close()">
      <div class="popup" role="dialog" aria-modal="true" (click)="$event.stopPropagation()">
        <h2>Stimați utilizatori</h2>
        <p>Vă informăm că platforma www.webverificari.ro nu mai primește actualizări și urmează să fie închisă.
Începând cu mijlocul anului 2027, platforma oficială va fi <a href="https://www.atlasverificari.ro" target="_blank" rel="noopener noreferrer">www.atlasverificari.ro</a>, care va prelua activitatea și va fi menținută și dezvoltată în continuare.
Vă mulțumim pentru încrederea acordată și vă așteptăm pe noua platformă.</p>
        <button type="button" (click)="close()">OK</button>
      </div>
    </div>
  `,
  styles: [`
    .overlay {
      position: fixed; inset: 0; z-index: 1000;
      display: flex; align-items: center; justify-content: center;
      background: rgba(0, 0, 0, .6);
    }
    .popup {
      background: #fff; color: #222; text-align: center;
      padding: 24px; border-radius: 12px;
      width: 90%; max-width: 400px;
    }
    button { padding: 8px 24px; cursor: pointer; }
  `]
})
export class WelcomePopupComponent {
  visible = !sessionStorage.getItem('welcomeSeen');

  close(): void {
    this.visible = false;
    sessionStorage.setItem('welcomeSeen', '1');
  }
}
