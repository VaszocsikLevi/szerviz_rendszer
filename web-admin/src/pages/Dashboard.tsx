import OldalFejlec from '../components/OldalFejlec'
import { gepek, szervizesemenyek, ugyfelek } from '../data/mock'

const Dashboard = () => {
  // Nyitott munka = ami még nincs lezárva és nincs törölve
  const nyitott = szervizesemenyek.filter((e) => e.statusz !== 'LEZART' && e.statusz !== 'TOROLT')

  return (
    <div className="oldal">
      <OldalFejlec cim="Áttekintés" />

      <div className="statsor">
        <div className="box">
          <span className="halvany">Nyitott munkák</span>
          <span className="stat__szam">{nyitott.length}</span>
        </div>
        <div className="box">
          <span className="halvany">Gépek</span>
          <span className="stat__szam">{gepek.length}</span>
        </div>
        <div className="box">
          <span className="halvany">Ügyfelek</span>
          <span className="stat__szam">{ugyfelek.length}</span>
        </div>
      </div>

      {/* TODO: mai munkák listája, lejárt karbantartások */}
      <div className="box helyorzo">Ide jönnek a mai munkák és a lejárt karbantartások.</div>
    </div>
  )
}

export default Dashboard
