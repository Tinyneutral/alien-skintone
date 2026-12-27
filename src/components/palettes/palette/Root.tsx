import type { Id } from "@/features/palettes/palette";
import { IdContext } from "./IdContext";
import "./Root.css";

type PaletteProps = {
	id: Id;
	children: React.ReactNode;
};

function Root({ id, children }: PaletteProps) {
	return (
		<IdContext.Provider value={id}>
			<div className="palette">
				{children}
			</div>
		</IdContext.Provider>
	);
}

export default Root;
