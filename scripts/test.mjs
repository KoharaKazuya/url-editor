import { spawn } from "node:child_process";
import { once } from "node:events";
import { preview } from "vite";

const run = async (command, args) => {
  const child = spawn(command, args, { stdio: "inherit" });
  const [code, signal] = await once(child, "exit");
  if (code !== 0) throw new Error(`${args.join(" ")} exited with ${code ?? signal}`);
};

await run(process.execPath, ["scripts/build.mjs"]);
const server = await preview({ preview: { host: "127.0.0.1", port: 4173, strictPort: true } });
try {
  for (const browser of process.argv.slice(2).length ? process.argv.slice(2) : ["chrome", "firefox"]) {
    await run(process.execPath, ["node_modules/cypress/bin/cypress", "run", "--browser", browser]);
  }
} finally {
  const closed = once(server.httpServer, "close");
  server.httpServer.close();
  await closed;
}
