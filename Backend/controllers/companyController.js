const Company = require("../models/Company");
const mongoose = require("mongoose");


// GET all companies
const getCompanies = async (req, res) => {
    try {
        const companies = await Company.find();

        res.json(companies);

    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
};


// GET one company by ID
const getCompanyById = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid company Id"
            });
        }

        const company = await Company.findById(req.params.id);

        if (company === null) {
            return res.status(404).json({
                message: "Company not found"
            });
        }

        res.json(company);

    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
};


// POST create a new company
const createCompany = async (req, res) => {
    try {
        const newCompany = await Company.create(req.body);

        res.status(201).json(newCompany);

    } catch (error) {

        // Required field validation
        if (error.name === "ValidationError") {

            const message = Object.values(error.errors).map(
                ValidationError => ValidationError.message
            );

            return res.status(400).json({
                message: message.join(",")
            });
        }

        // Other server error
        res.status(500).json({
            message: "Server error"
        });
    }
};


// PUT update a company
const updateCompany = async (req, res) => {
    try {

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid company Id"
            });
        }

        const updatedCompany = await Company.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (updatedCompany === null) {
            return res.status(404).json({
                message: "Company not found"
            });
        }

        res.json(updatedCompany);

    } catch (error) {

        // Required field validation
        if (error.name === "ValidationError") {

            const message = Object.values(error.errors).map(
                ValidationError => ValidationError.message
            );

            return res.status(400).json({
                message: message.join(",")
            });
        }

        // Other server error
        res.status(500).json({
            message: "Server error"
        });
    }
};


// DELETE a company
const deleteCompany = async (req, res) => {
    try {

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid company Id"
            });
        }

        const deletedCompany = await Company.findByIdAndDelete(
            req.params.id
        );

        if (deletedCompany === null) {
            return res.status(404).json({
                message: "Company not found"
            });
        }

        res.status(204).send();

    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
};


module.exports = {
    getCompanies,
    getCompanyById,
    createCompany,
    updateCompany,
    deleteCompany
};