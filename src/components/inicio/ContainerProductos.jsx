import { useEffect, useState } from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Spinner from "react-bootstrap/Spinner";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";

import CardProducto from "./CardProducto";

function ContainerProductos({ carrito, setCarrito }) {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);

  useEffect(() => {
    fetch("https://dummyjson.com/products/category/laptops")
      .then(res => res.json())
      .then(data => setProductos(data.products))
      .finally(() => setLoading(false));
  }, []);

  const handleShowModal = (producto) => {
    setProductoSeleccionado(producto);
    setShowModal(true);
  };

  const handleCloseModal = () => setShowModal(false);

  const agregarAlCarrito = (producto) => {
    const existe = carrito.find(p => p.id === producto.id);
    if (existe) {
      setCarrito(carrito.map(p =>
        p.id === producto.id ? { ...p, cantidad: p.cantidad + 1 } : p
      ));
    } else {
      setCarrito([...carrito, { ...producto, cantidad: 1 }]);
    }
  };

  if (loading) {
    return (
      <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: "60vh" }}>
        <Spinner animation="border" />
      </Container>
    );
  }

  return (
    <Container fluid="md" className="my-5">
      <h2>Laptops destacadas</h2>
      <Row className="row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
        {productos.map(p => (
          <Col key={p.id}>
            <CardProducto
              title={p.title}
              description={p.description}
              image={p.thumbnail}
              price={p.price}
              onShowModal={() => handleShowModal(p)}
              onAgregarCarrito={() => agregarAlCarrito(p)}
            />
          </Col>
        ))}
      </Row>

      <Modal show={showModal} onHide={handleCloseModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>{productoSeleccionado?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <img src={productoSeleccionado?.thumbnail} alt={productoSeleccionado?.title} className="img-fluid mb-3" />
          <p>{productoSeleccionado?.description}</p>
          <p><strong>Precio:</strong> ${productoSeleccionado?.price}</p>
          <p><strong>Marca:</strong> {productoSeleccionado?.brand}</p>
          <p><strong>Stock:</strong> {productoSeleccionado?.stock}</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>Cerrar</Button>
          <Button variant="primary" onClick={() => { agregarAlCarrito(productoSeleccionado); handleCloseModal(); }}>
            Comprar
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}

export default ContainerProductos;
