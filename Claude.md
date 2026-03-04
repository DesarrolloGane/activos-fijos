# Activos Fijos - Contexto del Proyecto

## Stack Tecnológico
- **Angular**: 21.2.0
- **PrimeNG**: 21.1.2
- **@primeuix/themes**: última versión (Aura preset)
- **tailwindcss-primeui**: plugin oficial PrimeTek para integración PrimeNG + Tailwind
- **Tailwind CSS**: v4.x
- **PrimeIcons**: 7.0.0
- **@angular/animations**: requerido separadamente
- **SCSS**: estilo de componentes

## Ubicación del Proyecto
- Frontend: `c:\Users\chsalazar.REDCOLSA\Documents\activos-fijos\frontend\`

## Estructura de Carpetas (Screaming Architecture)
```
src/
  app/
    core/           # Servicios singleton, guards, interceptores
      guards/
      interceptors/
      services/
    shared/         # UI reutilizables solamente
      components/
      directives/
      pipes/
    modules/        # Módulos de feature autónomos (cada uno con su dominio)
    app.config.ts
    app.routes.ts
    app.ts
    app.html
    app.scss
  tailwind.css      # CSS puro con @import tailwindcss + tailwindcss-primeui
  styles.scss       # Estilos globales SCSS
```

## Configuración CSS (angular.json styles array)
Orden obligatorio:
1. `node_modules/primeicons/primeicons.css`
2. `src/tailwind.css`
3. `src/styles.scss`

## src/tailwind.css
```css
@import "tailwindcss";
@import "tailwindcss-primeui";
```

## app.config.ts
```typescript
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';

providePrimeNG({
  theme: {
    preset: Aura,
    options: {
      cssLayer: {
        name: 'primeng',
        order: 'theme, base, primeng'
      }
    }
  }
})
```

## Reglas de Arquitectura
- **Core**: nunca depende de módulos de feature
- **Modules**: autónomos, con dominio/models/services propios, separados por feature
- **Shared**: solo UI reutilizables (sin lógica de negocio)
- **Pages** (smart) vs **Components** (presentational)

## Patrones Angular 21 Obligatorios
- `standalone: true` en todos los componentes
- `ChangeDetectionStrategy.OnPush` en todos los componentes
- `inject()` en vez de constructor injection
- Control flow: `@if`, `@for`, `@switch` (NUNCA `*ngIf`, `*ngFor`)
- Guards/Interceptors: funcionales, no basados en clases
- TypeScript estricto: sin `any`, signals para estado reactivo

## Notas Críticas CSS
- **NO** usar `@apply` en `.scss` de componentes — esbuild no procesa PostCSS en archivos de componentes
- **NO** usar `url('assets/...')` relativo en SCSS de componentes — usar `/assets/...` (absoluto)
- `tailwindcss-primeui` habilita clases como `bg-primary`, `text-surface-500`, etc.
- El `cssLayer` en `providePrimeNG` permite que Tailwind utilities sobrescriban estilos de PrimeNG

## Comandos Útiles
```bash
# Desarrollo
ng serve --configuration=development

# Build
ng build --configuration=development
ng build --configuration=production

# Generar componente standalone
ng generate component modules/nombre-feature/components/nombre --standalone
```
