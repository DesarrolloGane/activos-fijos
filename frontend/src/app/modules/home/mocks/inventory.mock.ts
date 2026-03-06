import { ScheduleItem } from '../domain/models/inventory.model';

const hoy = new Date();
const enUnaSemana = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + 8);

export const INVENTORY_SCHEDULE_MOCK: ScheduleItem[] = [
  {
    id: 1,
    destino: '10913 - CL 66 A 1A6 33 PLAZAS VERDES',
    centroCosto: 'Centro de costo 2',
    fecha: hoy
  },
  // {
  //   id: 2,
  //   destino: '10914 - CL 66 A 1A6 33 PLAZAS ROJAS',
  //   centroCosto: 'Centro de costo 3',
  //   fecha: enUnaSemana
  // },
  // {
  //   id: 3,
  //   destino: '10915 - CL 66 A 1A6 33 PLAZAS AZULES',
  //   centroCosto: 'Centro de costo 4',
  //   fecha: enUnaSemana
  // }
];
