import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config();
const app = express();
app.use(cors({ origin: process.env.FRONTEND_ORIGIN?.split(",") ?? true }));
app.use(express.json());

const hasSupabase = Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
const supabase = hasSupabase
  ? createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
  : null;

app.get("/api/health", (_req, res) => res.json({
  ok: true,
  database: hasSupabase ? "supabase-configured" : "not-configured",
  service: "Qrave API"
}));

function requireDatabase(_req, res, next) {
  if (!supabase) return res.status(503).json({
    error: "Supabase is not configured. Copy .env.example to .env and add your project credentials."
  });
  next();
}

app.get("/api/menu", requireDatabase, async (_req, res) => {
  const { data, error } = await supabase.from("menu_items").select("*").order("name");
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

app.post("/api/orders", requireDatabase, async (req, res) => {
  const { student_name, student_roll, items, total, lane, queue_number } = req.body ?? {};
  if (!student_name || !student_roll || !Array.isArray(items) || !items.length ||
      !Number.isFinite(Number(total)) || !lane || !queue_number) {
    return res.status(400).json({ error: "Missing or invalid order fields." });
  }
  const token = `QR-${Date.now().toString().slice(-6)}`;
  const { data, error } = await supabase.from("orders").insert({
    token, student_name, student_roll, items, total: Number(total),
    lane, queue_number: Number(queue_number), status: "PENDING"
  }).select().single();
  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data);
});

app.get("/api/orders/:token", requireDatabase, async (req, res) => {
  const { data, error } = await supabase.from("orders")
    .select("*").eq("token", req.params.token).maybeSingle();
  if (error) return res.status(500).json({ error: error.message });
  if (!data) return res.status(404).json({ error: "Token not found." });
  res.json(data);
});

app.patch("/api/orders/:id/status", requireDatabase, async (req, res) => {
  const allowed = ["PENDING", "PREPARING", "READY", "COLLECTED", "CANCELLED"];
  const status = String(req.body?.status ?? "").toUpperCase();
  if (!allowed.includes(status)) return res.status(400).json({ error: "Invalid status." });
  const { data, error } = await supabase.from("orders").update({ status })
    .eq("id", req.params.id).select().single();
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

app.get("/api/queues", requireDatabase, async (_req, res) => {
  const { data, error } = await supabase.from("queue_status").select("*").order("queue_number");
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

const port = Number(process.env.PORT || 4000);
app.listen(port, () => console.log(`Qrave API listening on http://localhost:${port}`));
