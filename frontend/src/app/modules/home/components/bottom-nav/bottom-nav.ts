import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

export type BottomNavTab = 'inventario' | 'marcado' | 'traslado';

interface NavTab {
  id: BottomNavTab;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-bottom-nav',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './bottom-nav.html',
  styleUrl: './bottom-nav.scss'
})
export class BottomNavComponent {
  readonly activeTab = input<BottomNavTab>('inventario');
  readonly tabChange = output<BottomNavTab>();

  protected readonly tabs: NavTab[] = [
    { id: 'inventario', label: 'Inventario', icon: 'pi-list'             },
    { id: 'marcado',    label: 'Marcado',    icon: 'pi-tag'              },
    { id: 'traslado',   label: 'Traslado',   icon: 'pi-arrow-right-arrow-left' }
  ];
}
