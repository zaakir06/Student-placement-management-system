import { useState } from "react";
import StudentList from "../components/StudentList";
import StudentForm from "../components/StudentForm";
import { Outlet } from "react-router-dom";

function Students() {
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [refreshStudents, setRefreshStudents] = useState(0);

    return (
        <>
            <StudentList
                setSelectedStudent={setSelectedStudent}
                refreshStudents={refreshStudents}
                setRefreshStudents={setRefreshStudents}
            />

            <StudentForm
                selectedStudent={selectedStudent}
                setSelectedStudent={setSelectedStudent}
                setRefreshStudents={setRefreshStudents}
            />

            <Outlet />
        </>
    );
}

export default Students;