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
