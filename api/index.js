import express from "express";
import { createServer } from "node:http";
import { httpServerHandler } from "cloudflare:node";
import { env } from "cloudflare:workers";

const app = express();
app.use(express.json());

const items = [
  { id: 1, title: "การบ้านวิชาภาษาอังกฤษ" },
  { id: 2, title: "การบ้านวิชาสังคมศึกษา" },
  { id: 3, title: "การบ้านวิชาพละศึกษา" },
];

let nextId = 4;

app.get("/api/items", (req, res) => {
  res.json(items);
});

app.post("/api/items", (req, res) => {
  const title = (req.body.title || "").trim();
  if (!title) {
    res.status(400).json({ error: "title is required" });
    return;
  }
  const item = { id: nextId++, title };
  items.push(item);
  res.status(201).json(item);
});

app.put("/api/items/:id", (req, res) => {
  const item = items.find((item) => item.id === Number(req.params.id));
  if (!item) {
    res.status(404).json({ error: "not found" });
    return;
  }
  if (req.body.title !== undefined) item.title = req.body.title.trim();
  if (req.body.done !== undefined) item.done = req.body.done;
  res.json(item);
});

app.delete("/api/items/:id", (req, res) => {
  const index = items.findIndex((item) => item.id === Number(req.params.id));
  if (index === -1) {
    res.status(404).json({ error: "not found" });
    return;
  }
  items.splice(index, 1);
  res.status(204).end();
});

createServer(app).listen(8080);
export default httpServerHandler({ port: 8080 });
