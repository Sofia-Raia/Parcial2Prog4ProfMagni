import { Routes, Route } from 'react-router-dom';
import ListaPreseleccion from './paginas/lista_preseleccion';
import ListaSeleccionFinal from './paginas/lista_seleccion_final';
import { SeleccionProvider } from './context/seleccion_context';

function Home() {
  return (
    
    <SeleccionProvider>
      <div className="min-h-screen bg-[#14141c] font-sans">
        <Routes>
          {/* La página inicial */}
          <Route path="/" element={<ListaPreseleccion />} />
          
          {/* La ruta hacia la lista definitiva */}
          <Route path="/final" element={<ListaSeleccionFinal />} />
        </Routes>
      </div>
    </SeleccionProvider>
  );
}

export default Home;

