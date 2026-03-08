import ProductCard from "../components/ProductCard";
import productos from "../data/productos";

function Home() {
  const destacados = productos.filter(
    (producto) =>
      producto.nombre === "Portugal Edición Especial" ||
      producto.nombre === "Selección Colombia Retro" ||
      producto.nombre === "Liverpool"
  );

  return (
    <main>
      <section className="hero-banner hero-banner-small">
        <div className="hero-overlay">
          <div className="hero-content">
            <h1>Viste la historia. Siente los colores. Vive el fútbol.</h1>
            <p>
              Descubre camisetas inspiradas en equipos y selecciones que han
              dejado huella en la pasión del deporte.
            </p>
            <a href="#destacados" className="hero-button">
              Ver destacados
            </a>
          </div>
        </div>
      </section>

      <section id="home-content" className="home-background-section">
        <div className="home-background-overlay">
          <div className="main-content">
            <div className="glass-card">
              <h2>El fútbol no se mira: se siente</h2>
              <p>
                El fútbol es emoción, identidad y recuerdo. Cada partido une
                familias, amigos y ciudades enteras. Las camisetas representan
                esa conexión; no son solo una prenda, son un símbolo de
                pertenencia, una forma de acompañar al equipo en cada jugada y
                en cada victoria.
              </p>
              <p>
                En nuestra tienda encontrarás camisetas inspiradas en equipos de
                fútbol con estilos como local, visitante y retro. Lleva tu
                pasión al límite con las mejores camisetas de tus equipos
                favoritos del mundo.
              </p>
            </div>
          </div>

          <div className="main-content featured-section" id="destacados">
            <div className="section-header-light">
              <h2>Destacados</h2>
              <p>Una selección especial de camisetas que representan historia, pasión y estilo.</p>
            </div>

            <div className="products-grid">
              {destacados.map((producto) => (
                <ProductCard key={producto.id} producto={producto} />
              ))}
            </div>
          </div>

          <div className="main-content info-grid">
            <div className="glass-card">
              <h2>Beneficios de compra</h2>
              <ul className="benefits-list">
                <li>Envíos nacionales de 1 a 4 días hábiles según ciudad.</li>
                <li>Pagos por transferencia y contraentrega según cobertura.</li>
                <li>Guía de tallas y cambios por defecto de fábrica.</li>
                <li>Atención por WhatsApp para asesoría antes de comprar.</li>
              </ul>
            </div>

            <div className="glass-card">
              <h2>Contacto rápido</h2>
              <p><strong>WhatsApp:</strong> +57 301 626 2553</p>
              <p><strong>Email:</strong> tucamiseta@gmail.com</p>
              <p><strong>Horario de atención:</strong> Lunes a sábado</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;