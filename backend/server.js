const express = require("express");
const cors = require("cors");

const app = express();

const PORT = 5000;

// Middleware
app.use(cors({
    origin: "http://localhost:5173"
}));

// Routes
const healthRoutes = require("./routes/healthRoutes");

app.use("/api", healthRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});