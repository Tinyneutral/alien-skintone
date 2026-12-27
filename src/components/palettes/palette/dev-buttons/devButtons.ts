import Color from "colorjs.io";

const MIN_PIXEL_RATIO = 0.33;

type PaletteColor = {
	r: number;
	g: number;
	b: number;
};

function rgbKey(color: PaletteColor): string {
	return `${color.r},${color.g},${color.b}`;
}

function keyToRgb(key: string): PaletteColor {
	const [r, g, b] = key.split(",").map(Number);
	return { r, g, b };
}

/**
 * @param {File} file
 * @returns {Promise<{ r: number[], g: number[], b: number[], a: number[] }>}
 */
async function imageFileToRgba(file: File) {
	if (!(file instanceof File)) {
		throw new TypeError("Expected a File object");
	}
	const bitmap = await createImageBitmap(file);

	try {
		const c = document.createElement("canvas");
		const ctx = c.getContext("2d")!;
		const w = bitmap.width;
		const h = bitmap.height;

		c.width = w;
		c.height = h;
		ctx.drawImage(bitmap, 0, 0, w, h);
		const { data } = ctx.getImageData(0, 0, w, h);

		const r = data.filter((_, i) => i % 4 === 0);
		const g = data.filter((_, i) => i % 4 === 1);
		const b = data.filter((_, i) => i % 4 === 2);
		const a = data.filter((_, i) => i % 4 === 3);
		return { r, g, b, a };
	} finally {
		bitmap.close();
	}
}

/**
 * @param {File} imageFile
 * @returns {Promise<Map<string, number>>}
 */
async function countPixelColors(imageFile: File) {
	/** @type {Map<string, number>} */
	const counts = new Map();

	const { r, g, b, a } = await imageFileToRgba(imageFile);
	const pixels = r.length;
	for (let i = 0; i < pixels; i++) {
		if (a[i] === 0) {
			continue;
		}

		const key = rgbKey({ r: r[i], g: g[i], b: b[i] });
		counts.set(key, (counts.get(key) ?? 0) + 1);
	}

	return counts;
}

/**
 * @param {Map<string, number>} counts
 * @param {number} rate
 * @returns {Map<string, number>}
 */
function filterByRatio(counts: Map<string, number>, rate: number) {
	if (counts.size === 0) {
		return new Map();
	}

	/* 
		When the border color is the same as the palette color, 
		the top count will greatly exceed the normal palette color count, so the filter overshoots.
		Thus, (if there's more than one color) the second max count is used to determine the threshold.
	*/
	const top2 = [...counts.values()].reduce(
		(top2, count) => {
			if (count > top2[0]) {
				top2[1] = top2[0];
				top2[0] = count;
			} else if (count > top2[1]) {
				top2[1] = count;
			}
			return top2;
		},
		{ 0: 0, 1: 0 }
	);
	const normalPaletteColorCount = top2[1] === 0 ? top2[0] : top2[1];
	const threshold = Math.floor(normalPaletteColorCount * rate);

	for (const [key, count] of counts.entries()) {
		if (count < threshold) {
			counts.delete(key);
		}
	}
	return counts;
}

/**
 * @param {File} imageFile
 * @returns {Promise<cssColor[]>} colors
 */
async function extractPalette(imageFile: File): Promise<cssColor[]> {
	const uniqueColorCounts = await countPixelColors(imageFile);
	const filteredColorCounts = filterByRatio(
		uniqueColorCounts,
		MIN_PIXEL_RATIO
	);
	return Array.from(filteredColorCounts.keys()).map((key) => {
		const { r, g, b } = keyToRgb(key);
		return new Color("srgb", [r / 255, g / 255, b / 255]).display();
	});
}

const DEFAULT_PALETTE = [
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
]

export { extractPalette, DEFAULT_PALETTE };