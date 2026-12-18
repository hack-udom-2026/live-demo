import express from "express";
import { createServer } from "node:http";
import { httpServerHandler } from "cloudflare:node";
import { env } from "cloudflare:workers";

const app = express();
app.use(express.json());

let tableReady;
function ensureTable() {
  if (!tableReady) {
    tableReady = env.DB.prepare(
      "CREATE TABLE IF NOT EXISTS items (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, done INTEGER NOT NULL DEFAULT 0)"
    ).run();
  }
  return tableReady;
}

app.get("/api/items", async (req, res) => {
  await ensureTable();
  const { results } = await env.DB.prepare("SELECT * FROM items ORDER BY id").all();
  res.json(results);
});

app.post("/api/items", async (req, res) => {
  await ensureTable();
  const title = (req.body.title || "").trim();
  if (!title) {
    res.status(400).json({ error: "title is required" });
    return;
  }
  const { results } = await env.DB.prepare(
    "INSERT INTO items (title) VALUES (?) RETURNING *"
  ).bind(title).all();
  res.status(201).json(results[0]);
});

app.put("/api/items/:id", async (req, res) => {
  await ensureTable();
  const title = req.body.title === undefined ? null : req.body.title.trim();
  const done = req.body.done === undefined ? null : (req.body.done ? 1 : 0);
  const { results } = await env.DB.prepare(
    "UPDATE items SET title = COALESCE(?, title), done = COALESCE(?, done) WHERE id = ? RETURNING *"
  ).bind(title, done, Number(req.params.id)).all();
  if (results.length === 0) {
    res.status(404).json({ error: "not found" });
    return;
  }
  res.json(results[0]);
});

app.delete("/api/items/:id", async (req, res) => {
  await ensureTable();
  const result = await env.DB.prepare("DELETE FROM items WHERE id = ?")
    .bind(Number(req.params.id)).run();
  if (result.meta.changes === 0) {
    res.status(404).json({ error: "not found" });
    return;
  }
  res.status(204).end();
});

createServer(app).listen(8080);
export default httpServerHandler({ port: 8080 });
