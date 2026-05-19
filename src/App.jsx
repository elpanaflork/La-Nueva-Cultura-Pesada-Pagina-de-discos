import Layout from './componentes/layout/Layout';
import { Contador } from './componentes/Contador/Contador';
import ItemListContainer from './componentes/ItemListContainer/ItemListContainer';
import FormularioContainer from './componentes/formulario/FormularioContainer';
import Directorio from './componentes/equipo/Directorio';
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={
          <div className="container my-5 text-center">
            {/* Título Principal */}
            <h2 className="mb-4">Bienvenidos a Nuestra Pagina :D</h2>
            
            {/* Contenedor del texto */}
            <div className="row justify-content-center">
              <div className="col-lg-8 text-center">
                <p className="fs-5 lh-base" style={{ color: 'var(--text)', maxWidth: '750px', margin: '0 auto' }}>
                  En nuestra tienda de <strong>venta</strong>, encontrarás discos, vinilos y cd de metal y rock donde encontras ediciones raras, clásicos inconseguibles de bandas como 
                  <em> Metallica, Megadeth, Iron Maiden</em> y el underground más pesado. Si se siente en el pecho, lo tenemos acá.
                </p>
              </div>
            </div>
          </div>
        } />
        
        <Route path="/productos" element={<ItemListContainer Mensaje="Productos Destacados" />}/>
        <Route path="/nuevo-producto" element={<FormularioContainer />} />
      </Route>
    </Routes>
  );
}

export default App;