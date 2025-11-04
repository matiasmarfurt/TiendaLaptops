import Container from "react-bootstrap/Container";
import NavbarTienda from "../components/common/NavbarTienda";

function Acerca() {
  return (
    <>
      {/* Navbar sin carrito */}
      <NavbarTienda />

      <Container className="my-5 text-center">
        <h1 className="fw-bold">Sobre TiendaLaptops</h1>
        <p className="lead mt-3">
          En <strong>TiendaLaptops</strong> creemos que una buena computadora puede cambiar tu forma de trabajar, estudiar o jugar.
        </p>
        <p>
          Ofrecemos productos seleccionados con atención a la calidad, el rendimiento y el precio.  
          Nuestro objetivo es que encuentres tu próxima laptop ideal sin complicaciones y al mejor precio del mercado.
        </p>

        <footer className="mt-4" style={{ color: "#6B7280" }}>
          Desarrollado por <strong>Matías Marfurt - 2025</strong>
        </footer>
      </Container>
    </>
  );
}

export default Acerca;
