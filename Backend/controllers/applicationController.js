const Application = require("../models/Application");
const mongoose = require("mongoose");


const getApplications = async (req, res) => {
    try {
        const applications = await Application.find();

        res.json(applications);

    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
};


const getApplicationById = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid application Id"
            });
        }

        const application = await Application.findById(
            req.params.id
        );

        if (application === null) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.json(application);

    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
};


const createApplication = async (req, res) => {
    try {
        const newApplication = await Application.create(
            req.body
        );

        res.status(201).json(newApplication);

    } catch (error) {

        if (error.name === "ValidationError") {

            const message = Object.values(error.errors).map(
                ValidationError => ValidationError.message
            );

            return res.status(400).json({
                message: message.join(",")
            });
        }

        res.status(500).json({
            message: "Server error"
        });
    }
};


const updateApplication = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid application Id"
            });
        }

        const updatedApplication =
            await Application.findByIdAndUpdate(
                req.params.id,
                req.body,
                {
                    new: true,
                    runValidators: true
                }
            );

        if (updatedApplication === null) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.json(updatedApplication);

    } catch (error) {

        if (error.name === "ValidationError") {

            const message = Object.values(error.errors).map(
                ValidationError => ValidationError.message
            );

            return res.status(400).json({
                message: message.join(",")
            });
        }

        res.status(500).json({
            message: "Server error"
        });
    }
};


const deleteApplication = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid application Id"
            });
        }

        const deletedApplication =
            await Application.findByIdAndDelete(
                req.params.id
            );

        if (deletedApplication === null) {
            return res.status(404).json({
                message: "Application not found"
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
    getApplications,
    getApplicationById,
    createApplication,
    updateApplication,
    deleteApplication
};