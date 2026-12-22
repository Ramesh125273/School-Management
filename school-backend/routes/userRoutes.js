

const express = require("express");
const router = express.Router();

const {
    getUsers,getUserById, createUser,updateUser,deleteUser
} = require("../controllers/UserController");

const {
    protect, authorize
} = require("../middleware/authMiddleware");

router.use(protect, authorize("admin"));

router.get("/", getUsers);
router.get("/:id", getUserById);
router.post("/", createUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

module.exports = router;