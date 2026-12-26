import { useState } from "react";
import type { Id } from "@/features/palettes/palette";

import alienSvgUrl from "@/assets/svg/alien.svg";
import { ActivePaletteIdContext } from "./ActivePaletteIdContext.tsx";
import Palettes from "@/components/palettes/Palettes.tsx";
import Filter from "@/components/filter/Filter.tsx";
import ColorPickers from "@/components/color-pickers/ColorPickers.tsx";
import "./App.css";

function App() {
	const [activeId, setActiveId] = useState<Id>(0);
	return (
		<ActivePaletteIdContext.Provider value={{ activeId, setActiveId }}>
			<Header />
			<main>
				<section className="palettes-section">
					<h2>Palettes</h2>
					<Palettes />
				</section>

				<section className="color-pickers-section">
					<h2>Color Pickers</h2>
					<ColorPickers />
				</section>

				<section className="filter-section">
					<h2>Filter</h2>
					<Filter />
				</section>
			</main>
			<DemoInfo />
			<Footer />
		</ActivePaletteIdContext.Provider>
	);
}

function Header() {
	return (
		<header>
			<div className="icon">
				<svg viewBox="0 0 20 20" aria-hidden="true">
					<image href={alienSvgUrl} width="100%" height="100%" />
				</svg>
			</div>
			<h1>Alien-skintone</h1>
		</header>
	);
}

function DemoInfo() {
	return (
		<div className="demo-info">
			<article className="en">
				How to use:
				<ol>
					<li>Load a skin tone palette, or init it.</li>
					<li>Select your character's color.</li>
					<li>Voila. Skin tones close-by are shown.</li>
				</ol>
			</article>
			<p className="en hooked">
				This is a simplified demo of Alien-skintone, a color comparer for 
				humanization. This program aids comparing non-human skin with human 
				skintones, by showing a closeness-in-filter ranking in the skintone 
				palette.
			</p>
			<article className="jp">
				使い方：
				<ol>
					<li>Init Palette 等から、人間の肌パレットを読み込みます。</li>
					<li>Color Pickers の左側の四角から、擬人化したいキャラの色を{""}
						選びます。</li>
					<li>近い色が表示されます。</li>
				</ol>
			</article>
			<p className="jp hooked">
				本作は、擬人化用の色比較ツール「Alien-skintone」のデモです。{""}
				このツールは非人間の肌と人間の肌パレットにフィルターをかけ、近い{""}
				順で順位をつけます。
			</p>
		</div>
	);
}

function Footer() {
	return (
		<footer>
			<p>
				Alien-skintone by{" "}
				<a href="https://github.com/alien-skintone">Tinyneutral</a>. All rights
				reserved.
			</p>
		</footer>
	);
}

export default App;
