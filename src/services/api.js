// Función que consulta la API pública REST Countries
// y retorna información del país indicado
export async function obtenerPais(nombrePais) {

  try {

    const response = await fetch(`https://restcountries.com/v3.1/name/${nombrePais}`);

    const data = await response.json();

    // Se retorna el primer resultado encontrado
    return data[0];

  } catch (error) {

    console.error("Error consultando API:", error);

    return null;

  }
}