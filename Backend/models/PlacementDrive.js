const mongoose = require("mongoose");


const placementDriveSchema = new mongoose.Schema({

    company: {
        type: String,
        required: true,
        trim: true
    },

    jobRole: {
        type: String,
        required: true,
        trim: true
    },

    driveDate: {
        type: Date,
        required: true
    },

    package: {
        type: String,
        required: true,
        trim: true
    },

    location: {
        type: String,
        required: true,
        trim: true
    },

    eligibility: {
        type: String,
        required: true,
        trim: true
    }

});


const PlacementDrive = mongoose.model(
    "PlacementDrive",
    placementDriveSchema
);


module.exports = PlacementDrive;