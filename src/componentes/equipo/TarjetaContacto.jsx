import styles from './TarjetaContacto.module.css';

function TarjetaContacto({ nombre, email, puesto, imagen }) {
  return (
    // Reemplazamos las columnas fijas por un ancho del 20%
    <div className="px-2 mb-3" style={{ width: '20%', minWidth: '200px' }}>
      <div className="card text-bg-dark text-center h-100">
        <img 
          src={imagen} 
          className={styles.avatar} 
          alt={nombre} 
        />

        <div className="card-body">
          <h6>{nombre}</h6>
          <p className="mb-1">{puesto}</p>
          <small>{email}</small>
        </div>
      </div>
    </div>
  );
}

export default TarjetaContacto;