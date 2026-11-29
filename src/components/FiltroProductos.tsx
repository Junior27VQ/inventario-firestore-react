import { useState } from "react";
import { obtenerProductosFiltrados } from "../services/productoService";
import "../styles/FiltroProductos.css";

interface Producto {
  id: string;
  nombre: string;
  categoria: string;
  precio: number;
  stock: number;
}

const FiltroProductos = () => {
  const [productos, setProductos] = useState<Producto[]>([]);

  const buscarProductos = async () => {
    const data = await obtenerProductosFiltrados();
    setProductos(data as Producto[]);
  };

  return (
    <div className="filtro-container">
        <div className="filtro-card">
        <div className="filtro-header">
            <h2>Consulta Filtrada</h2>
            <p>
            Productos de Tecnologia con stock mayor a 5,
            ordenados de mayor a menor stock.
            </p>
        </div>

        <button
            className="btn-filtrar"
            onClick={buscarProductos}
        >
            Ejecutar Consulta
        </button>

        {productos.length === 0 ? (
            <div className="sin-resultados">
            No hay resultados para mostrar.
            </div>
        ) : (
            <div className="resultados-grid">
            {productos.map((producto) => (
                <div
                key={producto.id}
                className="resultado-card"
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

                <span className="stock-badge">
                    Stock: {producto.stock}
                </span>
                </div>
            ))}
            </div>
        )}
        </div>
    </div>
    );
}

export default FiltroProductos;