// Típusok a database/V1__init.sql táblái alapján.
// A mezőnevek egyeznek az adatbázissal, hogy az API bekötésekor ne kelljen átnevezni.
// Egyelőre csak azok a mezők vannak itt, amiket a felület használ.

export type EsemenyStatusz = 'TERVEZETT' | 'KIOSZTOTT' | 'FOLYAMATBAN' | 'KESZ' | 'LEZART' | 'TOROLT'

export interface Ugyfel {
  id: number
  nev: string
  adoszam: string
  kapcsolattarto_nev: string
  telefon: string
}

export interface Telephely {
  id: number
  ugyfel_id: number
  nev: string
  cim: string
  varos: string
}

export interface Gep {
  id: number
  uuid: string
  telephely_id: number
  megnevezes: string
  sorozatszam: string
  uzemora: number | null
  utolso_karbantartas_datum: string | null
}

export interface Szervizesemeny {
  id: number
  gep_id: number
  statusz: EsemenyStatusz
  bejelentett_hiba: string | null
  tervezett_datum: string
}
