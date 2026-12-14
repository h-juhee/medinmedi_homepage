import http from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
const types = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
};
export const server = http.createServer(async (req, res) => {
  const path = req.url.split("?")[0];
  const file = path === "/" ? "/index.html" : path;
  if (
    !/^\/(index\.html|(?:assets|js|css)\/(?:vendor\/)?[\w.-]+\.(svg|js|css))$/.test(
      file,
    )
  ) {
    res.writeHead(404).end();
    return;
  }
  try {
    const data = await readFile("dist" + file);
    res
      .writeHead(200, {
        "Content-Type": types[extname(file)] + "; charset=utf-8",
      })
      .end(data);
  } catch {
    res.writeHead(404).end();
  }
});
if (import.meta.main)
  server.listen(4173, "127.0.0.1", () => console.log("http://127.0.0.1:4173"));
