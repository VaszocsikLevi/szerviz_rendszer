import { Link, useParams } from 'react-router-dom'
import OldalFejlec from '../components/OldalFejlec'

const GepAdat = () => {
  // A címből jön: /gepek/:uuid
  const { uuid } = useParams()

  return (
    <div className="oldal">
      <Link to="/gepek" className="link">
        ← Vissza a gépekhez
      </Link>
      <OldalFejlec cim="Gép adatlapja" alcim={`Azonosító: ${uuid}`} />

      {/* TODO: gép adatai, következő karbantartás, szervizelőzmények, QR-kód */}
      <div className="box helyorzo">Készül: a gép adatai, a szervizelőzmények és a QR-kód.</div>
    </div>
  )
}

export default GepAdat
