const express = require("express");
const app = express();
require("./conn/conn"); // Database connection
const auth = require("./routes/auth");
const listRoutes = require("./routes/list"); // ✅ Correct route file

// Middleware to parse JSON
app.use(express.json());

// Default route
app.get("/", (req, res) => {
  res.send("Hello");
});

// Routes
app.use("/api/v1", auth);
app.use("/api/v1", listRoutes); // ✅ Use routes, not model

// Start the server
app.listen(1000, () => {
  console.log("Server started on port 1000");
});
