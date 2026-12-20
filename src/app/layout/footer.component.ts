import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SITE } from '../site.config';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  site = SITE;
  year = new Date().getFullYear();
}
