import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { Link } from "react-router-dom";
import { Button, Badge, Modal } from "react-bootstrap";
import { useState } from "react";
import Carrito from "../inicio/Carrito";

function NavbarTienda({ carrito, setCarrito }) {
  const [showCarrito, setShowCarrito] = useState(false);
  const toggleCarrito = () => setShowCarrito(!showCarrito);

  return (
    <>
      <Navbar
        expand="lg"
        sticky="top"
        style={{
          backgroundColor: "#0071CE",
          borderBottom: "3px solid #FFC220",
        }}
      >
        <Container>
          <Navbar.Brand
            as={Link}
            to="/"
            className="fw-bold text-uppercase"
            style={{ letterSpacing: "1px", color: "#FFFFFF" }}
          >
            💻 TiendaLaptops
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="navbar-nav" />
          <Navbar.Collapse id="navbar-nav">
            <Nav className="ms-auto gap-3">
              <Nav.Link as={Link} to="/" style={{ color: "#FFFFFF" }}>
                Inicio
              </Nav.Link>
              <Nav.Link as={Link} to="/about" style={{ color: "#FFFFFF" }}>
                Acerca de
              </Nav.Link>

              {/* Mostrar carrito solo si se pasan las props */}
              {carrito && setCarrito && (
                <Button
                  variant="outline-light"
                  onClick={toggleCarrito}
                  style={{ position: "relative" }}
                >
                  Carrito{" "}
                  <Badge bg="warning" text="dark">
                    {carrito.reduce((acc, item) => acc + item.cantidad, 0)}
                  </Badge>
                </Button>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Modal del carrito solo si hay props */}
      {carrito && setCarrito && (
        <Modal show={showCarrito} onHide={toggleCarrito} centered>
          <Modal.Header closeButton>
            <Modal.Title>Carrito de Compras</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Carrito carrito={carrito} setCarrito={setCarrito} />
          </Modal.Body>
        </Modal>
      )}
    </>
  );
}

export default NavbarTienda;
