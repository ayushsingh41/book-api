const express = require("express");
const cors = require("cors");
const bookRoutes = require("./routes/bookRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// Middleware
app.use(cors()); // enable cross-origin requests
app.use(express.json()); // parse JSON body

// Routes
app.use("/api/books", bookRoutes);

// Welcome route
app.get("/", (req, res) => {
  res.send("<h1>📚 Book API is Running...</h1><p>Use <b>/api/books</b> to access endpoints.</p>");
});

// Error handler
app.use(errorHandler);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
