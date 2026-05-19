import Directorio from '../equipo/Directorio';
import styles from './Footer.module.css';

function Footer() {
  return (
    <footer className={`${styles.footer} text-light mt-5 pt-4`}>
      <div className="container">

        <h3 className="mb-3">Nuestro Equipo :D </h3>
        <Directorio />

        <hr />

        <p className="text-center">© La Nueva Cultura Pesada. Todos los derechos reservados</p>
      </div>
    </footer>
  );
}

export default Footer;