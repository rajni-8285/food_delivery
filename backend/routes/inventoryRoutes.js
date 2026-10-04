const express = require("express");

const {
    createInventoryItem,
    getInventory,
    updateInventoryItem,
    deleteInventoryItem,
} = require("../controllers/inventoryController");

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const router = express.Router();

router.use(protect, adminOnly);

router.post("/", createInventoryItem);

router.get("/", getInventory);

router.put("/:id", updateInventoryItem);

router.delete("/:id", deleteInventoryItem);

module.exports = router;