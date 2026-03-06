import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Button } from 'primeng/button';
import { Textarea } from 'primeng/textarea';
import { Message } from 'primeng/message';

@Component({
  selector: 'app-inventory-save-modal',
  standalone: true,
  imports: [FormsModule, Button, Textarea, Message],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './inventory-save-modal.html',
  styleUrl: './inventory-save-modal.scss'
})
export class InventorySaveModalComponent {
  readonly pendientes = input.required<number>();
  readonly canSave = input.required<boolean>();

  readonly saved = output<string>();
  readonly close = output<void>();

  protected readonly observacion = signal('');
  protected readonly canSubmit = computed(() =>
    this.canSave() && this.observacion().trim().length > 0
  );

  protected onSave(): void {
    if (!this.canSubmit()) return;
    this.saved.emit(this.observacion().trim());
  }

  protected onClose(): void {
    this.close.emit();
  }
}
