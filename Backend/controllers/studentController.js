const Student = require("../models/Student");
const mongoose = require("mongoose");


// GET all students
const getStudents = async (req, res) => {
    try {
        const students = await Student.find();

        res.json(students);

    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
};


// GET one student by ID
const getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (student === null) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json(student);

    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
}; 

// POST create a new student
const createStudent = async (req, res) => {
    try {
        const newStudent = await Student.create(req.body);

        res.status(201).json(newStudent);

    } catch (error) {
        
        // Duplicate email or phone
        if (error.code === 11000) {

            const duplicateFields = [];

            if (error.keyPattern.email) {
                duplicateFields.push("email");
            }

            if (error.keyPattern.phone) {
                duplicateFields.push("phone");
            }

            return res.status(409).json({
                message: `${duplicateFields.join(" and ")} already exists`
            });
        }


        // Required field validation
        if (error.name === "ValidationError") {

            const message = Object.values(error.errors).map(
                ValidationError=> ValidationError.message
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


// PUT update a student
// PUT update a student
const updateStudent = async (req, res) => {
    try {
        if(!mongoose.isValidObjectId(req.params.id)){
            return res.status(400).json({
                message: "Invalid student Id"
            });
        }
        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (updatedStudent === null) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json(updatedStudent);

    } catch (error) {

        // Duplicate email or phone
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email or phone already exists"
            });
        }

       if (error.name === "ValidationError") {

            const message = Object.values(error.errors).map(
                ValidationError=> ValidationError.message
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


// DELETE a student
const deleteStudent = async (req, res) => {
    try {
        if(!mongoose.isValidObjectId(req.params.id)){
            return res.status(400).json({
                message: "Invalid student Id"
            });
        }
        const deletedStudent = await Student.findByIdAndDelete(
            req.params.id
        );

        if (deletedStudent === null) {
            return res.status(404).json({
                message: "Student not found"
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
    getStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent
};