import { useState } from "react";
import ProductCard from "../components/ProductCard";
import productos from "../data/productos";

function Catalogo() {

  // Estado que guarda la región seleccionada para filtrar los productos
  const [regionSeleccionada, setRegionSeleccionada] = useState("Todos");

  // Filtra los productos dependiendo de la región seleccionada
  const productosFiltrados =
    regionSeleccionada === "Todos"
      ? productos
      : productos.filter(
          (producto) => producto.region === regionSeleccionada
        );

  return (
    <main className="page-light">

      {/* Banner de la página */}
      <section className="page-banner catalog-banner">
        <div className="page-banner-content">
          <h1>Catálogo de camisetas</h1>
          <p>Explora camisetas inspiradas en equipos de Europa y Suramérica.</p>
        </div>
      </section>

      <section className="main-content catalog-section-light">

        {/* Botones de filtro */}
        <div className="filtros">
          <button onClick={() => setRegionSeleccionada("Todos")}>Todas</button>
          <button onClick={() => setRegionSeleccionada("Europa")}>Europa</button>
          <button onClick={() => setRegionSeleccionada("Suramérica")}>
            Suramérica
          </button>
        </div>

        {/* Renderizado dinámico de productos usando map */}
        <div className="products-grid">
          {productosFiltrados.map((producto) => (
            <ProductCard key={producto.id} producto={producto} />
          ))}
        </div>

      </section>
    </main>
  );
}

export default Catalogo;