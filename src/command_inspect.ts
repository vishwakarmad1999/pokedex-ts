import { State } from "./state";

export async function commandInspect(state: State, pokemonName: string) {
  if (!state.pokedex[pokemonName]) {
    console.log("you have not caught that pokemon");
    return;
  }

  const pokemon = state.pokedex[pokemonName];
  console.log(`Name: ${pokemonName}`);
  console.log(`Height: ${pokemon.height}`);
  console.log(`Weight: ${pokemon.weight}`);
  console.log(`Stats:`);
  for (const stat of pokemon.stats) {
    console.log(`\t-${stat.stat.name} ${stat.base_stat}`);
  }
  console.log(`Types:`);
  for (const type of pokemon.types) {
    console.log(`\t- ${type.type.name}`);
  }
}
