import { State } from "./state.js";

export function cleanInput(input: string): string[] {
  return input
    .split(" ")
    .map((s) => s.toLowerCase().trim())
    .filter((s) => s);
}

export function startREPL(state: State) {
  const { rl, commands } = state;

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
      commands[cmd].callback(state);
    }

    rl.prompt();
  });
}
