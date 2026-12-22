

const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }
          
        const user = await User.findOne({
            where: { email }
        });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
          
        }

            if (user.status !== "active") {
                return res.status(403).json({
                    success: false,
                    message: "Your account is inactive"
                });
            }
            
            const validPassword = await bcrypt.compare(
                password, user.password
            );

            if (!validPassword) {
                return res.status(401).json({
                    success: false,
                    message: "Invalid email or password"
                });
            }

            const token = jwt.sign(
                {
                    id: user.id,
                    role: user.role
                },
                process.env.JWT_SECRET,
                {
                    expiresIn: process.env.JWT_EXPIRES_IN || "1d"
                }
            );
          
             res.json({
                success: true,
                message: "Login successful",
                token,
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    status: user.status
                }
             });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

 exports.me = async (req, res) => {
    try {
        const user = await User.findByPk(req.user.id, {
            attributes: {
                exclude: ["password"]
            }
        });

        if (!user || user.status !== "active") {
            return res.status(401).json({
                success: false ,
                message: "User account unavailable"
            });
        }

        res.json({
            success: true,
            user
        });

 } catch (error) {
    res.status(500).json({
        success: false,
        message: error.message
    });
}
 }
