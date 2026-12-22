

const User = require("../models/User");
const bcrypt = require("bcryptjs");

// GET ALL USERS

exports.getUsers = async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: { exclude: ["password"] },
            order: [["createdAt", "DESC" ]]
        });
        
        res.json({
            success: true,
            users
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

//Get Single user

exports.getUserById = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id, {
            attributes: {exclude: ["password"] }
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json({ success: true, user });
    } catch(error) {
        res.status(500).json({message: error.message });
    }
};

// CREATE USER

exports.createUser = async (req, res) => {
    try {
        const { name, email, password, role, status} = req.body;

        if (!name || !email || !password || !role) {
            return res.status(400).json({
                message: "All required fields must be filled"
            });
        }
        
        if (password.length < 8 ) {
            return res.status(400).json({
                message: "Password must be at least 8 characters"
            });
        }

        const existingUser = await User.findOne({
            where : { email }
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Email already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const user = await User.create({
            name, email, password: hashedPassword, role,
            status: status || "active"
        });

        const safeUser = await User.findByPk(user.id, {
            attributes: { exclude: ["password"] }
        });

        res.status(201).json({
            success: true,
            message: "User created successfully",
            user: safeUser
        });

    } catch (error) {
        res.status(500).json({message: error.message });
    }
};

exports.updateUser = async (req, res) => {
    try {
        const { name, email, password, role, status } = req.body;

        const user = await User.findByPk(req.params.id);

        if(!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        if (email) {
            const existingUser = await User.findOne({
                where: { email},
            });
           
           if (existingUser && existingUser.id !==user.id) {

            return res.status(409).json({
                message: "Email already exists"
            });
           }    

        }
        
        const updates = {};

        if (name !== undefined) updates.name = name;
        if (email !== undefined) updates.email = email;
        if (role !== undefined) updates.role = role;
        if (status !== undefined) updates.status = status;

        if (password) {
            if(password.length < 8 ) {
                return res.status(400).json({
                    message: "Password must be at least 8 characters"
                });
            }

            updates.password = await bcrypt.hash(password, 12);
        }

        await user.update(updates);

        const safeUser = await User.findByPk(user.id, {
            attributes: { exclude: ["password"] }
        });

        res.json({
            success: true,
            message: "User updated successfully",
            user: safeUser
        });



    } catch (error) {
        res.status(500).json({ message: error.message });
    }      
};

//DELETE USER

exports.deleteUser = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        if (user.id === req.user.id) {
            return res.status(400).json({
                message: "You cannot delete your own account"
            });
        }

        if (user.role === "admin") {
            const adminCount = await User.count({
                where: { role: "admin", status: "active" }
            });

            if (user.status === "active" && adminCount <= 1) {
                return res.status(400).json({
                    message: "Cannot delete the last active admin"
                });
            }
        }

        await user.destroy();

        res.json({
            success: true,
            message: "User deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
