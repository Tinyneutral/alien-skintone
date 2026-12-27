import { useContext, useRef } from "react";
import { useAppDispatch } from "@/app/hooks";
import { addColors } from "@/features/palettes/palette";
import { IdContext } from "../IdContext";
import { extractPalette } from "./extractFromPhoto";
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
	addColors([
		"#fef4ec",
		"#fdefe2",
		"#fee4d3",
		"#fad8bd",
		"#f4cdac",
		"#eec19a",
		"#e1ad88",
		"#d39d77",
		"#b48464",
		"#fde7d5",
		"#fadac3",
		"#fbcdb5",
		"#f4c2a7",
		"#ebb996",
		"#d5a17f",
		"#c18f6e",
		"#ad775b",
		"#8d5d48",
		"#ffeccb",
		"#fedcac",
		"#fecf97",
		"#f7bb7f",
		"#efa86a",
		"#e69b61",
		"#db9059",
		"#ca7a47",
		"#b46132",
		"#fdf4d8",
		"#fee7bb",
		"#fedea1",
		"#fdd496",
		"#fdc383",
		"#fdb777",
		"#f8a167",
		"#f3925b",
		"#da834d",
		"#fbedc1",
		"#fae3af",
		"#fdd18e",
		"#f8c47b",
		"#f4b46c",
		"#f4a25e",
		"#e98b4b",
		"#cf7a43",
		"#9f582a",
		"#ffd598",
		"#f6cb8d",
		"#ecbb78",
		"#e0ac6b",
		"#d19652",
		"#c78640",
		"#b57839",
		"#a56a32",
		"#8c5626",
		"#fadcb7",
		"#f7cb9c",
		"#ebbc89",
		"#e2af76",
		"#c79768",
		"#a57a51",
		"#835838",
		"#6e3f23",
		"#5b250f",
		"#f6d5c2",
		"#efbc9f",
		"#e5aa88",
		"#d79972",
		"#c3885c",
		"#ab7245",
		"#8c5c38",
		"#765232",
		"#634123",
		"#f1c197",
		"#e8b07f",
		"#ce9462",
		"#c38961",
		"#b57b55",
		"#ad6e4e",
		"#966046",
		"#85523d",
		"#6d4637",
		"#f1b596",
		"#e69d7a",
		"#c8845f",
		"#b2744f",
		"#9b613c",
		"#835130",
		"#5e3e25",
		"#402b1a",
		"#2b1e13",
		"#f8b095",
		"#eb9b7a",
		"#e18b67",
		"#d0805d",
		"#c47a55",
		"#b76c4d",
		"#a56444",
		"#7b482d",
		"#45291e",
		"#e6c8a6",
		"#dbbd9b",
		"#cdab86",
		"#bc9a74",
		"#a98b69",
		"#947a5c",
		"#846a4f",
		"#6c5744",
		"#342c29",
	]);
}

export default DevButtons;
