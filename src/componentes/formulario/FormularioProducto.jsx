import styles from './FormularioProducto.module.css';

function FormularioProducto({ datosForm, manejarCambio, manejarEnvio, manejarCambioImagen }) {
  return (
    <div className={styles.contenedor}>
      <form onSubmit={manejarEnvio} className={styles.form}>
        <h2>Agregar Nuevo Producto</h2>
        
        <div className={styles.grupoControl}>
          <label>Nombre del Producto</label>
          <input 
            type="text" 
            name="nombre"
            className={styles.input} 
            value={datosForm.nombre}
            onChange={manejarCambio}
            placeholder="Ej: La Nueva Cultura Pesada"
            required
          />
        </div>

        <div className={styles.grupoControl}>
          <label>Precio ($)</label>
          <input 
            type="number" 
            name="precio"
            className={styles.input} 
            value={datosForm.precio}
            onChange={manejarCambio}
            placeholder="0.00"
            required
          />
        </div>

        <div className={styles.grupoControl}>
          <label>Stock Inicial</label>
          <input 
            type="number" 
            name="stock"
            className={styles.input} 
            value={datosForm.stock}
            onChange={manejarCambio}
            placeholder="Cantidad disponible"
            required
          />
        </div>

        <div className={styles.grupoControl}>
          <label>Portada del Disco</label>
          <input 
            type="file" 
            className={styles.input} 
            onChange={manejarCambioImagen}
            accept="image/*"
            required
          />
        </div>

        <button type="submit" className={styles.boton}>
          Guardar Producto
        </button>
      </form>
    </div>
  );
}

export default FormularioProducto;