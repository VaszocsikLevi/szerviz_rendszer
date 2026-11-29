import { useState } from 'react'
import { Link } from 'react-router-dom'
import OldalFejlec from '../components/OldalFejlec'
import { gepek } from '../data/mock'

const GepLista = () => {
  const [kereses, setKereses] = useState('')

  // Szűrés a megnevezésre és a sorozatszámra, kis- és nagybetűtől függetlenül
  const kifejezes = kereses.toLowerCase()
  const lista = gepek.filter(
    (g) => g.megnevezes.toLowerCase().includes(kifejezes) || g.sorozatszam.toLowerCase().includes(kifejezes),
  )

  return (
    <div className="oldal">
      <OldalFejlec cim="Gépek" alcim={`${gepek.length} gép`} />

      <input
        className="input kereso"
        type="search"
        placeholder="Keresés: megnevezés, sorozatszám"
        value={kereses}
        onChange={(e) => setKereses(e.target.value)}
      />

      <table className="tabla">
        <thead>
          <tr>
            <th>Megnevezés</th>
            <th>Sorozatszám</th>
            <th>Üzemóra</th>
            <th>Utolsó karbantartás</th>
          </tr>
        </thead>
        <tbody>
          {lista.map((g) => (
            <tr key={g.id}>
              <td>
                <Link to={`/gepek/${g.uuid}`} className="link">
                  {g.megnevezes}
                </Link>
              </td>
              <td>{g.sorozatszam}</td>
              <td>{g.uzemora ?? '–'}</td>
              <td>{g.utolso_karbantartas_datum ?? '–'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default GepLista
