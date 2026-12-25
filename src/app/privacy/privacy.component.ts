import { Component } from '@angular/core';
import { SITE, mailto } from '../site.config';

@Component({
  selector: 'app-privacy',
  standalone: true,
  templateUrl: './privacy.component.html',
  styleUrl: './privacy.component.css',
})
export class PrivacyComponent {
  site = SITE;
  contactLink = mailto('Privacy question');
}
