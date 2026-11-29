import OldalFejlec from '../components/OldalFejlec'
import { telephelyek, ugyfelek } from '../data/mock'

const Telephelyek = () => {
  return (
    <div className="oldal">
      <OldalFejlec cim="Telephelyek" alcim="Ahol a gépek fizikailag állnak" />

      <table className="tabla">
        <thead>
          <tr>
            <th>Telephely</th>
            <th>Ügyfél</th>
            <th>Cím</th>
          </tr>
        </thead>
        <tbody>
          {telephelyek.map((t) => {
            const ugyfel = ugyfelek.find((u) => u.id === t.ugyfel_id)
            return (
              <tr key={t.id}>
                <td>{t.nev}</td>
                <td>{ugyfel?.nev}</td>
                <td>
                  {t.varos}, {t.cim}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default Telephelyek
