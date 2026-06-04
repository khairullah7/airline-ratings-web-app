import express from "express";
import cors from "cors";
import airlines from "../src/Data/airlines.json" with { type: "json" };

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get("/api/airlines", (req, res) => {
  res.json(airlines);
});

app.get("/api/airlines/:name", (req, res) => {
  const airline = airlines.find(
    (airline) =>
      airline.name.toLowerCase() === req.params.name.toLowerCase()
  );

  if (!airline) {
    return res.status(404).json({ error: "Airline not found" });
  }

  res.json(airline);
});

app.get("/api/reviews", (req, res) => {
  res.json([]);
});

app.post("/api/reviews", (req, res) => {
  const review = req.body;

  res.status(201).json({
    message: "Review added",
    review,
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});