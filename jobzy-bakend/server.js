const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require("./routes/auth");
const jobRoutes = require("./routes/jobs");

app.use("/auth", authRoutes);
app.use("/jobs", jobRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("Jobzy backend running");
});

// Start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
