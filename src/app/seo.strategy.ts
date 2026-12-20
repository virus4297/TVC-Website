import { Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';

const DEFAULT_DESCRIPTION =
  'The Viral Company builds automation for trade and small businesses: Invoice Reconciliation for Xero and the workTheFlow job board.';

/** Sets the page title and meta description from each route. */
@Injectable({ providedIn: 'root' })
export class SeoStrategy extends TitleStrategy {
  constructor(private title: Title, private meta: Meta) {
    super();
  }

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const title = this.buildTitle(snapshot);
    this.title.setTitle(title ? `${title} | The Viral Company` : 'The Viral Company | Automation for trade and small business');

    let route = snapshot.root;
    while (route.firstChild) route = route.firstChild;
    const description = route.data['description'] ?? DEFAULT_DESCRIPTION;
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: this.title.getTitle() });
    this.meta.updateTag({ property: 'og:description', content: description });
  }
}
