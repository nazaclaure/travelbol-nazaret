import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import travel from '../assets/travel.jpg';

function Home() {
  return (
    <main>

      <Helmet>

        <title>
          TravelBol | Agencia de viajes y paquetes turísticos
        </title>

        <meta
          name="description"
          content="Descubre destinos turísticos nacionales e internacionales con TravelBol: paquetes de viaje, hospedaje y asesoramiento para tus vacaciones."
        />

        <meta
          name="keywords"
          content="agencia de viajes, turismo, Bolivia, paquetes turísticos, hospedaje"
        />

        <meta
          name="author"
          content="Nazaret Fabiane Claure Martinez"
        />

        {/* Open Graph */}

        <meta
          property="og:title"
          content="TravelBol | Agencia de viajes"
        />

        <meta
          property="og:description"
          content="Paquetes turísticos, hospedaje y asesoramiento para tus vacaciones."
        />

        <meta
          property="og:image"
          content={travel}
        />

        <meta
          property="og:type"
          content="website"
        />

      </Helmet>

      <h1>TravelBol</h1>

      <img
        src={travel}
        alt="Cartel de madera con la frase Time to Travel en una playa"
      />

      <p>
        Descubre destinos turísticos nacionales e internacionales.
      </p>

      <p>
        Nuestra agencia ofrece paquetes turísticos,
        hospedaje y asesoramiento para tus vacaciones.
      </p>

      <Link to="/destino">
        Ver destino destacado
      </Link>

      <br />

      <Link to="/promociones">
        Ver promociones
      </Link>

      <p>
        Desarrollado por Nazaret Fabiane Claure Martinez
      </p>

    </main>
  );
}

export default Home;