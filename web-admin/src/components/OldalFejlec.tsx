// Minden oldal tetején ugyanaz a cím + alcím
interface OldalFejlecProps {
  cim: string
  alcim?: string
}

const OldalFejlec = ({ cim, alcim }: OldalFejlecProps) => {
  return (
    <header className="oldalfejlec">
      <h1>{cim}</h1>
      {alcim && <p className="halvany">{alcim}</p>}
    </header>
  )
}

export default OldalFejlec
