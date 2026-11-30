import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getStudentById } from "../api/studentApi";

function StudentDetails() {
    const { id } = useParams();

    const [student, setStudent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        getStudentById(id)
            .then(data => {
                setStudent(data);
                setLoading(false);
            })
            .catch(error => {
                console.log(error);
                setError(error.message);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return <p>Loading student...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div>
            <h1>Student Details</h1>

            <p>Name: {student.name}</p>
            <p>Email: {student.email}</p>
            <p>Phone: {student.phone}</p>
            <p>Department: {student.department}</p>
            <p>Graduation Year: {student.graduationYear}</p>
            <p>CGPA: {student.cgpa}</p>
            <p>Placement Status: {student.placementStatus}</p>

            <p>
                Skills: {student.skills.join(", ")}
            </p>
        </div>
    );
}

export default StudentDetails; 