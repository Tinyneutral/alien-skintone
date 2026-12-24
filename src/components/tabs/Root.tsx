import { type ReactNode, useState } from "react";
import { ActiveIdContext } from "./ActiveIdContext";

type RootProps = {
	activeIdOverride?: {
		activeId: number;
		setActiveId: (id: number) => void;
	};
	children: ReactNode;
};

function Root({ children, activeIdOverride = undefined }: RootProps) {
	const [activeId, setActiveId] = useState(0);

	return (
		<ActiveIdContext.Provider
			value={activeIdOverride ?? { activeId, setActiveId }}>
			{children}
		</ActiveIdContext.Provider>
	);
}

export { Root };
