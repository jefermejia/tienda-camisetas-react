import { Link } from "react-router-dom";

// Componente que representa una tarjeta de producto en el catálogo
// Recibe un objeto "producto" mediante props
function ProductCard({ producto }) {
  return (
    <article className="product-card">

      <div className="product-image-wrapper">

        {/* Etiqueta que indica la región del producto */}
        <div className="product-badge">{producto.region}</div>

        {/* Imagen de la camiseta */}
        <div className="product-image-frame">
          <img
            src={producto.imagen}
            alt={producto.nombre}
            className="product-image"
          />
        </div>

      </div>

      <div className="product-card-content">

        {/* Nombre del producto */}
        <h3>{producto.nombre}</h3>

        {/* País asociado a la camiseta */}
        <p className="product-country">
          <strong>País:</strong> {producto.pais}
        </p>

        {/* Precio del producto */}
        <p className="product-price">
          ${producto.precio.toLocaleString()}
        </p>

        {/* Tallas disponibles */}
        <p className="product-sizes">
          <strong>Tallas:</strong> {producto.tallas.join(", ")}
        </p>

        {/* Link que lleva al detalle del producto */}
        <Link to={`/producto/${producto.id}`} className="product-button">
          Ver más
        </Link>

      </div>
    </article>
  );
}

export default ProductCard;