export function cleanInput(input: string): string[] {
  return input
    .split(" ")
    .map((s) => s.toLowerCase().trim())
    .filter((s) => s);
}
