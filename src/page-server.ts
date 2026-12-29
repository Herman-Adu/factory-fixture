import { createServer } from "node:http";

import { renderPage } from "./page.ts";

const port = Number(process.argv[2]);

const server = createServer((request, response) => {
  // `URL.parse` gives null for a malformed target, where `new URL` would throw and stop the server.
  const url = URL.parse(`http://localhost${request.url}`);
  if (url?.pathname !== "/") {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found\n");
    return;
  }
  response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  response.end(renderPage());
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Listening on http://localhost:${port}/`);
});
