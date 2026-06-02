import { useSeleccion } from '../context/seleccion_context';

import type { Jugador } from '../modelo/Jugador';

export default function ListaSeleccionFinal() {
  const { seleccionadosFinales } = useSeleccion();

  // Agrupamos por posiciones para la mejora opcional
  const arqueros = seleccionadosFinales.filter(j => j.codigoPosicion === 'ARQ');
  const defensores = seleccionadosFinales.filter(j => j.codigoPosicion === 'DEF');
  const mediocampistas = seleccionadosFinales.filter(j => j.codigoPosicion === 'MED');
  const delanteros = seleccionadosFinales.filter(j => j.codigoPosicion === 'DEL');

  // Función auxiliar para renderizar cada bloque visualmente igual a la captura
  const renderGrupo = (titulo: string, jugadores: Jugador[]) => (
    <div className="flex flex-col items-center mb-8">
      <h3 className="text-md font-bold text-white mb-4">
        {titulo} ({jugadores.length})
      </h3>
      <div className="flex flex-col items-center space-y-1 text-gray-400 text-sm">
        {jugadores.map(j => (
          <p key={j.numero}>
            {j.numero}. {j.nombreCompleto} — {j.equipo}
          </p>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#14141c] py-10 flex flex-col items-center font-sans">
      
      {}
      <style>
        {`
          .contenedor {
            display: flex;
            flex-wrap: wrap;
            max-w: 900px;
            width: 100%;
            margin: 0 auto;
          }
          .item {
            width: 50%;
            box-sizing: border-box;
            padding: 5px;
          }
        `}
      </style>

      <h1 className="text-3xl font-bold text-white mb-12">
        Lista Definitiva — 26 Jugadores
      </h1>

      <div className="contenedor">
        <div className="item">
          {renderGrupo("Arqueros", arqueros)}
        </div>
        <div className="item">
          {renderGrupo("Defensores", defensores)}
        </div>
        <div className="item">
          {renderGrupo("Mediocampistas", mediocampistas)}
        </div>
        <div className="item">
          {renderGrupo("Delanteros", delanteros)}
        </div>
      </div>
    </div>
  );
}