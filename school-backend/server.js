
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { sequelize } = require("./config/database");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "School Management API Running"
    });
});

// Authentication API
app.use("/api/auth", authRoutes);

// User Management API
app.use("/api/users", userRoutes);

const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        await sequelize.authenticate();
        console.log("MySQL Connected Successfully");

        await sequelize.sync();
        console.log("Database Tables Synchronized");

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("Server Error:", error.message || error.name);
        if (error.parent?.code) {
            console.error("Details:", error.parent.code);
        } else if (!error.message) {
            console.error(error);
        }
        process.exit(1);
    }
}

startServer();