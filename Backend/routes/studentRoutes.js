const express = require("express");
const authMiddleware = require("../middleware/authMiddleware"); 
const router = express.Router();

const {
    getStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent
} = require("../controllers/studentController");


router.get("/",authMiddleware, getStudents);

router.get("/:id",authMiddleware, getStudentById);

router.post("/",authMiddleware, createStudent);

router.put("/:id",authMiddleware, updateStudent);

router.delete("/:id",authMiddleware, deleteStudent);


module.exports = router;