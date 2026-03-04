import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { ScheduleItem } from '../../domain/models/inventory.model';

@Component({
  selector: 'app-schedule-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './schedule-card.html',
  styleUrl: './schedule-card.scss'
})
export class ScheduleCardComponent {
  readonly item = input.required<ScheduleItem>();

  protected readonly fechaFormateada = computed(() => {
    const d = this.item().fecha;
    return [
      String(d.getDate()).padStart(2, '0'),
      String(d.getMonth() + 1).padStart(2, '0'),
      d.getFullYear()
    ].join('/');
  });
}
