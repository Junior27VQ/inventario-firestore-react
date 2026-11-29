import { useEffect, useState } from "react";
import {
  obtenerProductos,
  eliminarProducto,
  actualizarProducto,
} from "../services/productoService";

import "../styles/ProductoList.css";

interface Producto {
  id: string;
  nombre: string;
  categoria: string;
  precio: number;
  stock: number;
  proveedor: {
    nombre: string;
    ciudad: string;
  };
}

const ProductoList = () => {
  const [productos, setProductos] = useState<Producto[]>([]);

  const cargarProductos = async () => {
    const data = await obtenerProductos();
    setProductos(data as Producto[]);
  };

  const handleEliminar = async (id: string) => {
    await eliminarProducto(id);
    cargarProductos();
  };

  const handleIncrementarStock = async (
    id: string,
    stockActual: number
  ) => {
    await actualizarProducto(id, {
      stock: stockActual + 1,
    });

    cargarProductos();
  };

  useEffect(() => {
    const iniciar = async () => {
      await cargarProductos();
    };

    iniciar();
  }, []);

  return (
    <div className="productos-container">
      <h2>Lista de Productos</h2>

      <div className="productos-grid">
        {productos.map((producto) => (
          <div
            key={producto.id}
            className="producto-card"
          >
            <h3>{producto.nombre}</h3>

            <p>
              <strong>Categoría:</strong>{" "}
              {producto.categoria}
            </p>

            <p>
              <strong>Precio:</strong> $
              {producto.precio}
            </p>

            <p>
              <strong>Stock:</strong>{" "}
              {producto.stock}
            </p>

            <p>
              <strong>Proveedor:</strong>{" "}
              {producto.proveedor?.nombre}
            </p>

            <p>
              <strong>Ciudad:</strong>{" "}
              {producto.proveedor?.ciudad}
            </p>

            <div className="acciones">
              <button
                className="btn-editar"
                onClick={() =>
                  handleIncrementarStock(
                    producto.id,
                    producto.stock
                  )
                }
              >
                + Stock
              </button>

              <button
                className="btn-eliminar"
                onClick={() =>
                  handleEliminar(producto.id)
                }
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductoList;