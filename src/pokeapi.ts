export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";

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
    const resp = await fetch(pageURL);
    return resp.json();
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
