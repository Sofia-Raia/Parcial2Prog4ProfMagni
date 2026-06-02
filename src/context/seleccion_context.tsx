import { createContext, useState, useContext, useEffect } from 'react';
import type { Jugador } from '../modelo/Jugador'; 
import prelistaData from '../data/prelista.json';
import type { ReactNode } from 'react';

// Definimos la forma de nuestro contexto
interface SeleccionContextType {
  preseleccionados: Jugador[];
  seleccionadosFinales: Jugador[];
  moverAPreseleccionados: (jugador: Jugador) => void;
  moverASeleccionados: (jugador: Jugador) => void;
  puedeCargarListaFinal: () => string | null;
}

export const SeleccionContext = createContext<SeleccionContextType | undefined>(undefined);

export const SeleccionProvider = ({ children }: { children: ReactNode }) => {
  const [preseleccionados, setPreseleccionados] = useState<Jugador[]>([]);
  const [seleccionadosFinales, setSeleccionadosFinales] = useState<Jugador[]>([]);

  // Cargamos la lista inicial desde el JSON al montar el contexto
  useEffect(() => {
    setPreseleccionados(prelistaData as Jugador[]);
  }, []);

  const moverASeleccionados = (jugador: Jugador) => {
    setPreseleccionados((prev) => prev.filter((j) => j.numero !== jugador.numero));
    setSeleccionadosFinales((prev) => [...prev, jugador]);
  };

  const moverAPreseleccionados = (jugador: Jugador) => {
    setSeleccionadosFinales((prev) => prev.filter((j) => j.numero !== jugador.numero));
    setPreseleccionados((prev) => [...prev, jugador]);
  };

  const puedeCargarListaFinal = (): string | null => {
    if (seleccionadosFinales.length !== 26) {
      return "La lista no cumple los requisitos por posición, debe modificarla";
    }

    const arqueros = seleccionadosFinales.filter(j => j.codigoPosicion === 'ARQ').length;
    const defensores = seleccionadosFinales.filter(j => j.codigoPosicion === 'DEF').length;
    const mediocampistas = seleccionadosFinales.filter(j => j.codigoPosicion === 'MED').length;
    const delanteros = seleccionadosFinales.filter(j => j.codigoPosicion === 'DEL').length;

    if (arqueros !== 3 || defensores < 6 || mediocampistas < 6 || delanteros < 4) {
      return "La lista no cumple los requisitos por posición, debe modificarla";
    }

    return null;
  };

  return (
    <SeleccionContext.Provider value={{
      preseleccionados,
      seleccionadosFinales,
      moverAPreseleccionados,
      moverASeleccionados,
      puedeCargarListaFinal
    }}>
      {children}
    </SeleccionContext.Provider>
  );
};

export const useSeleccion = () => {
  const context = useContext(SeleccionContext);
  if (!context) {
    throw new Error("useSeleccion debe usarse dentro de un SeleccionProvider");
  }
  return context;
};