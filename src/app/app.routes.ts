import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./home/home.component').then(m => m.HomeComponent),
  },
  {
    path: 'invoice-reconciliation',
    title: 'Invoice Reconciliation for Xero',
    data: { description: 'Glass supplier invoices read from your inbox, matched to Xero purchase orders and checked for wrong m², price rises and duplicates. Nothing is written to Xero until you approve.' },
    loadComponent: () => import('./products/invoice-reconciliation/invoice-reconciliation.component').then(m => m.InvoiceReconciliationComponent),
  },
  {
    path: 'hublink',
    title: 'HubLink: run your glass business from your phone',
    data: { description: 'Jobs, crew, customer texts and invoices on your phone. Built in Melbourne by a glazier who still works in the industry.' },
    loadComponent: () => import('./products/work-the-flow/work-the-flow.component').then(m => m.WorkTheFlowComponent),
  },
  // Old addresses from before the rename to HubLink.
  { path: 'workTheFlow', redirectTo: 'hublink' },
  { path: 'workflow', redirectTo: 'hublink' },
  {
    path: 'book-a-demo',
    title: 'Book a demo',
    data: { description: 'Book a free 30-minute demo of Invoice Reconciliation for Xero or HubLink.' },
    loadComponent: () => import('./book-demo/book-demo.component').then(m => m.BookDemoComponent),
  },
  {
    path: 'about',
    title: 'About',
    data: { description: 'The Viral Company is a Melbourne software business building automation for glass and glazing businesses, run by a glazier and developer who still works in the industry.' },
    loadComponent: () => import('./about/about.component').then(m => m.AboutComponent),
  },
  { path: 'developer', redirectTo: 'about' },
  {
    path: 'letslearnscratch',
    title: "Let's Learn Scratch",
    data: { description: "Let's Learn Scratch: coding for kids with The Viral Company." },
    loadComponent: () => import('./letslearnscratch/letslearnscratch.component').then(m => m.LetslearnscratchComponent),
  },
  {
    path: 'digital-marketing',
    title: 'What is digital marketing?',
    data: { description: 'A plain-English guide to digital marketing for small businesses.' },
    loadComponent: () => import('./digital-marketing/digital-marketing.component').then(m => m.DigitalMarketingComponent),
  },
  {
    path: 'privacy',
    title: 'Privacy and cookies',
    data: { description: 'How The Viral Company website uses cookies and Google Analytics, and what happens when you email us.' },
    loadComponent: () => import('./privacy/privacy.component').then(m => m.PrivacyComponent),
  },
  { path: '**', redirectTo: '' },
];
