import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { NavigationEnd, ResolveEnd, Router, TitleStrategy } from '@angular/router';
import { filter, take } from 'rxjs';
import { SITE } from './site.config';

type GtagWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };

/**
 * Google Analytics 4. Does nothing until SITE.analyticsId is set, and only runs on the live domain,
 * so local and preview visits are never counted.
 *
 * Page changes inside the app are counted by GA's own "browser history events" setting (Data stream > Enhanced measurement), so keep it on.
 * Do not also send page_view from here, or every page would be counted twice.
 */
@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private document = inject(DOCUMENT);
  private router = inject(Router);
  private titles = inject(TitleStrategy);

  start(): void {
    const win = this.document.defaultView as GtagWindow | null;
    if (!win || !SITE.analyticsId || !SITE.liveHosts.includes(win.location.hostname)) return;

    // Angular sets the title after the URL changes, but GA reads it when the URL changes.
    // Setting it earlier stops page views being filed under the previous page's title.
    this.router.events
      .pipe(filter((e): e is ResolveEnd => e instanceof ResolveEnd))
      .subscribe(e => this.titles.updateTitle(e.state));

    this.router.events
      .pipe(filter(e => e instanceof NavigationEnd), take(1))
      .subscribe(() => this.load(win));
  }

  private load(win: GtagWindow): void {
    const dataLayer = (win.dataLayer = win.dataLayer ?? []);
    // gtag.js only understands the `arguments` object, not a plain array.
    const gtag = (win.gtag = function () {
      dataLayer.push(arguments);
    } as (...args: unknown[]) => void);
    gtag('js', new Date());
    gtag('config', SITE.analyticsId);

    const script = this.document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(SITE.analyticsId)}`;
    this.document.head.appendChild(script);

    // GA does not record email link clicks itself, and those are the site's only enquiry route.
    this.document.addEventListener('click', event => {
      const link = (event.target as Element | null)?.closest?.('a[href^="mailto:"]');
      if (link) gtag('event', 'contact_click');
    });
  }
}
