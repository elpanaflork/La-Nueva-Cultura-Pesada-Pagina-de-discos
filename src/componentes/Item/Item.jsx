import { useState } from "react";

function Item({ nombre, precio, stock, imagen }) {

    const [esFavorito, setEsFavorito] = useState(false);
    const [cantidad, setCantidad] = useState(1);

    const sumar = () => {
        if (cantidad < stock) {
            setCantidad(cantidad + 1);
        }
    };

    const restar = () => {
        if (cantidad > 1) {
            setCantidad(cantidad - 1);
        }
    };

    const CompraClick = () => {
        alert(`Agregaste ${cantidad} ${nombre}(s) al carrito`);
    };

    const marcarComoFavorito = () => {
        setEsFavorito(!esFavorito);
    };

    return (
        <div className="col-md-4 mb-4">
            <div className="card bg-dark text-white h-100 border-secondary">

                <img
                    src={imagen}
                    className="card-img-top"
                    alt={nombre}
                    style={{ objectFit: 'cover', height: '250px' }}
                />

                <div className="card-body d-flex flex-column justify-content-between">
                    <div>
                        <h5 className="card-title fw-bold">
                            {nombre}
                        </h5>
                        <p className="fs-5 text-secondary">${precio}</p>
                        <p className="small text-muted">Stock disponible: {stock}</p>
                    </div>

                    <div>
                        <div className="input-group mb-3 mx-auto" style={{ maxWidth: "140px" }}>
                            <button className="btn btn-outline-light" onClick={restar}>-</button>
                            <input
                                type="text"
                                className="form-control text-center bg-dark text-white border-secondary"
                                value={cantidad}
                                readOnly
                            />
                            <button className="btn btn-outline-light" onClick={sumar}>+</button>
                        </div>

                        <div className="d-flex justify-content-between align-items-center mt-3">
                            <button
                                className="btn btn-outline-light text-uppercase fw-bold"
                                onClick={CompraClick}
                            >
                                Comprar
                            </button>

                            <span
                                onClick={marcarComoFavorito}
                                style={{ cursor: 'pointer', fontSize: '1.5rem', color: esFavorito ? '#ffc107' : '#6c757d' }}
                            >
                                {esFavorito ? "★" : "☆"}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Item;