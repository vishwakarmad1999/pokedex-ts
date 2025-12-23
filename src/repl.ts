import { createInterface } from "node:readline";
import { getCommands } from "./get_commands.js";

export function cleanInput(input: string): string[] {
  return input
    .split(" ")
    .map((s) => s.toLowerCase().trim())
    .filter((s) => s);
}

const commands = getCommands();

export function startREPL() {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  rl.prompt();

  rl.on("line", (input) => {
    const cleaned = cleanInput(input);
    let cmd = "";
    if (cleaned.length > 0) {
      cmd = cleaned[0];
    }

    if (!commands[cmd]) {
      console.log("Unknown command");
    } else {
      commands[cmd].callback(commands);
    }

    rl.prompt();
  });
}
