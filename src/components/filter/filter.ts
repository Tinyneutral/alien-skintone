import Color from "colorjs.io";
import ColorSpace from "colorjs.io/spaces";
import type { Filter } from "@/features/palettes/filter";

type Mode = "basic" | "advanced";

type Id = string;

type Preset = {
	id: Id;
	name: string;
	space: ColorSpace;
	strengths: number[];
};

const PRESETS: { [id: Id]: Preset } = {
	"hsv-001": {
		id: "hsv-001",
		name: "brightness",
		space: Color.spaces.hsv,
		strengths: [0, 0, 1],
	},
	"hsl-001": {
		id: "hsl-001",
		name: "light strength",
		space: Color.spaces.hsl,
		strengths: [0, 0, 1],
	},
	"hsl-011": {
		id: "hsl-011",
		name: "tone",
		space: Color.spaces.hsl,
		strengths: [0, 1, 1],
	},
	"hsv-011": {
		id: "hsv-011",
		name: "vibrance",
		space: Color.spaces.hsv,
		strengths: [0, 1, 1],
	},
	"oklch-110": {
		id: "oklch-110",
		name: "vibrance",
		space: Color.spaces.oklch,
		strengths: [1, 1, 0],
	},
	"oklab-100": {
		id: "oklab-100",
		name: "light strength",
		space: Color.spaces.oklab,
		strengths: [1, 0, 0],
	},
};

const PRESET_ROWS: { head: string, ids: Id[] }[] = [
	{
		head: "Fast & Familiar",
		ids: ["hsv-001", "hsl-001", "hsl-011", "hsv-011"],
	},
	{
		head: "Accurate but Slow",
		ids: ["oklch-110", "oklab-100"],
	},
];

/**
 * @param {ColorSpace} space
 * @param {number[]} strengths
 * @returns {Id}
 */
function encodeId(space: ColorSpace, strengths: number[]) {
	if (!strengths.every(strength => strength in [0, 1])) {
		throw new TypeError('Strengths must be 0 or 1');
	}
	return `${space.id}-${strengths.join("")}`;
}

function matchPresetId(filter: Filter): Id | null {
	try {
		const currentId = encodeId(filter.space, filter.weights);
        const foundId = Object.keys(PRESETS).find(id => id === currentId);
		return foundId ?? null;
	} catch {
		return null;
	}
}

export type { Mode, Id };
export { PRESETS, PRESET_ROWS, encodeId, matchPresetId };
