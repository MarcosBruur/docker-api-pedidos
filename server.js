const http = require("node:http");
const { Pool } = require("pg");

const db = new Pool({ connectionTimeoutMillis: 3000 });

db.on("error", (error) => {
  console.error("Error en una conexión de PostgreSQL:", error.message);
});

const server = http.createServer(async (req, res) => {
  if (req.method !== "GET" || req.url !== "/health") {
    res.writeHead(404);
    res.end();
    return;
  }

  try {
    await db.query("SELECT 1");
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok", database: "connected" }));
  } catch (error) {
    console.error("Error al consultar PostgreSQL:", error.message);
    res.writeHead(503, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "error", database: "unavailable" }));
  }
});

server.listen(3000, "0.0.0.0", () => {
  console.log("API de pedidos escuchando en el puerto 3000");
});
