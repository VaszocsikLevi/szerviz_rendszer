import OldalFejlec from '../components/OldalFejlec'

const Esedekesseg = () => {
  return (
    <div className="oldal">
      <OldalFejlec cim="Karbantartási esedékesség" />

      {/* TODO: a v_gep_esedekesseg nézet adatai – mikor esedékes a következő karbantartás */}
      <div className="box helyorzo">Készül: melyik gépnek mikor esedékes a következő karbantartása.</div>
    </div>
  )
}

export default Esedekesseg
