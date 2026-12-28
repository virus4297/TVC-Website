import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SITE, mailto } from '../site.config';

type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };

/** Posts to the form handler in infra/demo-form, which emails each request. */
@Component({
  selector: 'app-book-demo',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './book-demo.component.html',
  styleUrl: './book-demo.component.css',
})
export class BookDemoComponent {
  site = SITE;
  emailLink = mailto('Book a demo');
  state: 'ready' | 'sending' | 'sent' | 'failed' = 'ready';
  private opened = Date.now();

  form = inject(FormBuilder).nonNullable.group({
    name: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(100)]],
    business: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(120)]],
    phone: ['', [Validators.required, Validators.pattern(/^(?=(?:\D*\d){8,15}\D*$)[\d\s()+-]+$/)]],
    week: ['', Validators.maxLength(1000)],
    // Hidden from people. Spam bots fill it in, and the handler drops those.
    website: [''],
  });

  invalid(field: 'name' | 'business' | 'phone'): boolean {
    const control = this.form.controls[field];
    return control.invalid && control.touched;
  }

  async send(): Promise<void> {
    if (this.state === 'sending') return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      const first = (['name', 'business', 'phone'] as const).find(f => this.form.controls[f].invalid);
      if (first) document.getElementById(first)?.focus();
      return;
    }
    this.state = 'sending';
    try {
      const response = await fetch(SITE.demoFormUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...this.form.getRawValue(), seconds: Math.round((Date.now() - this.opened) / 1000) }),
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok) throw new Error(String(response.status));
      this.state = 'sent';
      (window as GtagWindow).gtag?.('event', 'demo_request');
    } catch {
      this.state = 'failed';
    }
  }
}
