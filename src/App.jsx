import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";

import NavbarTienda from "./components/common/NavbarTienda";
import Inicio from "./pages/Inicio";
import Acerca from "./pages/Acerca";

function App() {
  const [carrito, setCarrito] = useState([]);

  return (
    <div style={{ backgroundColor: "#F8F9FA", minHeight: "100vh" }}>
      <Router>
        <Routes>
          <Route 
            path="/" 
            element={
              <>
                <NavbarTienda carrito={carrito} setCarrito={setCarrito} />
                <Inicio carrito={carrito} setCarrito={setCarrito} />
              </>
            } 
          />
          <Route path="/about" element={<Acerca />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
