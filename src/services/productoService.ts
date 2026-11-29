import { addDoc, collection, getDocs, updateDoc, deleteDoc, doc,
    query, where, orderBy, onSnapshot, limit, startAfter,
    type DocumentData
} from "firebase/firestore";
import { db } from "../firebase";

const productosRef = collection(db, "productos");

export interface Producto {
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

export const crearProducto = async (producto: Producto) => {
  return await addDoc(productosRef, producto);
};

export const obtenerProductos = async () => {
  const snapshot = await getDocs(productosRef);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

export const actualizarProducto = async (
  id: string,
  producto: Partial<Producto>
) => {
  const productoDoc = doc(db, "productos", id);

  return await updateDoc(productoDoc, producto);
};

export const eliminarProducto = async (id: string) => {
  const productoDoc = doc(db, "productos", id);

  return await deleteDoc(productoDoc);
};

export const obtenerProductosFiltrados = async () => {
  const consulta = query(
    productosRef,
    where("categoria", "==", "Tecnologia"),
    where("stock", ">", 5),
    orderBy("stock", "desc")
  );

  const snapshot = await getDocs(consulta);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

export const suscribirProductos = (
  callback: (productos: Producto[]) => void
) => {
  return onSnapshot(productosRef, (snapshot) => {
    const productos = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Producto[];

    callback(productos);
  });
};

export const obtenerPrimeraPagina = async () => {
  const consulta = query(
    productosRef,
    orderBy("nombre"),
    limit(5)
  );

  const snapshot = await getDocs(consulta);

  return {
    productos: snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Producto[],

    ultimoDocumento:
      snapshot.docs[snapshot.docs.length - 1],
  };
};

export const obtenerSiguientePagina = async (
  ultimoDocumento: DocumentData
) => {
  const consulta = query(
    productosRef,
    orderBy("nombre"),
    startAfter(ultimoDocumento),
    limit(5)
  );

  const snapshot = await getDocs(consulta);

  return {
    productos: snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Producto[],

    ultimoDocumento:
      snapshot.docs[snapshot.docs.length - 1],
  };
};