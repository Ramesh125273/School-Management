

require("dotenv").config();

const { sequelize } = require("../config/database");
const User = require("../models/User");
const bcrypt = require("bcryptjs");

async function createAdmin() {

    try {
        await sequelize.authenticate();
        await sequelize.sync();

        const email = "rameshauti124@gmail.com";

        const existing = await User.findOne({
            where: { email }
        });

        if (existing) {
            console.log("Admin account already exists");
            return;
        }

        const hashedPassword = await bcrypt.hash(
            "ramesh12345", 12
        );
        
        await User.create({
            name: "School Administrator", email,
            password: hashedPassword, role: "admin", 
            status: "active"
        });

        console.log("Admin created successfully");

    } catch (error) {
        console.error("Admin creation error: ", error.message );
        process.exitCode = 1;

    } finally {
        await sequelize.close();
    }
    
}

createAdmin();