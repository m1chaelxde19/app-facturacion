import { useState } from "react";
import type { Producto } from "../hooks/ProductoModel";
import ProductoAgreagados from "./ProductAgregados";

const Listproductos: Producto[] = [
  { id: 1, nombre: "Laptop Lenovo", precio: 3200, stock: 12 },
  { id: 2, nombre: "Mouse Inalambrico", precio: 85, stock: 40 },
  { id: 3, nombre: "Teclado Mecanico", precio: 250, stock: 18 },
  { id: 4, nombre: "Monitor 24 pulgadas", precio: 760, stock: 9 },
];

const formatoMoneda = (valor: number) =>
  new Intl.NumberFormat("es-PE", {
    style: "currency",
    currency: "PEN",
  }).format(valor);

const TableList = () => {
  const [productos, setProductos] = useState<Producto[]>([]);

  const addProducto = (producto: Producto) => {
    setProductos((prevProductos) => {
      if (prevProductos.some((item) => item.id === producto.id)) {
        return prevProductos;
      }

      return [...prevProductos, { ...producto, cantidad: 1 }];
    });
  };

  const updateCantidad = (indexToUpdate: number, cantidad: number) => {
    setProductos((prevProductos) =>
      prevProductos.map((producto, index) =>
        index === indexToUpdate
          ? {
              ...producto,
              cantidad: Math.max(
                1,
                Math.min(producto.stock, Math.trunc(cantidad)),
              ),
            }
          : producto,
      ),
    );
  };

  const removeProducto = (indexToRemove: number) => {
    setProductos((prevProductos) =>
      prevProductos.filter((_, index) => index !== indexToRemove),
    );
  };

  return (
    <div className="container-fluid p-4">
      <div className="row g-4 align-items-start">
        <div className="col-12 col-lg-8">
          <h2 className="card-title mb-3">Lista de Productos</h2>
          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle mb-0">
              <thead className="table-dark">
                <tr>
                  <th scope="col">Nombre del producto</th>
                  <th scope="col">Precio</th>
                  <th scope="col">Stock</th>
                  <th scope="col" className="text-center">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody>
                {Listproductos.map((producto) => {
                  const yaAgregado = productos.some(
                    (item) => item.id === producto.id,
                  );

                  return (
                    <tr key={producto.id}>
                      <td>{producto.nombre}</td>
                      <td>{formatoMoneda(producto.precio)}</td>
                      <td>
                        <span
                          className={`badge ${
                            producto.stock <= 10
                              ? "text-bg-danger"
                              : "text-bg-success"
                          }`}
                        >
                          {producto.stock} unidades
                        </span>
                      </td>
                      <td className="text-center">
                        <div className="d-flex justify-content-center gap-2">
                          <button
                            type="button"
                            className="btn btn-outline-success btn-sm"
                            onClick={() => addProducto(producto)}
                            disabled={yaAgregado}
                          >
                            {yaAgregado ? "Agregado" : "Agregar"}
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline-secondary btn-sm"
                          >
                            Emitir boleta
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline-primary btn-sm"
                          >
                            Emitir factura
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
        <div className="col-12 col-lg-4">
          <ProductoAgreagados
            productos={productos}
            onRemove={removeProducto}
            onUpdateCantidad={updateCantidad}
          />
        </div>
      </div>
    </div>
  );
};

export default TableList;
