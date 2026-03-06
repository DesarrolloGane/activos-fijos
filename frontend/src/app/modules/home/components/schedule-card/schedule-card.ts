import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { Router } from '@angular/router';

import { ScheduleItem } from '../../domain/models/inventory.model';
import { InventoryStateService } from '../../../../core/services/inventory-state.service';

@Component({
  selector: 'app-schedule-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './schedule-card.html',
  styleUrl: './schedule-card.scss'
})
export class ScheduleCardComponent {
  private readonly router = inject(Router);
  private readonly inventoryState = inject(InventoryStateService);

  readonly item = input.required<ScheduleItem>();

  protected readonly isCompleted = computed(() =>
    this.inventoryState.isCompleted(this.item().id)
  );

  protected readonly fechaFormateada = computed(() => {
    const d = this.item().fecha;
    return [
      String(d.getDate()).padStart(2, '0'),
      String(d.getMonth() + 1).padStart(2, '0'),
      d.getFullYear()
    ].join('/');
  });

  protected navigate(): void {
    this.router.navigate(['/inventario', this.item().id]);
  }
}
