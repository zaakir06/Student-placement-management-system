import { useEffect, useState } from "react";

import {
    createStudent,
    updateStudent
} from "../api/studentApi";
import "./studentForm.css";
import { useNavigate } from "react-router-dom";


function StudentForm({
    selectedStudent,
    setSelectedStudent,
    setRefreshStudents
}) {

    const navigate = useNavigate();
    const handleBack = ()=>{
        navigate("/dashboard");
    }

    const [student, setStudent] = useState({
        name: "",
        email: "",
        phone: "",
        department: "",
        graduationYear: "",
        cgpa: ""
    });


    useEffect(() => {

        if (selectedStudent) {

            setStudent({
                name: selectedStudent.name || "",
                email: selectedStudent.email || "",
                phone: selectedStudent.phone || "",
                department: selectedStudent.department || "",
                graduationYear: selectedStudent.graduationYear || "",
                cgpa: selectedStudent.cgpa || ""
            });

        }

    }, [selectedStudent]);


    const handleSubmit = async (event) => {

        event.preventDefault();

        try {

            if (selectedStudent) {

                await updateStudent(
                    selectedStudent._id,
                    student
                );

            } else {

                await createStudent(student);

            }


            setStudent({
                name: "",
                email: "",
                phone: "",
                department: "",
                graduationYear: "",
                cgpa: ""
            });


            setSelectedStudent(null);

            setRefreshStudents(value => value + 1);

        } catch (error) {

            console.log(error);

        }


    };


    return (

        <form onSubmit={handleSubmit}>

            <h2>
                {selectedStudent
                    ? "Edit Student"
                    : "Add Student"}
            </h2>

            <label htmlFor="name">Name:</label>


            <input
                type="text"
                className="student-input"
                placeholder="Enter student name"
                value={student.name}
                onChange={(event) =>
                    setStudent({
                        ...student,
                        name: event.target.value
                    })
                }
            />
            <label htmlFor="email">Email:</label>


            <input
                type="email"
                className="student-email"
                placeholder="Enter email"
                value={student.email}
                onChange={(event) =>
                    setStudent({
                        ...student,
                        email: event.target.value
                    })
                }
            />
            <label htmlFor="phone">Phone:</label>


            <input
                type="text"
                className="student-phone"
                placeholder="Enter phone number"
                value={student.phone}
                onChange={(event) =>
                    setStudent({
                        ...student,
                        phone: event.target.value
                    })
                }
            />
            <label htmlFor="department">Department:</label>


            <input
                type="text"
                className="student-department"
                placeholder="Enter department"
                value={student.department}
                onChange={(event) =>
                    setStudent({
                        ...student,
                        department: event.target.value
                    })
                }
            />
            <label htmlFor="graduationYear">Graduation Year:</label>


            <input
                type="number"
                className="student-graduation-year"
                placeholder="Enter graduation year"
                value={student.graduationYear}
                onChange={(event) =>
                    setStudent({
                        ...student,
                        graduationYear: event.target.value
                    })
                }
            />
            <label htmlFor="cgpa">CGPA:</label>


            <input
                type="number"
                className="student-cgpa"
                placeholder="Enter CGPA"
                value={student.cgpa}
                onChange={(event) =>
                    setStudent({
                        ...student,
                        cgpa: event.target.value
                    })
                }
            />


            <button type="submit">
                {selectedStudent
                    ? "Update Student"
                    : "Add Student"}
            </button>

            <button onClick={handleBack}>
                Back
            </button>

        </form>

    );
}


export default StudentForm;