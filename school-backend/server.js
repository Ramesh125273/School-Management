

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { connectDB } = require("./config/database");

const app = express();

app.use(cors( {
    origin : "http://localhost:5173"
}) );

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        success:true,
        message: "School Management API Running Successfully"
    });
} );

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);

    });
};

startServer();
