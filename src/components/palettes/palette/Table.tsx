import { memo } from "react";
import type { PaletteEntry } from "@/features/palettes/palette";
import { Entry, NewEntry } from "./Entry.tsx";
import "./Table.css";

type TableProps = {
	entries: PaletteEntry[];
	rows: number;
	groupCols: number;
};

function Table({ entries, rows, groupCols }: TableProps) {
	const groupEntries = rows * groupCols;
	const tableRow = (row: number) => {
		const start = row * groupCols;
		const trills = getTrills(start, groupCols, groupEntries, entries.length - 1);
		const isEndRow =
			Math.floor((entries.length % groupEntries) / groupCols) === row;

		return [
			...trills.map((trill) =>
				trill.map((index) => (
					<Entry
						key={`${index}`}
						id={entries[index].id}
						color={entries[index].color}
						rank={entries[index].rank}
					/>
				))
			),
			...(isEndRow ? [<NewEntry key={`${row}-new`} />] : []),
		];
	};
	const tableHeaderRow = (row: number) => <TableHeader key={`${row}-header`} />;

	const rowRange = Array.from({ length: rows }, (_, row) => row);
	const tableHeaderRows = rowRange.map(tableHeaderRow);
	const tableRows = rowRange.map(tableRow);

	return (
		<>
			<div
				className="table"
				style={{ ["--rows"]: String(rows) } as React.CSSProperties}>
				<div className="head">{tableHeaderRows.flat().map((entry) => entry)}</div>
				<div className="body">
					{tableRows.map((row, rowIndex) => (
						<div key={rowIndex} className="row">
							{row.map((entry) => entry)}
						</div>
					))}
				</div>
			</div>
		</>
	);
}

function getTrills(
	start: number,
	length: number,
	step: number,
	max: number
): number[][] {
	const trills: number[][] = [];
	for (let i = start; i <= max; i += step) {
		const trill: number[] = [];
		for (let j = i; j < i + length; j++) {
			if (j > max) {
				break;
			}
			trill.push(j);
		}
		trills.push(trill);
	}
	return trills;
}

type TableHeaderProps = {
	isTransparent?: boolean;
	ref?: React.Ref<HTMLDivElement>;
};

const TableHeader = memo(({ isTransparent, ref }: TableHeaderProps) => {
	return (
		<div
			className={`table-header${isTransparent ? " transparent" : ""}`}
			ref={ref}>
			<div className="rank">
				<p>Rank</p>
			</div>
			<div className="color">
				<p>Color</p>
			</div>
		</div>
	);
});

export { TableHeader };
export default Table;
