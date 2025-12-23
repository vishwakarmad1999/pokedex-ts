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

  rl.on("line", async (input) => {
    const cleaned = cleanInput(input);
    let cmd = "";
    let args: string[] = [];
    if (cleaned.length > 0) {
      cmd = cleaned[0];
      args = cleaned.slice(1);
    }

    if (!commands[cmd]) {
      console.log("Unknown command");
    } else {
      try {
        await commands[cmd].callback(state, ...args);
      } catch (err) {
        console.log("error:", err);
      }
    }

    rl.prompt();
  });
}
