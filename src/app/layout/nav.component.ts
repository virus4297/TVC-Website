import { Component, HostListener, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SITE } from '../site.config';
import { ThemeService } from '../theme.service';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css',
})
export class NavComponent {
  site = SITE;
  theme = inject(ThemeService);
  open = false;
  scrolled = false;

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled = window.scrollY > 8;
  }

  close() {
    this.open = false;
  }
}
