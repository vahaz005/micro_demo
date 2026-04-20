import express from "express";

const app = express();
const PORT = 3001;

app.get("/", (req, res) => {
  res.json({
    service: "service1",
    message: "Hello from Service 1 🚀"
  });
});

app.listen(PORT, () => {
  console.log(`Service1 running on port ${PORT}`);
});