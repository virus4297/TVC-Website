import { Component, HostListener } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Amplify } from 'aws-amplify';
import outputs from '../../amplify_outputs.json';
import { NavComponent } from './layout/nav.component';
import { FooterComponent } from './layout/footer.component';

Amplify.configure(outputs);

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  imports: [RouterOutlet, NavComponent, FooterComponent],
})
export class AppComponent {
  /** Feeds the cursor position to the card under it, for the spotlight effect. */
  @HostListener('document:pointermove', ['$event'])
  onPointerMove(e: PointerEvent) {
    const card = (e.target as HTMLElement | null)?.closest?.('.card') as HTMLElement | null;
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  }
}
