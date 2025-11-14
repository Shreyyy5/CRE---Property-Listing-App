import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  // use these routes in this app
  providers: [provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(routes)]
};
