const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const buildDirectory = path.join(__dirname, "dist");
const dataDirectory = path.join(__dirname, "data");
const ordersFile = path.join(dataDirectory, "pedidos.json");
const legacyOrdersFile = path.join(dataDirectory, "pedidos.csv");
const sessionCookie = "inyectando_admin";
const sessionLifetime = 8 * 60 * 60 * 1000;
const loginFailureWindow = 15 * 60 * 1000;
const loginFailureLimit = 5;
const loginLockoutDuration = 15 * 60 * 1000;
const sessions = new Map();
const loginFailures = new Map();
const products = [
  { id: "shampoo-crecimiento", name: "Shampoo Crecimiento & Fortalecimiento", size: "500 ml", category: "Capilar", price: 77000 },
  { id: "mascarilla-nutricion", name: "Mascarilla Nutrición & Reparación", size: "500 ml", category: "Capilar", price: 77000 },
  { id: "protector-solar", name: "Protector solar SPF 50", size: "120 g", category: "Facial", price: 77000 },
  { id: "mascarilla-arcilla", name: "Mascarilla de Arcilla Blanca", size: "200 g", category: "Facial", price: 77000 },
  { id: "contorno-ojos", name: "Contorno de Ojos", size: "25 ml", category: "Facial", price: 77000 },
  { id: "serum-aloe-vera", name: "Sérum Facial de Aloe Vera", size: "35 ml", category: "Facial", price: 77000 },
  { id: "tonico-arroz", name: "Tónico Facial de Arroz", size: "250 ml", category: "Facial", price: 77000 },
];
const orderStatuses = ["Pendiente", "En proceso", "Realizado"];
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

function parseCsv(content) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  const text = content.replace(/^\uFEFF/, "");

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (quoted) {
      if (character === '"' && text[index + 1] === '"') {
        field += '"';
        index += 1;
      } else if (character === '"') {
        quoted = false;
      } else {
        field += character;
      }
    } else if (character === '"') {
      quoted = true;
    } else if (character === ";") {
      row.push(field);
      field = "";
    } else if (character === "\n" || character === "\r") {
      if (character === "\r" && text[index + 1] === "\n") index += 1;
      row.push(field);
      if (row.some(Boolean)) rows.push(row);
      row = [];
      field = "";
    } else {
      field += character;
    }
  }
  if (field || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

function migrateLegacyOrders() {
  if (!fs.existsSync(legacyOrdersFile)) return [];
  const rows = parseCsv(fs.readFileSync(legacyOrdersFile, "utf8"));
  const expectedHeaders = ["ID pedido", "Fecha", "Nombre", "Telefono", "Correo", "Direccion", "Ciudad", "Barrio", "Notas", "Metodo de pago", "Productos", "Subtotal", "Descuento", "Total", "Estado"];
  if (rows[0]?.join(";") !== expectedHeaders.join(";")) {
    throw new Error("No se reconoce el formato de pedidos.csv; se conserva sin modificar.");
  }

  return rows.slice(1).map((row, orderIndex) => {
    if (row.length !== expectedHeaders.length) {
      throw new Error(`El pedido CSV de la fila ${orderIndex + 2} tiene columnas incompletas.`);
    }
    const [id, createdAt, name, phone, email, address, city, neighborhood, notes, paymentMethod, productsText, subtotal, discount, total, legacyStatus] = row;
    const items = productsText.split(" | ").filter(Boolean).map((entry, itemIndex) => {
      const match = entry.match(/^(\d+) x (.+?)(?: \((.+)\))?$/);
      if (!match) throw new Error(`No se puede migrar el producto de la fila ${orderIndex + 2}.`);
      const [, quantityText, nameText, size] = match;
      const product = products.find((candidate) => candidate.name === nameText);
      return {
        id: product?.id || `legacy-${orderIndex}-${itemIndex}`,
        name: nameText,
        size: size || product?.size || "",
        quantity: Number(quantityText),
        unitPrice: product?.price ?? 0,
      };
    });
    const status = legacyStatus === "Pendiente de despacho" ? "Pendiente" : orderStatuses.includes(legacyStatus) ? legacyStatus : "Pendiente";
    return {
      id,
      createdAt,
      paymentMethod,
      status,
      customer: { name, phone, email, address, city, neighborhood, notes },
      items,
      pricing: {
        unitSubtotal: Number(subtotal),
        comboSavings: Number(discount),
        total: Number(total),
      },
    };
  });
}

function readOrders() {
  fs.mkdirSync(dataDirectory, { recursive: true });
  if (!fs.existsSync(ordersFile)) {
    const migratedOrders = migrateLegacyOrders();
    writeOrders(migratedOrders);
    if (fs.existsSync(legacyOrdersFile)) fs.unlinkSync(legacyOrdersFile);
  }
  return JSON.parse(fs.readFileSync(ordersFile, "utf8"));
}

function writeOrders(orders) {
  fs.mkdirSync(dataDirectory, { recursive: true });
  const temporaryFile = `${ordersFile}.tmp`;
  fs.writeFileSync(temporaryFile, JSON.stringify(orders, null, 2), "utf8");
  fs.renameSync(temporaryFile, ordersFile);
}

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  response.end(JSON.stringify(payload));
}

