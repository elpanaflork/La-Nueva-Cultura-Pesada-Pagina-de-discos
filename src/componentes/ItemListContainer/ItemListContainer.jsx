import { useEffect, useState } from "react";
import Item from "../Item/Item";

function ItemListContainer({ Mensaje }) {
    const [productos, setProductos] = useState([]);

    useEffect(() => {
        fetch("/data/productos.json")
            .then(res => res.json())
            .then(data => {
                setProductos(data);
            })
            .catch(error => console.log(error));
    }, []);

    return (
        <div className="container my-5 text-center">
            <h2 className="text-uppercase mb-5 text-white" style={{ letterSpacing: '1px' }}>
                {Mensaje}
            </h2>

            <div className="row justify-content-center">
                {productos.map(prod => (
                    <Item
                        key={prod.id}
                        nombre={prod.nombre}
                        precio={prod.precio}
                        stock={prod.stock}
                        imagen={prod.imagen}
                    />
                ))}
            </div>
        </div>
    );
}

export default ItemListContainer;