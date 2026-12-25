import Color from "colorjs.io";
import { useState, useEffect, useContext, useRef, useMemo, memo } from "react";

import type { EntryId } from "@/features/palettes/palette";
import { filter } from "@/features/palettes/filter";

import outOfGamutUrl from "@/assets/svg/out-of-gamut.svg";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { setDefaultEditSpace } from "@/features/defaultEditSpace";
import {
	addColor,
	changeColor,
	deleteColor,
} from "@/features/palettes/palette";
import { IdContext } from "./IdContext";
import "./Entry.css";

type EntryProps = {
	id: EntryId;
	color: cssColor;
	rank: number | "-";
	setIsEditing: (isEditing: boolean) => void;
};

const Entry = memo(({ id, color, rank, setIsEditing }: EntryProps) => {
	const paletteId = useContext(IdContext);
	const dispatch = useAppDispatch();

	const f = useAppSelector((state) => state.palettes.filter);
	const filteredColor = filter(color, f);
	const filteredTarget = useAppSelector((state) => state.palettes.target);

	const rankClass = useMemo(() => {
		if (typeof rank !== "number") {
			return "none";
		} else if (rank <= 3) {
			return "great";
		} else if (rank <= 10) {
			return "good";
		} else {
			return "meh";
		}
	}, [rank]);
	const bg = (color: cssColor): React.CSSProperties => {
		return { backgroundColor: color };
	};
	return (
		<div className="entry">
			<div className={`rank ${rankClass}`}>
				<p>{rank}</p>
			</div>
			<div className="filtered-color" style={bg(filteredColor)}>
				<div className="target-color-overlay" style={bg(filteredTarget)}></div>
			</div>
			<div className="color" style={bg(color)}>
				<button onClick={() => copyCssColorToClipboard(color)}>
					<span className="icon copy">content_copy</span>
				</button>
				<button onClick={() => setIsEditing(true)}>
					<span className="icon palette">palette</span>
				</button>
				<button onClick={() => dispatch(deleteColor({ paletteId, id }))}>
					<span className="icon delete">delete</span>
				</button>
			</div>
		</div>
	);
});

type EditEntryProps = {
	initialColor: cssColor;
	submitColor: (color: cssColor) => void;
	cancel: () => void;
};

function EditEntry({ initialColor, submitColor, cancel }: EditEntryProps) {
	const defaultSpace = useAppSelector((state) => state.defaultEditSpace);
	const dispatch = useAppDispatch();
	const [color, setColor] = useState(new Color(initialColor).to(defaultSpace));
	console.log(color.space.name);
	console.log(color.space.coords);
	console.log(color.coords);

	const firstCoordRef = useRef<HTMLInputElement>(null);
	useEffect(() => {
		if (firstCoordRef.current) {
			firstCoordRef.current.focus();
		}
	}, []);

	const setCoord = (coordName: string, value: number) => {
		setColor((prev) => new Color(prev).set(coordName, value));
	};
	const setSpace = (space: string) => {
		setColor((prev) => new Color(prev).to(Color.spaces[space]));
	};
	const handleSubmit = () => {
		dispatch(setDefaultEditSpace(color.space.id));
		submitColor(color.display());
	};

	const bg = (color: cssColor): React.CSSProperties => {
		return { backgroundColor: color };
	};
	return (
		<div className="edit-entry-container">
			<div className="edit-entry">
				<div className="preview">
					<div className="now" style={bg(color.display())}></div>
					<div className="prev" style={bg(initialColor)}></div>
				</div>
				<div className="coords">
					{Object.entries(color.space.coords).map(([name, coord], index) => (
						<label className="coord" key={name}>
							<span className="label">{name.toUpperCase()}</span>
							<input
								type="number"
								min={coord.refRange?.[0] ?? 0}
								max={coord.refRange?.[1] ?? 1}
								step={(rangeWidthDigit(coord.refRange) ?? 1) / 100}
								value={no0atEnd(color.coords[index]?.toPrecision(5)) ?? 0}
								onChange={(e) => setCoord(name, parseFloat(e.target.value))}
								ref={index === 0 ? firstCoordRef : null}
							/>
						</label>
					))}
				</div>
				<div className="actions-and-warning">
					<button className="confirm" onClick={handleSubmit}>
						Confirm
					</button>
					<button className="link-button cancel" onClick={cancel}>
						Cancel
					</button>
					{!color.inGamut() && (
						<div className="out-of-gamut">
							<img src={outOfGamutUrl} alt="Out of gamut" />
						</div>
					)}
				</div>
				<select
					className="space"
					value={color.space.id}
					onChange={(e) => setSpace(e.target.value)}>
					{Object.entries(Color.spaces).map(([name, { id }]) => (
						<option key={name} value={id}>
							{name}
						</option>
					))}
				</select>
			</div>
		</div>
	);
}

function rangeWidthDigit(range: [number, number] | undefined) {
	if (!range) {
		return null;
	}
	const width = range[1] - range[0];
	const widthDigit = width.toPrecision(1).replace(/[^0\D]/, "1");
	return parseFloat(widthDigit);
}

function no0atEnd(value: string | undefined) {
	if (!value) {
		return null;
	}
	return parseFloat(value);
}

type EntryWrapperProps = {
	id: EntryId;
	color: cssColor;
	rank: number | "-";
};

const EntryWrapper = memo(({ id, color, rank }: EntryWrapperProps) => {
	const paletteId = useContext(IdContext);
	const dispatch = useAppDispatch();
	const [isEditing, setIsEditing] = useState(false);

	if (isEditing) {
		return (
			<EditEntry
				initialColor={color}
				submitColor={(color: cssColor) => {
					setIsEditing(false);
					dispatch(changeColor({ paletteId, id, color }));
				}}
				cancel={() => setIsEditing(false)}
			/>
		);
	} else {
		return (
			<Entry id={id} color={color} rank={rank} setIsEditing={setIsEditing} />
		);
	}
});

function NewEntry() {
	const paletteId = useContext(IdContext);
	const dispatch = useAppDispatch();
	const [isEditing, setIsEditing] = useState(false);
	const [savedInitialColor, saveInitialColor] = useState("#000000");

	if (isEditing) {
		return (
			<EditEntry
				initialColor={savedInitialColor}
				submitColor={(color: cssColor) => {
					setIsEditing(false);
					saveInitialColor(color);
					dispatch(addColor({ paletteId, color }));
				}}
				cancel={() => setIsEditing(false)}
			/>
		);
	} else {
		return (
			<div className="entry new">
				<button className="link-button" onClick={() => setIsEditing(true)}>
					<span className="icon">add</span>
					<span className="label">Add Color</span>
				</button>
			</div>
		);
	}
}

async function copyCssColorToClipboard(color: cssColor) {
	await navigator.clipboard.writeText(new Color(color).display());
}

export { EntryWrapper as Entry, NewEntry };
export default EntryWrapper;
