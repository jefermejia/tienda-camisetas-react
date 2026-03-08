import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Catalogo from "./pages/Catalogo";
import Nosotros from "./pages/Nosotros";
import DetalleProducto from "./pages/DetalleProducto";
import "./App.css";

function App() {
  return (
    // BrowserRouter permite manejar la navegación entre páginas sin recargar el sitio
    <BrowserRouter>

      {/* Barra de navegación visible en todas las páginas */}
      <Navbar />

      {/* Definición de rutas de la aplicación */}
      <Routes>

        {/* Página principal */}
        <Route path="/" element={<Home />} />

        {/* Página del catálogo de camisetas */}
        <Route path="/catalogo" element={<Catalogo />} />

        {/* Página informativa sobre la tienda */}
        <Route path="/nosotros" element={<Nosotros />} />

        {/* Ruta dinámica para mostrar el detalle de un producto */}
        <Route path="/producto/:id" element={<DetalleProducto />} />

      </Routes>

      {/* Pie de página visible en todo el sitio */}
      <Footer />

    </BrowserRouter>
  );
}

export default App;