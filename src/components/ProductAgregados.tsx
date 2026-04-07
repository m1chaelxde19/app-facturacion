import type { Producto } from "../hooks/ProductoModel";

export type props = {
  productos: Producto[];
  onRemove: (indexToRemove: number) => void;
  onUpdateCantidad: (indexToUpdate: number, cantidad: number) => void;
};

const formatoMoneda = (valor: number) =>
  new Intl.NumberFormat("es-PE", {
    style: "currency",
    currency: "PEN",
  }).format(valor);

const ProductoAgreagados = ({
  productos,
  onRemove,
  onUpdateCantidad,
}: props) => {
  const montoTotal = productos.reduce(
    (total, producto) => total + producto.precio * (producto.cantidad ?? 1),
    0,
  );

  return (
    <div className="card shadow-sm border-0 h-100">
      <div className="card-body d-flex flex-column">
        <h2 className="h4 mb-3">Productos Agregados</h2>

        {productos.length === 0 ? (
          <p className="text-muted mb-4">No hay productos agregados.</p>
        ) : (
          <ul className="list-group mb-4">
            {productos.map((producto, index) => (
              <li
                key={`${producto.id}-${index}`}
                className="list-group-item d-flex justify-content-between align-items-center gap-2"
              >
                <div>
                  <p className="mb-1 fw-semibold">{producto.nombre}</p>
                  <div className="d-flex align-items-center gap-2 mb-1">
                    <p className="mb-0 text-muted small">
                      Precio: {formatoMoneda(producto.precio)}
                    </p>
                    <input
                      type="number"
                      className="form-control form-control-sm"
                      style={{ width: "90px" }}
                      min={1}
                      max={producto.stock}
                      value={producto.cantidad ?? 1}
                      onChange={(event) =>
                        onUpdateCantidad(index, Number(event.target.value))
                      }
                    />
                  </div>
                  <p className="mb-0 text-muted small">
                    Subtotal:{" "}
                    {formatoMoneda(producto.precio * (producto.cantidad ?? 1))}
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => onRemove(index)}
                >
                  Quitar
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="border-top pt-3 mt-auto">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <span className="fw-semibold">Monto total</span>
            <span className="fs-5 fw-bold">{formatoMoneda(montoTotal)}</span>
          </div>
          <button
            type="button"
            className="btn btn-primary w-100"
            disabled={productos.length === 0}
          >
            Continuar con el pago
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductoAgreagados;
