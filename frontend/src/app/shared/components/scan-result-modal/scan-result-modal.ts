import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { Button } from 'primeng/button';
import { Tag } from 'primeng/tag';
import { Avatar } from 'primeng/avatar';
import { AuthService } from '../../../modules/login/domain/services/auth.service';
import { InventoryItem } from '../../../modules/inventory/domain/models/inventory.model';

@Component({
  selector: 'app-scan-result-modal',
  standalone: true,
  imports: [Button, Tag, Avatar],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './scan-result-modal.html',
  styleUrl: './scan-result-modal.scss'
})
export class ScanResultModalComponent {
  readonly item = input.required<InventoryItem>();
  readonly mode = input<'scan' | 'view'>('scan');

  readonly confirmed = output<void>();
  readonly close = output<void>();
  readonly addObservation = output<void>();

  private readonly authService = inject(AuthService);
  readonly currentUser = this.authService.currentUser;

  protected onConfirm(): void {
    this.confirmed.emit();
  }

  protected onClose(): void {
    this.close.emit();
  }

  protected onAddObservation(): void {
    this.addObservation.emit();
  }
}
