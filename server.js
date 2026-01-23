const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve public folder

app.use(express.static(__dirname));

// Test API
app.get("/api/test", (req, res) => {
  res.json({ message: "Backend connected successfully ✅" });
});

// Contact API (future use)
app.post("/api/contact", (req, res) => {
  res.json({ success: true });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
