import OldalFejlec from '../components/OldalFejlec'

const Munkakiosztas = () => {
  return (
    <div className="oldal">
      <OldalFejlec cim="Munkakiosztás" />

      {/* TODO: tervezett munkák szerelőhöz rendelése, napi nézet szerelőnként */}
      <div className="box helyorzo">Készül: a tervezett munkák szerelőhöz rendelése.</div>
    </div>
  )
}

export default Munkakiosztas
