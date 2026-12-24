const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const buildDirectory = path.join(__dirname, "dist");
const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
};

function resolvePublicFile(urlPath) {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(urlPath, "http://localhost").pathname);
  } catch {
    return null;
  }

  const requestedPath = pathname === "/" ? "index.html" : pathname.slice(1);
  const filePath = path.resolve(buildDirectory, requestedPath);
  if (!filePath.startsWith(`${buildDirectory}${path.sep}`) && filePath !== path.join(buildDirectory, "index.html")) {
    return null;
  }

  return filePath;
}

const server = http.createServer((request, response) => {
  const filePath = resolvePublicFile(request.url || "/");
  if (!filePath) {
    response.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Solicitud no válida");
    return;
  }

  fs.stat(filePath, (error, stats) => {
    const resolvedPath = !error && stats.isFile() ? filePath : path.join(buildDirectory, "index.html");
    fs.readFile(resolvedPath, (readError, content) => {
      if (readError) {
        response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
        response.end("No se pudo cargar el sitio");
        return;
      }

      const extension = path.extname(resolvedPath);
      response.writeHead(200, {
        "Content-Type": mimeTypes[extension] || "application/octet-stream",
        "X-Content-Type-Options": "nosniff",
        "Referrer-Policy": "strict-origin-when-cross-origin",
      });
      response.end(content);
    });
  });
});

const port = Number(process.env.PORT) || 3000;
server.listen(port, () => {
  console.log(`INYECTANDO SALUD disponible en http://localhost:${port}`);
});
