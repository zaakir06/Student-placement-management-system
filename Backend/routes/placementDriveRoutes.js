const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const router = express.Router();

const {
    getPlacementDrives,
    getPlacementDriveById,
    createPlacementDrive,
    updatePlacementDrive,
    deletePlacementDrive
} = require("../controllers/placementDriveController");

router.get("/",authMiddleware, getPlacementDrives);

router.get("/:id",authMiddleware, getPlacementDriveById);

router.post("/",authMiddleware, createPlacementDrive);

router.put("/:id",authMiddleware, updatePlacementDrive);

router.delete("/:id",authMiddleware, deletePlacementDrive);

module.exports = router;