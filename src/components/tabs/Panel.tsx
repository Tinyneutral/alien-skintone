import { type ReactNode, useContext, Activity } from "react";
import { ActiveIdContext } from "./ActiveIdContext";

type PanelProps = {
	id: number;
	children: ReactNode;
};

function Panel({ id, children }: PanelProps) {
	const { activeId } = useContext(ActiveIdContext);
	return (
		<Activity mode={activeId === id ? "visible" : "hidden"}>
			{children}
		</Activity>
	);
}

export { Panel };
