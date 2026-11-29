import { useEffect, useState } from "react";
import {
  obtenerPrimeraPagina,
  obtenerSiguientePagina,
} from "../services/productoService";

import type {
  QueryDocumentSnapshot,
  DocumentData,
} from "firebase/firestore";

import "../styles/PaginacionProductos.css";

interface Producto {
  id?: string;
  nombre: string;
  categoria: string;
  precio: number;
  stock: number;
  proveedor: {
    nombre: string;
    ciudad: string;
  };
}

const PaginacionProductos = () => {
  const [productos, setProductos] = useState<
    Producto[]
  >([]);

  const [ultimoDocumento, setUltimoDocumento] =
    useState<QueryDocumentSnapshot<DocumentData> | null>(
      null
    );

  const [cargando, setCargando] = useState(false);

  const cargarPrimeraPagina = async () => {
    setCargando(true);

    const resultado =
      await obtenerPrimeraPagina();

    setProductos(resultado.productos);

    setUltimoDocumento(
      resultado.ultimoDocumento
    );

    setCargando(false);
  };

  const cargarMasProductos = async () => {
    if (!ultimoDocumento) return;

    setCargando(true);

    const resultado =
      await obtenerSiguientePagina(
        ultimoDocumento
      );

    setProductos((prev) => [
      ...prev,
      ...resultado.productos,
    ]);

    setUltimoDocumento(
      resultado.ultimoDocumento
    );

    setCargando(false);
  };

  useEffect(() => {
  const iniciar = async () => {
    await cargarPrimeraPagina();
  };

  void iniciar();
}, []);

  return (
    <div className="paginacion-container">
      <h2>Paginación con Cursores</h2>

      <div className="paginacion-grid">
        {productos.map((producto) => (
          <div
            key={producto.id}
            className="paginacion-card"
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
          </div>
        ))}
      </div>

      <div className="paginacion-botones">
        <button
          onClick={cargarMasProductos}
          disabled={cargando}
        >
          {cargando
            ? "Cargando..."
            : "Cargar Más"}
        </button>
      </div>
    </div>
  );
};

export default PaginacionProductos;