import { Component, HostListener } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SITE, mailto } from '../site.config';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css',
})
export class NavComponent {
  site = SITE;
  demoLink = mailto('Product demo');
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
