const express = require("express");
const app = express();

// Root route
app.get("/", (req, res) => {
  res.send("🚀 Hello! Your Node.js backend is running successfully.");
});

// Test API route
app.get("/api/data", (req, res) => {
  res.json({ message: "This is sample data from Node.js backend" });
});

// Port setup
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
