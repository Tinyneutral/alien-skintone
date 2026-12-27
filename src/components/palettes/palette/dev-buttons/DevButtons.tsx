import { useContext, useRef } from "react";
import { useAppDispatch } from "@/app/hooks";
import { addColors } from "@/features/palettes/palette";
import { IdContext } from "../IdContext";
import { extractPalette, DEFAULT_PALETTE } from "./devButtons";
import "./DevButtons.css";

function DevButtons() {
	const id = useContext(IdContext);
	const dispatch = useAppDispatch();
	const dispatchAddColors = (colors: cssColor[]) =>
		dispatch(addColors({ paletteId: id, colors }));

	const handleInit = () => {
		initPalette(dispatchAddColors);
	};
	const importImageInputRef = useRef<HTMLInputElement>(null);
	const handleImportImage = async (
		event: React.ChangeEvent<HTMLInputElement>
	) => {
		const file = event.target.files?.[0];
		if (file) {
			const colors = await extractPalette(file);
			dispatchAddColors(colors);
		}
		event.target.value = "";
	};

	return (
		<div className="dev">
			<p>DEMO ONLY</p>
			<p>
				<label>
					<button className="link-button" onClick={handleInit}>
						Init Palette
					</button>{" "}
					palette made by _izz_ ({" "}
					<a
						href="https://pin.it/69lsNiOWB"
						target="_blank"
						rel="noopener noreferrer">
						Pinterest link
					</a>{" "}
					)
				</label>
			</p>
			<p>
				<label>
					<button
						className="link-button"
						type="button"
						onClick={() => importImageInputRef.current?.click()}>
						Import Palette from Image
					</button>
					<input
						ref={importImageInputRef}
						type="file"
						accept="image/*"
						onChange={handleImportImage}
						hidden
					/>
				</label>
			</p>
		</div>
	);
}

function initPalette(addColors: (colors: cssColor[]) => void) {
	addColors(DEFAULT_PALETTE);
}

export default DevButtons;
