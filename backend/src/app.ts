import express from "express";
import itemRoutes from "./routes/item.routes";
import { errorHandler } from "./middlewares/errorHandler";

const app = express();

app.use(express.json());

app.get("/api/v1/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/v1/items", itemRoutes);

app.use(errorHandler); // siempre al final

export default app;