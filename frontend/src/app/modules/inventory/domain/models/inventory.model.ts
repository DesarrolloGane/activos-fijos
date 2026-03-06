export type ItemStatus = 'encontrado' | 'faltante' | 'sobrante' | 'por_escanear';

export interface InventoryItem {
  id: number;
  nombre: string;
  tag: string;
  serial: string;
  ubicacion: string;
  clase: string;
  tipo: string;
  status: ItemStatus;
}

export interface InventoryDetail {
  scheduleId: number;
  centroCosto: string;
  items: InventoryItem[];
}
