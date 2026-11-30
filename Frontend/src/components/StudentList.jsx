import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getStudents, deleteStudent} from "../api/studentApi";
import Button from "./Button";

function StudentList({
    setSelectedStudent,
    refreshStudents,
    setRefreshStudents
}) {
    const navigate= useNavigate();
    const [students, setStudents] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedStudentId, setSelectedStudentId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [deleting, setDeleting] = useState(false);
    const [deletingStudentId, setDeletingStudentId] = useState(null);

    const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.department.toLowerCase().includes(searchTerm.toLowerCase())
);

    useEffect(() => {
        const selectedStudent = students.find(
            student => student._id === selectedStudentId
        );

        setSelectedStudent(selectedStudent);
    }, [selectedStudentId, students, setSelectedStudent]);

    useEffect(() => {
        setError(null);
        setLoading(true);
        getStudents()
            .then(data => {
                setStudents(data);
                setLoading(false);
            })
            .catch(error => {
                console.log(error);
                setError(error.message);
                setLoading(false);
            });
    }, [refreshStudents]);

    const handleDelete = (studentId) => {
        const confirmed = confirm(
            "Are you sure you want to delete this student?"
        );

        if (!confirmed) {
            return;
        }

        setDeleting(true);
        setDeletingStudentId(studentId);
        deleteStudent(studentId)
        .then(()=> {
            setRefreshStudents(value => value + 1);
                setDeleting(false);
                setDeletingStudentId(null);
        })
            .catch(error => {
                console.log(error);
                setError(error.message);
                setDeleting(false);
                setDeletingStudentId(null);
            });

        console.log(url);
    };

    return (
        <div>
            <h1>Students</h1>
            <input type="text"
            placeholder="Search Student"
            value={searchTerm}
            onChange={(event)=>
                setSearchTerm(event.target.value)              
            } />

            {loading && <p>Loading students...</p>}

            {error && <p>{error}</p>}

            {filteredStudents.map(student => (
                <div key={student._id}>
                    <h2>{student.name}</h2>
                    <Button text = "View" onClick={()=> {
                        navigate(`/students/${student._id}`);
                    }}/> 

                    <button
                        onClick={() => {
                            setSelectedStudentId(student._id);
                        }}
                    >
                        Edit
                    </button>

                    <Button text=
                         {
                            deleting && deletingStudentId === student._id
                            ? "Deleting..."
                            : "Delete"
                         }
                         onClick={()=>{
                            handleDelete(student._id);
                         }}
                         disabled={deleting}
                         />
                        
                </div>
            ))}
        </div>
    );
}

export default StudentList;