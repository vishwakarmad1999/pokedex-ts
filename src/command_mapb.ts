import { State } from "./state.js";

export async function commandMapb(state: State) {
  const locations = await state.pokeAPI.fetchLocations(state.prevLocationsURL);
  for (const location of locations.results) {
    console.log(location.name);
  }
  state.prevLocationsURL = locations.previous;
  state.nextLocationsURL = locations.next;
}
