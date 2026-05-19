import styles from './Nav.module.css';
import { Link } from "react-router-dom";

function Nav() {
  return (
    <nav className={styles.nav}>
      <div className="container">
        <ul className={styles.navList}>

          <li>
            <Link to="/">Inicio</Link>
          </li>

          <li>
            <Link to="/productos">Productos</Link>
          </li>

          <li>
            <Link to="/nuevo-producto">Nuevo producto</Link>
          </li>

          <li>
            <Link to="/">Contacto</Link>
          </li>

          <li>
            <Link to="/">Carrito</Link>
          </li>

        </ul>
      </div>
    </nav>
  );
}

export default Nav;