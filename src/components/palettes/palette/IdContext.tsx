import { createContext } from "react";
import type { Id } from "@/features/palettes/lib/paletteIds";

const IdContext = createContext<Id>(0);

export { IdContext };
