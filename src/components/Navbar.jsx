import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">

      <div className="container">

        <a className="navbar-brand fw-bold" href="/">
          🎓 Edumotion Pro
        </a>

        <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menu">

          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <Link className="nav-link" to="/">Inicio</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/courses">Cursos</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">Nosotros</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/contact">Contacto</Link>
            </li>

          </ul>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;