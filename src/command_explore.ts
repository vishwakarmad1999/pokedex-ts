import { State } from "./state.js";

export async function commandExplore(state: State, location: string) {
  if (!location) {
    console.log("Please enter a location to explore!");
    return;
  }
  console.log(`Exploring ${location}`);
  const pokemonEncounters = await state.pokeAPI.exploreLocation(location);
  console.log("Found Pokemon:");
  for (const pokemon of pokemonEncounters.pokemon_encounters) {
    console.log(pokemon.pokemon.name);
  }
}
