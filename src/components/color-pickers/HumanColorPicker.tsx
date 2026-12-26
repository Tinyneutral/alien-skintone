import { useState } from "react";
import alienMaskUrl from "@/assets/alien-mask.svg";
import "./HumanColorPicker.css";

function HumanColorPicker({ colors10 }: { colors10: { color: string; rank: number }[] }) {
	const [selectedColorId, setSelectedColorId] = useState<number>(0);
	const selectedColor = colors10[selectedColorId]?.color ?? "#fff";
	return (
		<div className="human">
			<div className="preview">
				<img
					src={alienMaskUrl}
					alt="Human Color Picker"
					style={{ backgroundColor: selectedColor }}
				/>
				<span>Human</span>
			</div>
			<div className="grid">
				{colors10.map((entry, index) => (
					<div
						className={`item link-button ${selectedColorId === index ? " selected" : ""}`}
						key={index}
						onClick={() => setSelectedColorId(index)}>
						<span>{entry.rank}</span>
						<div className="color" style={{ backgroundColor: entry.color }} />
					</div>
				))}
			</div>
		</div>
	);
}

export default HumanColorPicker;
