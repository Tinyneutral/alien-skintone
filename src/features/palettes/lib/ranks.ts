import Color, { type Coords } from "colorjs.io";
import ColorSpace from "colorjs.io/spaces";
import { type EntryId } from "./paletteIds";

type Closeness = number;
type Rank = number;
type ZeroTint = Coords;
type Space = ColorSpace;
type Weight = number;
type Filter = {
	zeroTint: ZeroTint;
	space: Space;
	weights: Weight[];
};

type Ranks = {
	ranks: { [key: EntryId]: Rank };
	closenesses: { [key: EntryId]: Closeness };
	rawTarget: cssColor;
	target: cssColor;
	filter: Filter;
};

const initialRanks: Ranks = {
	ranks: {},
	closenesses: {},
	rawTarget: "#2caf5a",
	target: "#949494",
	filter: {
		zeroTint: [0, 0, 0],
		space: Color.spaces.oklab,
		weights: [1, 0, 0],
	},
};

/**
 * A zero tint is a black color with the hue value set.
 * If a color space isolates its hue (e.g. hsl, Oklch), this color retains its hue value.
 * If a color space doesn't (e.g. rgb, Oklab), the hue value is lost (all values will be 0).
 * Thus, it can be used to determine if a color space isolates its hue.
 * @param color {cssColor}
 * @param {Filter} filter
 * @returns {ZeroTint}
 */
function zeroTintify(color: cssColor, { space }: Filter): ZeroTint {
	const zero = space.getMinCoords();
	const blackWithHue = new Color("lch", [0, 0, 180]).to(space);
	if (blackWithHue.coords.every((value, i) => value === zero[i])) {
		return zero;
	}
	
	const hueFlag = blackWithHue.coords.map((value, i) => value !== zero[i]);
	return new Color(color).to(space).coords.map(
		(value, i) => hueFlag[i] ? value : zero[i]
	) as ZeroTint;
}

/**
 * Applies a coord multiplier (weight) to a color.
 * @param {cssColor} color
 * @param {Filter} filter
 * @returns {cssColor}
 */
function filter(color: cssColor, { zeroTint, space, weights }: Filter): cssColor {
	let weightedColor = new Color(color).to(space);
	weightedColor.coords.forEach((value: number | null, index: number) => {
		if (value === null) return;
		const directedColor = weightedColor.clone();
		directedColor.coords[index] = zeroTint[index];
		weightedColor = directedColor.mix(weightedColor, weights[index], {space: space.id});
	});
	return weightedColor.display();
}

/**
 * @param {cssColor} sColor1
 * @param {cssColor} sColor2
 * @returns {Closeness} deltaE
 */
function distance(sColor1: cssColor, sColor2: cssColor): Closeness {
	const color1 = new Color(sColor1);
	const color2 = new Color(sColor2);
	return color1.deltaEOK(color2);
}

function closeness(source: cssColor, target: cssColor, f: Filter): Closeness {
	const feature = filter(source, f);
	return distance(feature, target);
}

/**
 * Get ranks, closest first. Duplicates are marked as the same rank.
 * @param closenesses { [key: EntryId]: closeness }
 * @returns { [key: EntryId]: rank }
 */
function rank(closenesses: { [key: EntryId]: Closeness }): {
	[key: EntryId]: Rank;
} {
	const rankMap = Object.entries(closenesses)
		.map(([entryId, closeness]) => ({ entryId, closeness }))
		.sort((a, b) => a.closeness - b.closeness)
		.map((entry, index) => ({ ...entry, rank: index + 1 }));
	const rankMapWithTies = rankMap;
	for (let i = 1; i < rankMap.length; i++) {
		const current = rankMapWithTies[i];
		const prev = rankMapWithTies[i - 1];
		if (current.closeness === prev.closeness) {
			current.rank = prev.rank;
		}
	}
	return Object.fromEntries(
		rankMapWithTies.map((entry) => [entry.entryId, entry.rank])
	);
}

export type { Closeness, Rank, Ranks, Space, Weight, Filter };
export { initialRanks, closeness, filter, rank, zeroTintify };