function readJson(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    request.setEncoding("utf8");
    request.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) {
        reject(new Error("Solicitud demasiado grande"));
        request.destroy();
      }
    });
    request.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error("JSON inválido"));
      }
    });
  });
}

function getSession(request) {
  const cookie = request.headers.cookie
    ?.split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${sessionCookie}=`));
  const token = cookie?.slice(sessionCookie.length + 1);
  const expiresAt = token ? sessions.get(token) : null;
  if (!expiresAt || expiresAt <= Date.now()) {
    if (token) sessions.delete(token);
    return null;
  }
  return token;
}

function requireAdmin(request, response) {
  if (!getSession(request)) {
    sendJson(response, 401, { error: "Inicia sesión como administrador para continuar." });
    return false;
  }
  return true;
}

function getClientAddress(request) {
  const address = request.socket.remoteAddress || "unknown";
  return address.startsWith("::ffff:") ? address.slice(7) : address;
}

function pruneLoginFailures(now) {
  for (const [address, attempts] of loginFailures) {
    if (attempts.windowStartedAt + loginFailureWindow <= now && attempts.blockedUntil <= now) {
      loginFailures.delete(address);
    }
  }
}

function handleAdminLogin(request, response) {
  if (!process.env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD.length < 12) {
    sendJson(response, 503, { error: "Configura ADMIN_PASSWORD con al menos 12 caracteres en el servidor." });
    return;
  }
  const address = getClientAddress(request);
  const now = Date.now();
  pruneLoginFailures(now);
  const previousFailures = loginFailures.get(address);
  if (previousFailures?.blockedUntil > now) {
    const retryAfter = Math.ceil((previousFailures.blockedUntil - now) / 1000);
    response.writeHead(429, {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "Retry-After": String(retryAfter),
    });
    response.end(JSON.stringify({ error: "Demasiados intentos fallidos. Intenta de nuevo más tarde." }));
    return;
  }

  readJson(request).then(({ password }) => {
    const expected = Buffer.from(process.env.ADMIN_PASSWORD);
    const received = Buffer.from(String(password ?? ""));
    if (expected.length !== received.length || !crypto.timingSafeEqual(expected, received)) {
      const attempts = previousFailures && previousFailures.windowStartedAt + loginFailureWindow > now
        ? previousFailures
        : { windowStartedAt: now, count: 0, blockedUntil: 0 };
      attempts.count += 1;
      if (attempts.count >= loginFailureLimit) attempts.blockedUntil = Date.now() + loginLockoutDuration;
      loginFailures.set(address, attempts);
      sendJson(response, 401, { error: "La contraseña no es correcta." });
      return;
    }

    loginFailures.delete(address);
    const token = crypto.randomBytes(32).toString("base64url");
    sessions.set(token, Date.now() + sessionLifetime);
    const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
    response.setHeader("Set-Cookie", `${sessionCookie}=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${sessionLifetime / 1000}${secure}`);
    sendJson(response, 200, { authenticated: true });
  }).catch((error) => sendJson(response, 400, { error: error.message }));
}

function calculatePricing(items) {
  const quantityById = new Map(items.map(({ product, quantity }) => [product.id, quantity]));
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const facial = products.filter((product) => product.category === "Facial");
  const facialCombos = Math.min(...facial.map((product) => quantityById.get(product.id) ?? 0));
  const hairUnits = products
    .filter((product) => product.category === "Capilar")
    .reduce((sum, product) => sum + (quantityById.get(product.id) ?? 0), 0);
  const hairCombos = Math.floor(hairUnits / 3);
  const comboSavings = facialCombos * (facial.length * 77000 - 277000)
    + hairCombos * (3 * 77000 - 197000);
  return { unitSubtotal: subtotal, comboSavings, total: subtotal - comboSavings };
}

async function handleCreateOrder(request, response) {
  try {
    const order = await readJson(request);
    const customer = order.customer ?? {};
    const required = ["name", "phone", "email", "address", "city"];
    const missing = required.filter((field) => !String(customer[field] ?? "").trim() || String(customer[field]).length > 250);
    if (
      missing.length
      || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)
      || !Array.isArray(order.items)
      || order.items.length === 0
      || order.items.length > products.length
    ) {
      sendJson(response, 400, { error: "Faltan datos obligatorios del pedido." });
      return;
    }

    const normalizedItems = order.items.map((item) => ({
      product: products.find((product) => product.id === item.id),
      quantity: item.quantity,
    }));
    if (
      normalizedItems.some(({ product, quantity }) => !product || !Number.isInteger(quantity) || quantity < 1 || quantity > 50)
      || new Set(order.items.map(({ id }) => id)).size !== order.items.length
    ) {
      sendJson(response, 400, { error: "Hay productos o cantidades no válidas en el pedido." });
      return;
    }
    const orderId = `IS-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString("hex").toUpperCase()}`;
    const createdAt = new Date().toISOString();
    const savedOrder = {
      id: orderId,
      createdAt,
      paymentMethod: "Contraentrega",
      status: "Pendiente",
      customer: Object.fromEntries(
        ["name", "phone", "email", "address", "city", "neighborhood", "notes"]
          .map((field) => [field, String(customer[field] ?? "").trim().slice(0, 500)]),
      ),
      items: normalizedItems.map(({ product, quantity }) => ({
        id: product.id,
        name: product.name,
        size: product.size,
        quantity,
        unitPrice: product.price,
      })),
      pricing: calculatePricing(normalizedItems),
    };
    const orders = readOrders();
    orders.unshift(savedOrder);
    writeOrders(orders);
    sendJson(response, 201, { orderId });
  } catch (error) {
    sendJson(response, 400, { error: error.message || "No se pudo registrar el pedido." });
  }
}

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
  const url = new URL(request.url || "/", "http://localhost");

  if (request.method === "POST" && url.pathname === "/api/orders") {
    handleCreateOrder(request, response);
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/admin/login") {
    handleAdminLogin(request, response);
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/admin/session") {
    sendJson(response, 200, { authenticated: Boolean(getSession(request)) });
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/admin/logout") {
    const token = getSession(request);
    if (token) sessions.delete(token);
    response.setHeader("Set-Cookie", `${sessionCookie}=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0`);
    sendJson(response, 200, { authenticated: false });
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/admin/orders") {
    if (!requireAdmin(request, response)) return;
    try {
      sendJson(response, 200, { orders: readOrders() });
    } catch (error) {
      sendJson(response, 500, { error: error.message || "No se pudieron cargar los pedidos." });
    }
    return;
  }

  const statusMatch = url.pathname.match(/^\/api\/admin\/orders\/([^/]+)\/status$/);
  if (request.method === "PATCH" && statusMatch) {
    if (!requireAdmin(request, response)) return;
    readJson(request).then(({ status }) => {
      if (!orderStatuses.includes(status)) {
        sendJson(response, 400, { error: "El estado seleccionado no es válido." });
        return;
      }
      const orders = readOrders();
      const order = orders.find((item) => item.id === decodeURIComponent(statusMatch[1]));
      if (!order) {
        sendJson(response, 404, { error: "No se encontró el pedido." });
        return;
      }
      order.status = status;
      order.updatedAt = new Date().toISOString();
      writeOrders(orders);
      sendJson(response, 200, { order });
    }).catch((error) => sendJson(response, 400, { error: error.message }));
    return;
  }

  if (url.pathname.startsWith("/api/")) {
    sendJson(response, 404, { error: "No se encontró esta ruta de API." });
    return;
  }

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
