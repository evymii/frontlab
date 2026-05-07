import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import contactRoutes from "./routes/contact.routes.js";
import itemRoutes from "./routes/item.routes.js";
import noteRoutes from "./routes/note.routes.js";

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN || "*" }));
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ ok: true, message: "API is running" });
});

app.use("/api/contacts", contactRoutes);
app.use("/api/items", itemRoutes);
app.use("/api/notes", noteRoutes);

const PORT = Number(process.env.PORT) || 4000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(` Server: http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error(" Failed to start:", err);
    process.exit(1);
  });
