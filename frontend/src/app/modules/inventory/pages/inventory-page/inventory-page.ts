import { AfterViewInit, ChangeDetectionStrategy, Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { KnobModule } from 'primeng/knob';
import { FormsModule } from '@angular/forms';

import { InventoryItemCardComponent } from '../../components/inventory-item-card/inventory-item-card';
import { ScanResultModalComponent } from '../../../../shared/components/scan-result-modal/scan-result-modal';
import { InventorySaveModalComponent } from '../../../../shared/components/inventory-save-modal/inventory-save-modal';
import { BottomNavComponent, BottomNavTab } from '../../../home/components/bottom-nav/bottom-nav';
import { ScannerOverlayComponent } from '../../../../shared/components/scanner-overlay/scanner-overlay';
import { INVENTORY_MOCK } from '../../mocks/inventory.mock';
import { InventoryItem } from '../../domain/models/inventory.model';
import { InventoryStateService } from '../../../../core/services/inventory-state.service';

@Component({
  selector: 'app-inventory-page',
  standalone: true,
  imports: [KnobModule, FormsModule, InventoryItemCardComponent, ScanResultModalComponent, InventorySaveModalComponent, BottomNavComponent, ScannerOverlayComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './inventory-page.html',
  styleUrl: './inventory-page.scss'
})
export class InventoryPageComponent implements AfterViewInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly inventoryState = inject(InventoryStateService);
  private scheduleId = 0;

  protected readonly activeTab = signal<BottomNavTab>('inventario');
  protected readonly showScanner = signal(false);
  protected readonly showSaveModal = signal(false);
  protected readonly showSuccessOverlay = signal(false);
  protected readonly scannedItem = signal<InventoryItem | null>(null);
  protected readonly viewedItem = signal<InventoryItem | null>(null);
  protected readonly knobAnimated = signal(0);
  protected readonly scanToast = signal<{ message: string; type: 'error' | 'warn' } | null>(null);

  protected readonly items = signal<InventoryItem[]>([]);
  protected readonly centroCosto = signal('');

  protected readonly faltantes = computed(() =>
    this.items().filter(i => i.status !== 'encontrado').length
  );

  protected readonly encontrados = computed(() =>
    this.items().filter(i => i.status === 'encontrado').length
  );

  protected readonly total = computed(() => this.items().length);

  protected readonly pendientes = computed(() =>
    this.items().filter(i => i.status === 'por_escanear').length
  );

  protected readonly canSave = computed(() => this.pendientes() === 0);

  protected get knobValue(): number {
    return this.knobAnimated();
  }

  constructor() {
    this.scheduleId = Number(this.route.snapshot.paramMap.get('id'));
    const mock = INVENTORY_MOCK.find(d => d.scheduleId === this.scheduleId) ?? INVENTORY_MOCK[0];
    this.items.set([...mock.items]);
    this.centroCosto.set(mock.centroCosto);
  }

  ngAfterViewInit(): void {
    this.animateKnob();
  }

  protected onScanned(value: string): void {
    this.showScanner.set(false);
    const match = this.items().find(i => i.tag === value);

    if (!match) {
      setTimeout(() => this.showToast('No se encontró ningún activo con TAG: ' + value, 'error'), 250);
      return;
    }

    if (match.status === 'encontrado') {
      setTimeout(() => this.showToast('Este activo ya fue registrado como encontrado', 'warn'), 250);
      return;
    }

    setTimeout(() => this.scannedItem.set(match), 250);
  }

  private showToast(message: string, type: 'error' | 'warn'): void {
    this.scanToast.set({ message, type });
    setTimeout(() => this.scanToast.set(null), 3000);
  }

  protected onScanConfirmed(): void {
    const item = this.scannedItem();
    if (!item) return;

    this.items.update(items =>
      items.map(i => i.id === item.id ? { ...i, status: 'encontrado' } : i)
    );
    this.scannedItem.set(null);
    this.animateKnob();
  }

  protected onScanModalClose(): void {
    this.scannedItem.set(null);
  }

  protected onItemClick(item: InventoryItem): void {
    if (item.status !== 'encontrado') return;
    this.viewedItem.set(item);
  }

  protected onViewModalClose(): void {
    this.viewedItem.set(null);
  }

  protected onInventorySaved(_observacion: string): void {
    // TODO: enviar observacion al backend
    this.inventoryState.markCompleted(this.scheduleId);
    this.showSaveModal.set(false);
    this.showSuccessOverlay.set(true);
    setTimeout(() => this.router.navigate(['/home']), 1800);
  }

  private animateKnob(): void {
    const target = this.encontrados();
    if (target === 0) {
      this.knobAnimated.set(0);
      return;
    }

    const duration = 1000;
    const steps = 40;
    const stepDuration = duration / steps;
    let step = 0;
    const start = this.knobAnimated();

    const interval = setInterval(() => {
      step++;
      const progress = step / steps;
      const eased = 1 - Math.pow(1 - progress, 2);
      this.knobAnimated.set(start + eased * (target - start));

      if (step >= steps) {
        clearInterval(interval);
        this.knobAnimated.set(target);
      }
    }, stepDuration);

    this.destroyRef.onDestroy(() => clearInterval(interval));
  }

  protected goBack(): void {
    this.router.navigate(['/home']);
  }

  protected onTabChange(tab: BottomNavTab): void {
    this.router.navigate(['/home'], { state: { activeTab: tab } });
  }
}
