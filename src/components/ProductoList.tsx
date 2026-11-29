import { useEffect, useState } from "react";
import {
  suscribirProductos,
  obtenerProductosFiltrados,
  eliminarProducto,
  actualizarProducto,
  type Producto,
} from "../services/productoService";

import "../styles/ProductoList.css";

const ProductoList = () => {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [modoFiltro, setModoFiltro] = useState(false);

  useEffect(() => {
    const unsubscribe = suscribirProductos(
      (productosActualizados) => {
        if (!modoFiltro) {
          setProductos(productosActualizados);
        }
      }
    );

    return () => unsubscribe();
  }, [modoFiltro]);

  const handleEliminar = async (id: string) => {
    await eliminarProducto(id);
  };

  const handleIncrementarStock = async (
    id: string,
    stockActual: number
  ) => {
    await actualizarProducto(id, {
      stock: stockActual + 1,
    });
  };

  const handleFiltrar = async () => {
    const data = await obtenerProductosFiltrados();
    setProductos(data as Producto[]);
    setModoFiltro(true);
  };

  const handleMostrarTodos = () => {
    setModoFiltro(false);
  };

  return (
    <div className="productos-container">
      <h2>Lista de Productos</h2>

      <div
        style={{
          display: "flex",
          gap: "10px",
          justifyContent: "center",
          marginBottom: "20px",
        }}
      >
        <button
          className="btn-editar"
          onClick={handleFiltrar}
        >
          Filtrar Tecnología
        </button>

        <button
          className="btn-eliminar"
          onClick={handleMostrarTodos}
        >
          Mostrar Todos
        </button>
      </div>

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
                    producto.id!,
                    producto.stock
                  )
                }
              >
                + Stock
              </button>

              <button
                className="btn-eliminar"
                onClick={() =>
                  handleEliminar(producto.id!)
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