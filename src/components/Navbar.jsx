import { Link } from "react-router-dom";

// Componente de barra de navegación principal
function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Nombre o logo de la tienda */}
        <h2 className="logo">Tienda Fútbol</h2>

        {/* Links de navegación entre páginas */}
        <nav className="nav-links">
          <Link to="/">Inicio</Link>
          <Link to="/catalogo">Catálogo</Link>
          <Link to="/nosotros">Nosotros</Link>
        </nav>

      </div>
    </header>
  );
}

export default Navbar;