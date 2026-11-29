import { Link, NavLink, Outlet } from 'react-router-dom'

// Közös keret: bal oldalt a menü, jobbra az aktuális oldal (<Outlet />)
const Layout = () => {
  return (
    <div className="keret">
      <aside className="sidebar">
        <Link to="/" className="marka">
          Szerviz rendszer
        </Link>

        <nav className="nav">
          <span className="nav__cim">Napi munka</span>
          {/* az "end" miatt az Áttekintés csak a "/" címen aktív */}
          <NavLink to="/" end>Áttekintés</NavLink>
          <NavLink to="/szervizesemenyek">Szervizesemények</NavLink>
          <NavLink to="/munkakiosztas">Munkakiosztás</NavLink>
          <NavLink to="/esedekesseg">Esedékesség</NavLink>

          <span className="nav__cim">Nyilvántartás</span>
          <NavLink to="/gepek">Gépek</NavLink>
          <NavLink to="/ugyfelek">Ügyfelek</NavLink>
          <NavLink to="/telephelyek">Telephelyek</NavLink>
        </nav>

        <Link to="/login" className="kilepes">
          Kijelentkezés
        </Link>
      </aside>

      <main className="main">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
