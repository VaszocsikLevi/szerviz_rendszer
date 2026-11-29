import OldalFejlec from '../components/OldalFejlec'
import { ugyfelek } from '../data/mock'

const Ugyfelek = () => {
  return (
    <div className="oldal">
      <OldalFejlec cim="Ügyfelek" alcim={`${ugyfelek.length} megrendelő cég`} />

      {/* TODO: keresés, új ügyfél felvétele */}
      <table className="tabla">
        <thead>
          <tr>
            <th>Cégnév</th>
            <th>Adószám</th>
            <th>Kapcsolattartó</th>
            <th>Telefon</th>
          </tr>
        </thead>
        <tbody>
          {ugyfelek.map((u) => (
            <tr key={u.id}>
              <td>{u.nev}</td>
              <td>{u.adoszam}</td>
              <td>{u.kapcsolattarto_nev}</td>
              <td>{u.telefon}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Ugyfelek
