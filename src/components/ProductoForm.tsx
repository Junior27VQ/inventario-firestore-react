import { useState } from "react";
import { crearProducto } from "../services/productoService";
import "../styles/ProductoForm.css";

const ProductoForm = () => {
  const [nombre, setNombre] = useState("");
  const [categoria, setCategoria] = useState("");
  const [precio, setPrecio] = useState("");
  const [stock, setStock] = useState("");
  const [proveedorNombre, setProveedorNombre] = useState("");
  const [proveedorCiudad, setProveedorCiudad] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await crearProducto({
      nombre,
      categoria,
      precio: Number(precio),
      stock: Number(stock),
      proveedor: {
        nombre: proveedorNombre,
        ciudad: proveedorCiudad,
      },
    });

    alert("Producto registrado correctamente");

    setNombre("");
    setCategoria("");
    setPrecio("");
    setStock("");
    setProveedorNombre("");
    setProveedorCiudad("");
  };

  return (
    <div className="producto-form-container">
      <form className="producto-form" onSubmit={handleSubmit}>
        <h2>Registrar Producto</h2>

        <div className="form-grid">
          <div className="form-group">
            <label>Nombre</label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Categoría</label>
            <input
              type="text"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Precio</label>
            <input
              type="number"
              value={precio}
              onChange={(e) => setPrecio(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Stock</label>
            <input
              type="number"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Proveedor</label>
            <input
              type="text"
              value={proveedorNombre}
              onChange={(e) => setProveedorNombre(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Ciudad</label>
            <input
              type="text"
              value={proveedorCiudad}
              onChange={(e) => setProveedorCiudad(e.target.value)}
              required
            />
          </div>
        </div>

        <button
          type="submit"
          className="btn-guardar"
        >
          Guardar Producto
        </button>
      </form>
    </div>
  );
};

export default ProductoForm;