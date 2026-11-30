const PlacementDrive = require("../models/PlacementDrive");
const mongoose = require("mongoose");


// GET all placement drives
const getPlacementDrives = async (req, res) => {
    try {
        const placementDrives = await PlacementDrive.find();

        res.json(placementDrives);

    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
};


// GET one placement drive by ID
const getPlacementDriveById = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid placement drive Id"
            });
        }

        const placementDrive = await PlacementDrive.findById(
            req.params.id
        );

        if (placementDrive === null) {
            return res.status(404).json({
                message: "Placement drive not found"
            });
        }

        res.json(placementDrive);

    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
};


// POST create a new placement drive
const createPlacementDrive = async (req, res) => {
    try {
        const newPlacementDrive = await PlacementDrive.create(
            req.body
        );

        res.status(201).json(newPlacementDrive);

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


// PUT update a placement drive
const updatePlacementDrive = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid placement drive Id"
            });
        }

        const updatedPlacementDrive =
            await PlacementDrive.findByIdAndUpdate(
                req.params.id,
                req.body,
                {
                    new: true,
                    runValidators: true
                }
            );

        if (updatedPlacementDrive === null) {
            return res.status(404).json({
                message: "Placement drive not found"
            });
        }

        res.json(updatedPlacementDrive);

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


// DELETE a placement drive
const deletePlacementDrive = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid placement drive Id"
            });
        }

        const deletedPlacementDrive =
            await PlacementDrive.findByIdAndDelete(
                req.params.id
            );

        if (deletedPlacementDrive === null) {
            return res.status(404).json({
                message: "Placement drive not found"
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
    getPlacementDrives,
    getPlacementDriveById,
    createPlacementDrive,
    updatePlacementDrive,
    deletePlacementDrive
};