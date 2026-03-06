import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config';
import { MessageService } from 'primeng/api';
import Aura from '@primeuix/themes/aura';
import { definePreset } from '@primeuix/themes';

import { routes } from './app.routes';

const GaneTheme = definePreset(Aura, {
  semantic: {
    primary: {
      50:  '#e6ebf4',
      100: '#96acd3',
      200: '#6b8ac1',
      300: '#2b57a6',
      400: '#003594',
      500: '#003087',
      600: '#002568',
      700: '#002066',
      800: '#001a4d',
      900: '#00205a',
      950: '#001233'
    }
  }
});

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    MessageService,
    provideAnimationsAsync(),
    providePrimeNG({
      theme: {
        preset: GaneTheme,
        options: {
          darkModeSelector: false,
          cssLayer: {
            name: 'primeng',
            order: 'theme, base, primeng'
          }
        }
      }
    })
  ]
};
