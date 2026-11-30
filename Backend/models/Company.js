const mongoose = require("mongoose");

const companySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    location: {
        type: String,
        required: true
    },

    website: {
        type: String,
        unique: true,
        required: true
    },

    industry: {
        type: String
    },

    description: {
        type: String
    }
});

const Company = mongoose.model("Company", companySchema);

module.exports = Company;