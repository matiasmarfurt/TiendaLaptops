import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";

function CardProducto({ title, description, image, price, onShowModal, onAgregarCarrito }) {
  return (
    <Card className="h-100 border-0 shadow-sm rounded-4">
      <Card.Img variant="top" src={image} alt={title} style={{ height: "200px", objectFit: "cover" }} />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{title}</Card.Title>
        <Card.Text>{description}</Card.Text>
        <div className="mt-auto d-flex flex-column gap-2">
          <Button variant="primary" onClick={onAgregarCarrito}>
            Agregar al carrito: ${price}
          </Button>
          <Button variant="outline-primary" onClick={onShowModal}>
            Más info
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default CardProducto;
