import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || 5173);

const mimeTypes = new Map([
  [".html", "text/html; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".mjs", "text/javascript; charset=utf-8"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".png", "image/png"],
  [".svg", "image/svg+xml"],
  [".mp4", "video/mp4"],
]);

function resolveRequestPath(url) {
  const { pathname } = new URL(url, `http://localhost:${port}`);
  const decoded = decodeURIComponent(pathname);
  const requestPath = decoded === "/" ? "/index.html" : decoded;
  const safePath = path.normalize(requestPath).replace(/^(\.\.[/\\])+/, "");
  return path.join(root, safePath);
}

function sendError(response, code, message) {
  response.writeHead(code, { "Content-Type": "text/plain; charset=utf-8" });
  response.end(message);
}

function streamFile(request, response, filePath, fileStat) {
  const type = mimeTypes.get(path.extname(filePath).toLowerCase()) || "application/octet-stream";
  const range = request.headers.range;

  if (!range) {
    response.writeHead(200, {
      "Accept-Ranges": "bytes",
      "Content-Length": fileStat.size,
      "Content-Type": type,
    });
    createReadStream(filePath).pipe(response);
    return;
  }

  const match = range.match(/^bytes=(\d*)-(\d*)$/);
  if (!match) {
    sendError(response, 416, "Invalid range");
    return;
  }

  const start = match[1] ? Number(match[1]) : 0;
  const end = match[2] ? Number(match[2]) : fileStat.size - 1;

  if (start >= fileStat.size || end >= fileStat.size || start > end) {
    response.writeHead(416, { "Content-Range": `bytes */${fileStat.size}` });
    response.end();
    return;
  }

  response.writeHead(206, {
    "Accept-Ranges": "bytes",
    "Content-Length": end - start + 1,
    "Content-Range": `bytes ${start}-${end}/${fileStat.size}`,
    "Content-Type": type,
  });
  createReadStream(filePath, { start, end }).pipe(response);
}

const server = createServer(async (request, response) => {
  try {
    const filePath = resolveRequestPath(request.url || "/");
    if (!filePath.startsWith(root)) {
      sendError(response, 403, "Forbidden");
      return;
    }

    const fileStat = await stat(filePath);
    if (!fileStat.isFile()) {
      sendError(response, 404, "Not found");
      return;
    }

    streamFile(request, response, filePath, fileStat);
  } catch (error) {
    if (error && error.code === "ENOENT") {
      sendError(response, 404, "Not found");
      return;
    }
    sendError(response, 500, "Server error");
  }
});

server.listen(port, "::", () => {
  console.log(`Little Nightmares Atlas: http://localhost:${port}/`);
});
