import { Link } from 'react-router-dom'

const NemTalalhato = () => {
  return (
    <div className="login">
      <div className="box urlap">
        <h1>404 – Ez az oldal nem létezik</h1>
        <Link to="/" className="link">
          Vissza az áttekintéshez
        </Link>
      </div>
    </div>
  )
}

export default NemTalalhato
