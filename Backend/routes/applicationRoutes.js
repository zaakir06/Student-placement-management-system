const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const router = express.Router();

const {
    getApplications,
    getApplicationById,
    createApplication,
    updateApplication,
    deleteApplication
} = require("../controllers/applicationController");


router.get("/",authMiddleware, getApplications);

router.get("/:id",authMiddleware, getApplicationById);

router.post("/",authMiddleware, createApplication);

router.put("/:id",authMiddleware, updateApplication);

router.delete("/:id",authMiddleware, deleteApplication);


module.exports = router;