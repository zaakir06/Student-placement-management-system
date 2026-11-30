const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
    student: {
        type: String,
        required: true,
        trim: true
    },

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

    applicationDate: {
        type: Date,
        required: true
    },

    status: {
        type: String,
        required: true,
        trim: true
    }
});

const Application = mongoose.model(
    "Application", 
    applicationSchema
);

module.exports = Application;