import express from "express";

const app = express();

app.use(express.json()); // permite leer JSON en req.body

app.get("/api/v1/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

export default app;