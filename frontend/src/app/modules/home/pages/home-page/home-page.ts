import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

import { AuthService } from '../../../login/domain/services/auth.service';
import { HomeHeaderComponent } from '../../components/home-header/home-header';
import { BottomNavComponent, BottomNavTab } from '../../components/bottom-nav/bottom-nav';
import { InventoryScheduleComponent } from '../../components/inventory-schedule/inventory-schedule';
import { ScheduleItem } from '../../domain/models/inventory.model';
import { INVENTORY_SCHEDULE_MOCK } from '../../mocks/inventory.mock';

@Component({
  selector: 'app-home-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [HomeHeaderComponent, BottomNavComponent, InventoryScheduleComponent],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss'
})
export class HomePageComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly userName = computed(() => this.authService.currentUser()?.nombre ?? 'Usuario');
  protected readonly activeTab = signal<BottomNavTab>(
    ((window.history.state as Record<string, unknown>)['activeTab'] as BottomNavTab) ?? 'inventario'
  );
  protected readonly scheduleItems = signal<ScheduleItem[]>(INVENTORY_SCHEDULE_MOCK);

  protected onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
