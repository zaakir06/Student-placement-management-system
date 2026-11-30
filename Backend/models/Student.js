const mongoose = require("mongoose");
const express = require("express");
const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        match:  /^[A-Za-z]+$/
    },
    email: {
        type: String,
        required: true,
        unique: true,
        match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },
    phone: {
        type: String,
        required: true,
        unique: true,
        match: /^\d{10}$/
    },
    department: {
        type: String, 
        required: true,
        enum: ["ECE", "CSE", "EEE", "IT", "MECH"]
    },
    graduationYear: {
        type: Number,
        required: true
    },
    cgpa: {
        type: Number,
        required: true,
        min: 0,
        max: 10
    },
    skills: {
        type: [String],
        default: []
    },
    placementStatus: {
        type: String,
        default: "Not Placed"
    },
});
const Student = mongoose.model("Student", studentSchema); 
module.exports = Student;
