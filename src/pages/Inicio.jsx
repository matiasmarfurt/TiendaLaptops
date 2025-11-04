import ContainerProductos from "../components/inicio/ContainerProductos";

function Inicio({ carrito, setCarrito }) {
  return (
    <main>
      <ContainerProductos carrito={carrito} setCarrito={setCarrito} />
    </main>
  );
}

export default Inicio;
