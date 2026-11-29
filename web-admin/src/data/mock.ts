// IDEIGLENES próbaadatok, amíg nincs backend.
// Később ezeket a tömböket az API válaszai váltják (GET /api/ugyfelek, /api/gepek ...).

import type { Gep, Szervizesemeny, Telephely, Ugyfel } from './tipusok'

export const ugyfelek: Ugyfel[] = [
  { id: 1, nev: 'Fehérvári Fémmegmunkáló Kft.', adoszam: '25481937-2-07', kapcsolattarto_nev: 'Kovács Anna', telefon: '+36 22 514 380' },
  { id: 2, nev: 'Mezőföld Malomipari Zrt.', adoszam: '13970524-2-07', kapcsolattarto_nev: 'Varga Péter', telefon: '+36 25 460 912' },
  { id: 3, nev: 'Balatoni Hűtőház Kft.', adoszam: '22816043-2-14', kapcsolattarto_nev: 'Molnár Zsuzsanna', telefon: '+36 84 312 657' },
]

export const telephelyek: Telephely[] = [
  { id: 1, ugyfel_id: 1, nev: 'Sóstói üzem', cim: 'Sóstói út', varos: 'Székesfehérvár' },
  { id: 2, ugyfel_id: 1, nev: 'Raktárbázis', cim: 'Kőrösi Csoma Sándor utca', varos: 'Székesfehérvár' },
  { id: 3, ugyfel_id: 2, nev: 'Sárbogárdi malom', cim: 'Ady Endre út', varos: 'Sárbogárd' },
  { id: 4, ugyfel_id: 3, nev: 'Siófoki hűtőház', cim: 'Fő utca', varos: 'Siófok' },
]

export const gepek: Gep[] = [
  { id: 1, uuid: '3f8a2c91-6d4e-4b7a-9e15-0c2d8b7f4a63', telephely_id: 1, megnevezes: 'Kompresszor 1 – présüzem', sorozatszam: 'API625318', uzemora: 18420, utolso_karbantartas_datum: '2026-01-12' },
  { id: 2, uuid: 'a71c4e08-2b93-4f6d-8a40-5e9c1d7b2f86', telephely_id: 3, megnevezes: 'Kompresszor – malom', sorozatszam: 'API631047', uzemora: 26930, utolso_karbantartas_datum: '2025-11-04' },
  { id: 3, uuid: 'c84f1a36-0e7d-4b2c-9f58-3d6a1e9c7b20', telephely_id: 1, megnevezes: 'Hűtővíz szivattyú', sorozatszam: '96416770-P1-1922', uzemora: null, utolso_karbantartas_datum: '2026-03-10' },
  { id: 4, uuid: '2b7f5e19-9c3d-4a6b-8e41-6c0a3f7d9e58', telephely_id: 2, megnevezes: 'Targonca 3', sorozatszam: '91384522', uzemora: 3310, utolso_karbantartas_datum: '2026-08-20' },
  { id: 5, uuid: '6c1a9f83-7e2d-4b5a-9c06-4f8e1b3d7a92', telephely_id: 4, megnevezes: 'Folyadékhűtő A', sorozatszam: '4913Q60218', uzemora: null, utolso_karbantartas_datum: '2026-06-15' },
]

export const szervizesemenyek: Szervizesemeny[] = [
  { id: 1, gep_id: 2, statusz: 'FOLYAMATBAN', bejelentett_hiba: null, tervezett_datum: '2026-11-23' },
  { id: 2, gep_id: 4, statusz: 'KESZ', bejelentett_hiba: 'Emelésnél rángat, olaj szivárog', tervezett_datum: '2026-11-23' },
  { id: 3, gep_id: 5, statusz: 'KIOSZTOTT', bejelentett_hiba: 'Magas nyomás hiba (A1)', tervezett_datum: '2026-11-24' },
  { id: 4, gep_id: 1, statusz: 'TERVEZETT', bejelentett_hiba: null, tervezett_datum: '2026-11-25' },
  { id: 5, gep_id: 3, statusz: 'LEZART', bejelentett_hiba: 'Tengelytömítésnél csöpög', tervezett_datum: '2026-11-21' },
]
