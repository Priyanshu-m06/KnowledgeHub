require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

const PORT = 5000;

// CORS middleware
app.use(cors({
    origin: "http://localhost:5173"
}));

// Add this line here
app.use(express.json());

// Import routes
const healthRoutes = require("./routes/healthRoutes");
const aiRoutes = require("./routes/aiRoutes");

// Register routes
app.use("/api", healthRoutes);
app.use("/api", aiRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});