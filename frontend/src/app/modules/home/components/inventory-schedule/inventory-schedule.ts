import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';

import { ScheduleItem, ScheduleGroup } from '../../domain/models/inventory.model';
import { ScheduleCardComponent } from '../schedule-card/schedule-card';
import { ScannerOverlayComponent } from '../../../../shared/components/scanner-overlay/scanner-overlay';

@Component({
  selector: 'app-inventory-schedule',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ScheduleCardComponent, InputTextModule, ScannerOverlayComponent],
  templateUrl: './inventory-schedule.html',
  styleUrl: './inventory-schedule.scss'
})
export class InventoryScheduleComponent {
  readonly items = input<ScheduleItem[]>([]);

  protected readonly searchQuery = signal('');
  protected readonly showDropdown = signal(false);
  protected readonly showScanner = signal(false);

  protected onScanned(value: string): void {
    this.searchQuery.set(value);
    this.showScanner.set(false);
  }

  protected readonly allDestinos = computed(() =>
    [...new Set(this.items().map(item => item.destino))]
  );

  protected readonly groups = computed((): ScheduleGroup[] => {
    const todayKey = this.toDateKey(new Date());
    const query = this.searchQuery().toLowerCase().trim();

    const filtered = query
      ? this.items().filter(item =>
          item.destino.toLowerCase().includes(query) ||
          item.centroCosto.toLowerCase().includes(query)
        )
      : this.items();

    const map = new Map<string, ScheduleItem[]>();
    for (const item of filtered) {
      const key = this.toDateKey(item.fecha);
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(item);
    }

    return Array.from(map.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, items]) => ({
        fecha: new Date(key + 'T00:00:00'),
        esHoy: key === todayKey,
        items
      }));
  });

  protected toggleDropdown(): void {
    this.showDropdown.update(v => !v);
  }

  protected selectDestino(destino: string): void {
    this.searchQuery.set(destino);
    this.showDropdown.set(false);
  }

  protected onQueryChange(value: string): void {
    this.searchQuery.set(value);
    if (!value) this.showDropdown.set(false);
  }

  protected formatDate(fecha: Date): string {
    return [
      String(fecha.getDate()).padStart(2, '0'),
      String(fecha.getMonth() + 1).padStart(2, '0'),
      fecha.getFullYear()
    ].join('/');
  }

  private toDateKey(date: Date): string {
    return [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, '0'),
      String(date.getDate()).padStart(2, '0')
    ].join('-');
  }
}
