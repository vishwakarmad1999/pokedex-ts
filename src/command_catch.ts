import { State } from "./state.js";

export async function commandCatch(state: State, pokemonName: string) {
  if (!pokemonName) {
    console.log("Pokemon name is required!");
    return;
  }

  console.log(`Throwing a Pokeball at ${pokemonName}...`);
  const pokemon = await state.pokeAPI.catchPokemon(pokemonName);
  console.log(`${pokemonName} was caught!`);
  state.pokedex[pokemonName] = pokemon;
}
