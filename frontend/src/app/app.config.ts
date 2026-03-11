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
      50: '#e6f3fb',
      100: '#b3d9f0',
      200: '#73bae4',
      300: '#2e9ad0',
      400: '#0079bc',
      500: '#015ba9',
      600: '#004e91',
      700: '#003d74',
      800: '#002c54',
      900: '#001b33',
      950: '#000f1c'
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
