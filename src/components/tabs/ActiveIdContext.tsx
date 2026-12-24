import { createContext } from "react";

const ActiveIdContext = createContext<{
	activeId: number;
	setActiveId: (id: number) => void;
}>({
	activeId: 0,
	setActiveId: () => {},
});

export { ActiveIdContext };
