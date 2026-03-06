import { InventoryDetail } from '../domain/models/inventory.model';

export const INVENTORY_MOCK: InventoryDetail[] = [
  {
    scheduleId: 1,
    centroCosto: 'Centro de costo 2',
    items: [
      {
        id: 1, tag: '48060', serial: 'SN-HP-2023-001',
        nombre: 'Portátil HP EliteBook', ubicacion: 'Oficina 201',
        clase: 'Equipo de Cómputo', tipo: 'Portátil',
        status: 'por_escanear'
      },
      // {
      //   id: 2, tag: '56715', serial: 'SN-DL-2022-007',
      //   nombre: 'Monitor Dell 24"', ubicacion: 'Oficina 202',
      //   clase: 'Equipo de Cómputo', tipo: 'Monitor',
      //   status: 'por_escanear'
      // },
      // {
      //   id: 3, tag: '54982', serial: 'SN-SE-2021-012',
      //   nombre: 'Silla ergonómica', ubicacion: 'Oficina 201',
      //   clase: 'Mobiliario', tipo: 'Silla',
      //   status: 'por_escanear'
      // },
      // {
      //   id: 10, tag: '000042327', serial: 'SN-DL-2022-015',
      //   nombre: 'Monitor Dell 24"', ubicacion: 'Oficina 203',
      //   clase: 'Equipo de Cómputo', tipo: 'Monitor',
      //   status: 'por_escanear'
      // },
      // {
      //   id: 11, tag: '48236', serial: 'SN-PC-2020-033',
      //   nombre: 'PC-Aprendiz', ubicacion: 'Oficina 203',
      //   clase: 'Equipo de Cómputo', tipo: 'Desktop',
      //   status: 'por_escanear'
      // },
      // {
      //   id: 12, tag: '00036544', serial: 'SN-MA-2019-008',
      //   nombre: 'Mesa auxiliar', ubicacion: 'Oficina 203',
      //   clase: 'Mobiliario', tipo: 'Mesa',
      //   status: 'por_escanear'
      // },
      // {
      //   id: 13, tag: '56719', serial: 'SN-MA-2019-009',
      //   nombre: 'Monitor-Sebastian', ubicacion: 'Oficina 203',
      //   clase: 'Mobiliario', tipo: 'Mesa',
      //   status: 'por_escanear'
      // }
    ]
  }
];
