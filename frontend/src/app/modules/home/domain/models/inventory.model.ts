export interface ScheduleItem {
  id: number;
  destino: string;
  centroCosto: string;
  fecha: Date;
}

export interface ScheduleGroup {
  fecha: Date;
  esHoy: boolean;
  items: ScheduleItem[];
}
