import { createContext } from "react";
import type { Id } from "@/features/palettes/palette";

const IdContext = createContext<Id>(0);

export { IdContext };
