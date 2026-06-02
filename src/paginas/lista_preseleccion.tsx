import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSeleccion } from '../context/seleccion_context';

export default function ListaPreseleccion() {
  const {
    preseleccionados,
    seleccionadosFinales,
    moverASeleccionados,
    moverAPreseleccionados,
    puedeCargarListaFinal
  } = useSeleccion();

  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleCargarLista = () => {
    // Validamos usando el método del contexto
    const validacion = puedeCargarListaFinal();
    
    if (validacion) {
      // Si hay error (no son 26 o no cumplen posiciones), mostramos el mensaje
      setError(validacion);
    } else {
      // Si pasa, limpiamos error y redirigimos
      setError(null);
      navigate('/final');
    }
  };

  return (
    <div className="min-h-screen bg-[#14141c] text-gray-300 flex flex-col items-center py-8 font-sans">
      
      <div className="flex w-full max-w-5xl justify-center mb-6">
        {/* Columna Izquierda: Preseleccionados */}
        <div className="w-1/2 flex flex-col items-center border-r border-gray-700">
          <h2 className="text-lg font-bold text-white mb-6">
            Preseleccionados ({preseleccionados.length})
          </h2>
          <div className="w-full flex flex-col items-center space-y-2 max-h-[75vh] overflow-y-auto">
            {preseleccionados.map((j) => (
              <button
                key={j.numero}
                onClick={() => moverASeleccionados(j)}
                className="hover:text-white transition text-sm"
              >
                {j.nombreCompleto} — {j.posicion}
              </button>
            ))}
          </div>
        </div>

        {/* Columna Derecha: Seleccionados */}
        <div className="w-1/2 flex flex-col items-center border-l border-gray-700">
          <h2 className="text-lg font-bold text-white mb-6">
            Seleccionados ({seleccionadosFinales.length})
          </h2>
          <div className="w-full flex flex-col items-center space-y-2 max-h-[75vh] overflow-y-auto">
            {seleccionadosFinales.map((j) => (
              <button
                key={j.numero}
                onClick={() => moverAPreseleccionados(j)}
                className="hover:text-white transition text-sm"
              >
                {j.nombreCompleto} — {j.posicion}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mensaje de error de validación */}
      {error && (
        <p className="text-red-500 font-bold mb-4">{error}</p>
      )}

      {/* Botón Inferior */}
      <button
        onClick={handleCargarLista}
        className="bg-gray-400 text-black px-6 py-2 font-bold hover:bg-gray-300 transition"
      >
        Cargar Lista Final
      </button>
    </div>
  );
}