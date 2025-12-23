import { State } from "./state";

export async function commandPokedex(state: State) {
  if (!Object.keys(state.pokedex).length) {
    console.log("You haven't caught any pokemons yet.");
    return;
  }

  console.log("Your Pokedex:");
  for (const pokemon in state.pokedex) {
    console.log(`\t-${pokemon}`);
  }
}
