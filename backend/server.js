const express = require("express");
const cors = require("cors");

const app = express();

const PORT = 5000;

// Allow requests from our React frontend
app.use(cors({
    origin: "http://localhost:5173"
}));

// First API endpoint
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "KnowledgeHub backend is running!"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});