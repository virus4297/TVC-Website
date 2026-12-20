import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { RevealDirective } from '../motion/reveal.directive';
import { SITE, mailto } from '../site.config';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterModule, RevealDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
})
export class AboutComponent {
  site = SITE;
  contactLink = mailto('Hello from the website');
}
