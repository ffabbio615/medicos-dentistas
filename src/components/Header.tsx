import { NavLink, useLocation } from 'react-router-dom'
import './Header.scss'

export default function Header() {

  const location = useLocation();
  const isHome = location.pathname === '/'

  function scrollTop(){
    window.scrollTo(0, 0);
  }

  return (
    <header>
      <div className="header-logo-container">
        <img src="/img/MedicosDentistasLogo.svg" alt="Médicos e Dentistas Logo" />
        <p>Médicos & Dentistas</p>
      </div>

      <nav className="header-links-container">
        {isHome ? (
          <>
            <a href="#top">Topo</a>
            <a href="#ourServices">Nossos Serviços</a>
            <a href="#ourDepartments">Nossos Departamentos</a>
            <a href="#contact">Contato</a>

            <NavLink to="/be-a-volunteer">
              <button onClick={scrollTop}>Seja um Voluntário</button>
            </NavLink>
          </>
        ) : (
          <NavLink onClick={scrollTop} to="/">Home</NavLink>
        )}
      </nav>
    </header>
  )
}