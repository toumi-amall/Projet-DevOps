const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) =>
  res.json({ message: "Hello DevOps", node: process.version }),
);
app.get("/health", (req, res) => res.status(200).json({ status: "UP" }));

app.listen(PORT, () => console.log(`API on ${PORT}`));
