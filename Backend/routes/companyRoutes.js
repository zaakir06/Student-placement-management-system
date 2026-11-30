const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const router = express.Router();

const {
    getCompanies,
    getCompanyById,
    createCompany,
    updateCompany
} = require("../controllers/companyController");

router.get("/",authMiddleware, getCompanies);

router.get("/:id",authMiddleware, getCompanyById);

router.post("/",authMiddleware, createCompany);

router.put("/:id",authMiddleware, updateCompany);

module.exports = router;