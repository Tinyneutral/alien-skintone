import { createAction, createReducer } from "@reduxjs/toolkit";
import {
	type UnknownAction,
	type Reducer as ToolkitReducer,
} from "@reduxjs/toolkit";
import reduceReducers from "reduce-reducers";

import { type Id, nextEntryIdFactory } from "./lib/paletteIds";
import { initialPalettesState, type Palettes } from "./lib/palettes";
import { reducer as paletteReducer } from "./palette";
import { reducer as targetColorReducer } from "./targetColor";
import { reducer as filterReducer } from "./filter";

const addPalette = createAction("addPalette");
const deletePalette = createAction<Id>("deletePalette");

const palettesReducer = createReducer(initialPalettesState, (builder) => {
	builder
		.addCase(addPalette, (state) => {
			const id = state._nextId();
			state.paletteIds[id] = [];
			state._nextEntryIds[id] = nextEntryIdFactory(id);
		})
		.addCase(deletePalette, (state, action) => {
			const id = action.payload;
			if (!state.paletteIds[id]) {
				throw new Error(`Palette with id ${id} does not exist`);
			}
			delete state.paletteIds[id];
			delete state._nextEntryIds[id];
		});
});

type Reducer<T> = ToolkitReducer<T, UnknownAction>;

const rootReducer = reduceReducers(
	initialPalettesState,
	palettesReducer,
	paletteReducer,
	targetColorReducer,
	filterReducer
) as Reducer<Palettes>;

export { addPalette, deletePalette, rootReducer as palettesReducer };
