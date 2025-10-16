import cors from "cors";
import express from "express";

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5172",
  })
);

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});
