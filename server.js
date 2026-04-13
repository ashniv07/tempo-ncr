const express        = require("express");
const cors           = require("cors");
const path           = require("path");
const attributeRoutes = require("./routes/attributes");
const tempoRoutes    = require("./routes/tempo");

const app = express();

// --- Middleware ---
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// --- Routes ---
app.use("/api", attributeRoutes);    // internal demo UI
app.use("/tempo", tempoRoutes);      // Tempo dynamic-dropdown endpoint

// Catch-all: serve the demo UI for any non-API route
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// --- Global error handler ---
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

// Listen only when run directly (local dev).
// Vercel imports this file as a module and uses the exported app.
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Tempo Attribute Filter running at http://localhost:${PORT}`);
    console.log(`  GET /api/accounts`);
    console.log(`  GET /api/tasks?account=<name>`);
    console.log(`  GET /tempo/tasks?accountKey=<name>`);
  });
}

module.exports = app;
