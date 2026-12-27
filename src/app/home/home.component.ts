import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { mailto } from '../site.config';
import { RevealDirective } from '../motion/reveal.directive';

interface FeedLine { t: string; html: string; pill?: string; kind?: 'ok' | 'warn' | 'bad'; done?: boolean; }

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule, RevealDirective],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit, OnDestroy {
  demoLink = mailto('Product demo');

  // Example overnight run (made-up invoices) that types itself out on a loop.
  feed: FeedLine[] = [
    { t: '04:00:02', html: 'Scanned inbox: <b>6 new supplier invoices</b>' },
    { t: '04:00:09', html: 'INV 10482 &rarr; <b>PO-1193</b> &middot; $66.83', pill: 'matched', kind: 'ok' },
    { t: '04:00:14', html: 'INV 5521 &rarr; <b>PO-1232</b> (from email subject)', pill: 'matched', kind: 'ok' },
    { t: '04:00:16', html: 'INV 77310: charged <b>1.44m²</b>, glass is <b>1.08m²</b>', pill: 'wrong m²', kind: 'bad' },
    { t: '04:00:18', html: 'INV 9024: 6.38mm Clear Lam is <b>12% above</b> last time', pill: 'price rise', kind: 'warn' },
    { t: '04:00:20', html: 'INV 10477: already sent last week', pill: 'duplicate', kind: 'warn' },
    { t: '04:00:22', html: '<b>3 ready to approve</b> &middot; 2 need a look &middot; email sent', done: true },
  ];
  shown = this.feed.length;
  private timer?: ReturnType<typeof setTimeout>;

  ngOnInit() {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    this.shown = 0;
    this.step();
  }

  private step() {
    if (this.shown < this.feed.length) {
      this.shown++;
      this.timer = setTimeout(() => this.step(), this.shown === 1 ? 500 : 750);
    } else {
      this.timer = setTimeout(() => { this.shown = 0; this.step(); }, 4500);
    }
  }

  ngOnDestroy() {
    clearTimeout(this.timer);
  }
}
