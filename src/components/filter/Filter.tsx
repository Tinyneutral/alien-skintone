import { useContext, useState } from "react";
import Color from "colorjs.io";

import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { ActivePaletteIdContext } from "@/components/ActivePaletteIdContext.tsx";
import { selectPaletteEntries } from "@/features/palettes/palette";
import type { PaletteEntry } from "@/features/palettes/palette";
import {
	changeFilterSpace,
	changeFilterWeights,
	filter,
	// type Filter as FilterType,
} from "@/features/palettes/filter";
import { matchPresetId, PRESETS, PRESET_ROWS, type Mode } from "./filter.ts";
import "./Filter.css";

function Filter() {
	const [mode, setMode] = useState<Mode>("basic");

	return (
		<div className="filter">
			<ModeBar mode={mode} setMode={setMode} />
			<div className="main">
				<Preview />
				{mode === "basic" && <PresetTable />}
				{mode === "advanced" && <AdvancedControls />}
			</div>
		</div>
	);
}

function ModeBar({
	mode,
	setMode,
}: {
	mode: Mode;
	setMode: (mode: Mode) => void;
}) {
	return (
		<div className="mode">
			<p
				className={mode === "basic" ? "active" : undefined}
				onClick={() => setMode("basic")}>
				Basic
			</p>
			<div className="divider" />
			<p
				className={mode === "advanced" ? "active" : undefined}
				onClick={() => setMode("advanced")}>
				Advanced
			</p>
		</div>
	);
}

function Preview() {
	const targetColor = useAppSelector((state) => state.targetColor);

	const { activeId } = useContext(ActivePaletteIdContext);
	const paletteEntries = useAppSelector(selectPaletteEntries)[activeId];
	const topColor = paletteEntries
		.slice() // deleting this will cause mutation of paletteEntries
		.find((color: PaletteEntry) => color.rank === 1)?.color;
	const baseColor = topColor ?? targetColor;

	const currentFilter = useAppSelector((state) => state.palettes.filter);
	const filteredBase = filter(baseColor, currentFilter);
	const filteredTarget = filter(targetColor, currentFilter);

	function bg(color: cssColor) {
		return { backgroundColor: color };
	}
	return (
		<div className="preview">
			<div className="colors">
				<div className="base" style={bg(baseColor)}>
					<div className="target" style={bg(targetColor)} />
				</div>
			</div>
			<div className="divider" />
			<div className="colors filtered">
				<div className="base" style={bg(filteredBase)}>
					<div className="target" style={bg(filteredTarget)} />
				</div>
			</div>
			<div className="divider" />
			<div className="colors">
				<div className="base" style={bg(baseColor)}>
					<div className="target" style={bg(targetColor)} />
				</div>
			</div>
		</div>
	);
}

function PresetTable() {
	const dispatch = useAppDispatch();
	const currentFilter = useAppSelector((state) => state.palettes.filter);
	const selectedId = matchPresetId(currentFilter);

	return (
		<div className="preset-table">
			{PRESET_ROWS.map((row) => (
				<div className="row" key={row.head}>
					<p className="head">{row.head}</p>
					{row.ids.map((id) => {
						const preset = PRESETS[id];
						return (
							<div
								className={`item${selectedId === id ? " selected" : ""}`}
								key={id}
								onClick={() => {
									dispatch(changeFilterSpace(preset.space));
									dispatch(changeFilterWeights(preset.strengths));
								}}>
								<p className="title">{preset.name}</p>
								<p className="id">{id}</p>
							</div>
						);
					})}
				</div>
			))}
		</div>
	);
}

function AdvancedControls() {
	const dispatch = useAppDispatch();
	const currentFilter = useAppSelector((state) => state.palettes.filter);
	const coordNames = Object.keys(currentFilter.space.coords);

	return (
		<div className="advanced-controls">
			<select
				className="space"
				value={currentFilter.space.id}
				onChange={({ target: { value: id } }) => {
					dispatch(changeFilterSpace(Color.spaces[id]));
				}}>
				{Array.from(new Set(Object.values(Color.spaces))).map((space) => (
					<option key={space.id} value={space.id}>
						{space.name}
					</option>
				))}
			</select>
			<div className="coords">
				{currentFilter.weights.map((weight, index) => (
					<div className="coord" key={coordNames[index]}>
						<p className="title">{coordNames[index]}</p>
						<input
							className="slider"
							type="range"
							min={0}
							max={1}
							step={0.01}
							value={weight}
							style={{"--value": `${weight * 100}%`} as React.CSSProperties}
							onChange={({ target: { value } }) => {
								dispatch(
									changeFilterWeights(
										currentFilter.weights.with(
											index,
											parseFloat(value)
										)
									)
								);
							}}
						/>
						<label>
							<input
							className="value"
							type="number"
							min={0}
							max={100}
							step={1}
							value={Math.round(weight * 100)}
							onChange={({ target: { value } }) => {
								const percent = parseFloat(value);
								if (Number.isNaN(percent)) return;
								dispatch(
									changeFilterWeights(
										currentFilter.weights.with(
											index,
											Math.min(1, Math.max(0, percent / 100))
										)
									)
								);
							}}
							/>%
						</label>
					</div>
				))}
			</div>
		</div>
	);
}

export default Filter;
