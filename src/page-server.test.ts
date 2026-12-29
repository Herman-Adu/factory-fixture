import assert from "node:assert/strict";
import { type ChildProcess, spawn } from "node:child_process";
import { once } from "node:events";
import { type AddressInfo, createServer } from "node:net";
import { after, before, it } from "node:test";
import { fileURLToPath } from "node:url";

import { renderPage } from "./page.ts";

/** Asks the system for a port that is free now, so the test does not depend on a fixed one. */
async function freePort(): Promise<number> {
  const probe = createServer().listen(0, "127.0.0.1");
  await once(probe, "listening");
  const { port } = probe.address() as AddressInfo;
  probe.close();
  await once(probe, "close");
  return port;
}

let server: ChildProcess | undefined;
let origin: string;

before(async () => {
  const port = await freePort();
  origin = `http://localhost:${port}`;
  const script = fileURLToPath(new URL("./page-server.ts", import.meta.url));
  const child = spawn(process.execPath, [script, String(port)], {
    stdio: ["ignore", "pipe", "inherit"],
  });
  server = child;
  // The server prints a line once it is listening.
  await once(child.stdout, "data", { signal: AbortSignal.timeout(10_000) });
});

after(() => {
  server?.kill();
});

it("answers / on the given port with the page as HTML", async () => {
  const response = await fetch(`${origin}/`);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("content-type"), "text/html; charset=utf-8");
  assert.equal(await response.text(), renderPage());
});

it("answers / with the page when the URL has a query", async () => {
  const response = await fetch(`${origin}/?from=test`);
  assert.equal(response.status, 200);
  assert.equal(await response.text(), renderPage());
});

it("answers any other path with 404", async () => {
  for (const path of ["/other", "/index.html"]) {
    const response = await fetch(`${origin}${path}`);
    assert.equal(response.status, 404);
    await response.body?.cancel();
  }
});
