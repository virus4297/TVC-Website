import { APP_INITIALIZER, ApplicationConfig } from '@angular/core';
import { TitleStrategy, provideRouter, withInMemoryScrolling } from '@angular/router';

import { AnalyticsService } from './analytics.service';
import { routes } from './app.routes';
import { SeoStrategy } from './seo.strategy';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' })),
    { provide: TitleStrategy, useClass: SeoStrategy },
    {
      provide: APP_INITIALIZER,
      multi: true,
      useFactory: (analytics: AnalyticsService) => () => analytics.start(),
      deps: [AnalyticsService],
    },
  ],
};
