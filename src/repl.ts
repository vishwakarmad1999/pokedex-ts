import { createInterface } from "node:readline";

export function cleanInput(input: string): string[] {
  return input
    .split(" ")
    .map((s) => s.toLowerCase().trim())
    .filter((s) => s);
}

export function startREPL() {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  rl.prompt();

  rl.on("line", (input) => {
    const cleaned = cleanInput(input);
    if (cleaned.length > 0) {
      console.log(`Your command was: ${cleaned[0]}`);
    }
    rl.prompt();
  });
}
