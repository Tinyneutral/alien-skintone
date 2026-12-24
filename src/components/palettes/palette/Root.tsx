import type { Id } from "@/features/palettes/lib/paletteIds";

import { IdContext } from "./IdContext";
import DevButtons from "./DevButtons";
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
				<DevButtons />
			</div>
		</IdContext.Provider>
	);
}

export default Root;
