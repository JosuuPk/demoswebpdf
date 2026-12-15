import { createContext, useContext } from "react";
import { Palabra } from "../plan";

// Datos que algunas escenas necesitan (p. ej. texto DETRÁS de la persona).
export const Ctx = createContext<{ palabras: Palabra[]; claves: string[]; inicio: number; detras: boolean }>({ palabras: [], claves: [], inicio: 0, detras: false });
export const useCtx = () => useContext(Ctx);
