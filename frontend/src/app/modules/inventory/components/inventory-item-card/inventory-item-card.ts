import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { TagModule } from 'primeng/tag';
import { InventoryItem, ItemStatus } from '../../domain/models/inventory.model';

@Component({
  selector: 'app-inventory-item-card',
  standalone: true,
  imports: [TagModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './inventory-item-card.html',
  styleUrl: './inventory-item-card.scss'
})
export class InventoryItemCardComponent {
  readonly item = input.required<InventoryItem>();
  readonly itemClick = output<InventoryItem>();

  protected readonly accentColor = computed(() => {
    const map: Record<ItemStatus, string> = {
      faltante: 'bg-red-400',
      sobrante: 'bg-amber-400',
      encontrado: 'bg-green-400',
      por_escanear: 'bg-slate-300'
    };
    return map[this.item().status];
  });

  protected readonly tagSeverity = computed((): 'danger' | 'warn' | 'success' | 'secondary' => {
    const map: Record<ItemStatus, 'danger' | 'warn' | 'success' | 'secondary'> = {
      faltante: 'danger',
      sobrante: 'warn',
      encontrado: 'success',
      por_escanear: 'secondary'
    };
    return map[this.item().status];
  });

  protected readonly statusLabel = computed(() => {
    const map: Record<ItemStatus, string> = {
      faltante: 'Faltante',
      sobrante: 'Sobrante',
      encontrado: 'Encontrado',
      por_escanear: 'Por Escanear'
    };
    return map[this.item().status];
  });
}
