const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const authRoutes = require("./routes/auth.routes");

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to Tomato Live API"
  });
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Tomato Live API is running"
  });
});

app.use("/api/auth", authRoutes);

module.exports = app;
const orderRoutes = require("./routes/order.routes");

app.use("/api/orders", orderRoutes);