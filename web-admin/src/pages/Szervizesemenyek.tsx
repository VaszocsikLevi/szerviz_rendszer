import OldalFejlec from '../components/OldalFejlec'
import { gepek, szervizesemenyek } from '../data/mock'

const Szervizesemenyek = () => {
  return (
    <div className="oldal">
      <OldalFejlec cim="Szervizesemények" alcim="Kiszállások és munkák a bejelentéstől a lezárásig" />

      {/* TODO: szűrés státuszra, új szervizesemény felvétele */}
      <table className="tabla">
        <thead>
          <tr>
            <th>Gép</th>
            <th>Bejelentett hiba</th>
            <th>Tervezett nap</th>
            <th>Státusz</th>
          </tr>
        </thead>
        <tbody>
          {szervizesemenyek.map((e) => {
            // A gép nevét az id alapján keressük ki (élesben az API adja vissza)
            const gep = gepek.find((g) => g.id === e.gep_id)
            return (
              <tr key={e.id}>
                <td>{gep?.megnevezes}</td>
                <td>{e.bejelentett_hiba ?? 'Tervezett karbantartás'}</td>
                <td>{e.tervezett_datum}</td>
                <td>{e.statusz}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default Szervizesemenyek
