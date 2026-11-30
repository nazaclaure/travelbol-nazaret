import { Helmet } from "react-helmet-async";
import uyuni from '../assets/uyuni.jpg';
import { Link } from "react-router-dom";

function Destino() {
  return (
    <main>

      <Helmet>

        <title>
          Salar de Uyuni | TravelBol
        </title>

        <meta
          name="description"
          content="Conoce el Salar de Uyuni, el desierto de sal más grande del mundo, con su efecto espejo en temporada de lluvias. Incluye transporte, hospedaje y guía."
        />

        <meta
          name="author"
          content="Nazaret Fabiane Claure Martinez"
        />

        {/* Open Graph */}

        <meta
          property="og:title"
          content="Salar de Uyuni | TravelBol"
        />

        <meta
          property="og:description"
          content="El desierto de sal más grande del mundo, con transporte, hospedaje y guía turístico."
        />

        <meta
          property="og:image"
          content={uyuni}
        />

        <meta
          property="og:type"
          content="website"
        />

      </Helmet>

      <h1>Salar de Uyuni</h1>

      <img
        src={uyuni}
        alt="Vista del Salar de Uyuni en Bolivia"
      />

      <p>
        El Salar de Uyuni es el desierto de sal más grande
        del mundo y uno de los principales atractivos
        turísticos de Bolivia.
      </p>

      <p>
        Durante la temporada de lluvias se produce
        un espectacular efecto espejo que atrae
        visitantes de todo el mundo.
      </p>

      <p>
        Incluye transporte, hospedaje y guía turístico.
      </p>

      <Link to="/">
        ← Volver al Inicio
      </Link>

    </main>
  );
}

export default Destino;