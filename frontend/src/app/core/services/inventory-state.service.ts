import { Injectable, signal, computed } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class InventoryStateService {
  private readonly _completedIds = signal<Set<number>>(new Set());

  readonly completedIds = this._completedIds.asReadonly();

  isCompleted(scheduleId: number): boolean {
    return this._completedIds().has(scheduleId);
  }

  markCompleted(scheduleId: number): void {
    this._completedIds.update(ids => new Set([...ids, scheduleId]));
  }
}
