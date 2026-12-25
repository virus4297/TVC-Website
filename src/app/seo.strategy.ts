import { Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';

const DEFAULT_DESCRIPTION =
  'Software for glass, glazing and window businesses in Australia: Invoice Reconciliation for Xero and the workTheFlow job board. Built by a developer with three years as a glazier.';

/** Sets the page title and meta description from each route. */
@Injectable({ providedIn: 'root' })
export class SeoStrategy extends TitleStrategy {
  constructor(private title: Title, private meta: Meta) {
    super();
  }

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const title = this.buildTitle(snapshot);
    this.title.setTitle(title ? `${title} | The Viral Company` : 'Automation for glass and glazing businesses | The Viral Company');

    let route = snapshot.root;
    while (route.firstChild) route = route.firstChild;
    const description = route.data['description'] ?? DEFAULT_DESCRIPTION;
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: this.title.getTitle() });
    this.meta.updateTag({ property: 'og:description', content: description });
  }
}
