import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import productos from "../data/productos";
import { obtenerPais } from "../services/api";

function DetalleProducto() {

  // Obtiene el ID del producto desde la URL
  const { id } = useParams();

  // Busca el producto correspondiente dentro del arreglo de productos
  const producto = productos.find(
    (item) => item.id === parseInt(id)
  );

  // Estado para guardar la información del país obtenida desde la API
  const [paisInfo, setPaisInfo] = useState(null);

  // useEffect se ejecuta cuando se carga el componente
  // Aquí se consulta la API pública para obtener información del país
  useEffect(() => {
    if (producto) {
      obtenerPais(producto.pais).then((data) => {
        setPaisInfo(data);
      });
    }
  }, [producto]);

  if (!producto) {
    return <h2>Producto no encontrado</h2>;
  }

  return (
    <main className="page-light">

      {/* Banner de la página de detalle */}
      <section className="page-banner detalle-banner">
        <div className="page-banner-content">
          <h1>{producto.nombre}</h1>
        </div>
      </section>

      <section className="main-content">

        <div className="detalle-producto">

          {/* Imagen del producto */}
          <img
            src={producto.imagen}
            alt={producto.nombre}
            className="detalle-imagen"
          />

          <div className="detalle-info">

            <h2>{producto.nombre}</h2>

            <p><strong>Región:</strong> {producto.region}</p>
            <p><strong>País:</strong> {producto.pais}</p>
            <p><strong>Precio:</strong> ${producto.precio.toLocaleString()}</p>
            <p><strong>Tallas:</strong> {producto.tallas.join(", ")}</p>

            <p className="detalle-descripcion">
              {producto.descripcion}
            </p>

            {/* Información adicional obtenida desde la API */}
            {paisInfo && (
              <div className="pais-info">

                <h3>Información del país</h3>

                <img
                  src={paisInfo.flags?.png}
                  alt={paisInfo.name?.common}
                  className="bandera"
                />

                <p><strong>Capital:</strong> {paisInfo.capital?.[0]}</p>
                <p><strong>Población:</strong> {paisInfo.population?.toLocaleString()}</p>
                <p><strong>Región:</strong> {paisInfo.region}</p>

              </div>
            )}

          </div>

        </div>

      </section>

    </main>
  );
}

export default DetalleProducto;