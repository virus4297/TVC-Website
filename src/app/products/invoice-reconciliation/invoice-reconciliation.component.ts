import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { RevealDirective } from '../../motion/reveal.directive';

@Component({
  selector: 'app-invoice-reconciliation',
  standalone: true,
  imports: [RouterModule, RevealDirective],
  templateUrl: './invoice-reconciliation.component.html',
  styleUrls: ['../product.css', './invoice-reconciliation.component.css'],
})
export class InvoiceReconciliationComponent {
}
