import { useContext } from "react";
import { useAppSelector } from "@/app/hooks";
import { selectPaletteEntries } from "@/features/palettes/palette";
import { ActivePaletteIdContext } from "@/components/ActivePaletteIdContext.tsx";

import AlienColorPicker from "./AlienColorPicker.tsx";
import HumanColorPicker from "./HumanColorPicker.tsx";
import "./ColorPickers.css";

function ColorPickers() {
	const { activeId } = useContext(ActivePaletteIdContext);
	const paletteEntries = useAppSelector(selectPaletteEntries)[activeId];
	const top10Colors = paletteEntries
		.slice() // deleting this will cause mutation of paletteEntries
		.filter((color) => color.rank <= 10)
		.sort((a, b) => a.rank - b.rank)
		.slice(0, 10)
		.map((color) => {
			return {
				color: color.color,
				rank: color.rank,
			};
		});

	return (
		<div className="color-pickers">
			<AlienColorPicker />
			<HumanColorPicker colors10={top10Colors} />
		</div>
	);
}

export default ColorPickers;
