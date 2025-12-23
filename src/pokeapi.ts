import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  cache: Cache;

  constructor(interval: number) {
    this.cache = new Cache(interval);
  }

  async fetchLocations(pageURL: string): Promise<LocationArea> {
    if (!pageURL) {
      console.log("You're on the first page");
      return {
        count: 0,
        next: PokeAPI.baseURL + "/location-area",
        previous: "",
        results: [],
      } as LocationArea;
    }

    let resp = this.cache.get(pageURL);
    if (resp) {
      return resp;
    }
    resp = await fetch(pageURL);
    resp = await resp.json();
    this.cache.add(pageURL, resp);
    return resp;
  }

  async exploreLocation(location: string): Promise<PokemonEncounters> {
    let resp = this.cache.get(location);
    if (resp) {
      return resp;
    }
    const locationAreaURL = `${PokeAPI.baseURL}/location-area/${location}`;
    resp = await fetch(locationAreaURL);
    resp = await resp.json();
    this.cache.add(location, resp);
    return resp;
  }

  async catchPokemon(pokemonName: string): Promise<Pokemon> {
    const pokemonURL = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
    const resp = await fetch(pokemonURL);
    return await resp.json();
  }
}

export type LocationArea = {
  count: number;
  next: string;
  previous: string;
  results: Location[];
};

export type Location = {
  name: string;
  url: string;
};

export type PokemonEncounters = {
  pokemon_encounters: PokemonEncounter[];
};

export type PokemonEncounter = {
  pokemon: Pokemon;
};

export type Pokemon = {
  name: string;
  height: number;
  weight: number;
  stats: Stat[];
  types: Type[];
};

export type Type = {
  type: {
    name: string;
  };
};

export type Stat = {
  base_stat: number;
  stat: {
    name: string;
  };
};
