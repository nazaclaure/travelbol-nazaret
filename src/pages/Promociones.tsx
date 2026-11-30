import { Helmet } from "react-helmet-async";
import promocion from '../assets/promocion.jpg';
import { Link } from "react-router-dom";

function Promociones() {
  return (
    <main>

      <Helmet>

        <title>
          Promociones de Temporada | TravelBol
        </title>

        <meta
          name="description"
          content="Promociones de temporada de TravelBol: Uyuni, Cusco y Machu Picchu, Río de Janeiro y Cartagena de Indias. Válidas hasta fin de mes."
        />

        <meta
          name="author"
          content="Nazaret Fabiane Claure Martinez"
        />

        {/* Open Graph */}

        <meta
          property="og:title"
          content="Promociones de Temporada | TravelBol"
        />

        <meta
          property="og:description"
          content="Paquetes a Uyuni, Cusco, Río de Janeiro y Cartagena de Indias."
        />

        <meta
          property="og:image"
          content={promocion}
        />

        <meta
          property="og:type"
          content="website"
        />

      </Helmet>

      <h1>Promociones de Temporada</h1>

      <img
        src={promocion}
        alt="Promociones de temporada de TravelBol"
      />

      <ul>

        <li>
          Uyuni 3 días y 2 noches
        </li>

        <li>
          Cusco y Machu Picchu
        </li>

        <li>
          Río de Janeiro
        </li>

        <li>
          Cartagena de Indias
        </li>

      </ul>

      <p>
        Promociones válidas hasta fin de mes.
      </p>

      <Link to="/">
        ← Volver al Inicio
      </Link>

    </main>
  );
}

export default Promociones;