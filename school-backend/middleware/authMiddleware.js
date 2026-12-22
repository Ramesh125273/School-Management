
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
     try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Authentication required"
            });
        }

        const token = authHeader.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                message: "Authentication required"
            });
        }

        const decoded = jwt.verify(
            token, process.env.JWT_SECRET
        );

        const user = await User.findByPk(decoded.id);

        if (!user || user.status !== "active") {
            return res.status(401).json({
                message: "Account unavailable"
            });
        }

        req.user = {
            id: user.id,
            role: user.role,
            email: user.email
        };
         
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }   

};

 const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({
                message: "You do not have permission"
            });
        }

        next();
    };
 };

 module.exports = {
    protect, authorize
 };