import { Button } from "react-bootstrap";

function Carrito({ carrito, setCarrito }) {
  const eliminarDelCarrito = (id) => setCarrito(carrito.filter(p => p.id !== id));

  const total = carrito.reduce((acc, item) => acc + item.price * item.cantidad, 0);

  return (
    <div>
      {carrito.length === 0 ? (
        <p>Tu carrito está vacío</p>
      ) : (
        carrito.map(item => (
          <div key={item.id} className="d-flex justify-content-between align-items-center mb-2">
            <span>{item.title} x{item.cantidad}</span>
            <span>${item.price * item.cantidad}</span>
            <Button variant="outline-danger" size="sm" onClick={() => eliminarDelCarrito(item.id)}>X</Button>
          </div>
        ))
      )}
      <hr />
      <strong>Total: ${total}</strong>
    </div>
  );
}

export default Carrito;
