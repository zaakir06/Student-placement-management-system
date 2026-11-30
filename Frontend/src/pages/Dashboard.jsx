import { useEffect, useState } from "react";

import { getStudents } from "../api/studentApi";
import { getCompanies } from "../api/companyApi";
import { getPlacementDrives } from "../api/placementDriveApi";
import { getApplications } from "../api/applicationApi";
import "./Dashboard.css";
import { useNavigate } from "react-router-dom";

function Dashboard() {
    const navigate = useNavigate();

    const handleLogout = ()=> {
        localStorage.removeItem("token");
        navigate("/login");
    };
    const [studentCount, setStudentCount] = useState(0);
    const [companyCount, setCompanyCount] = useState(0);
    const [driveCount, setDriveCount] = useState(0);
    const [applicationCount, setApplicationCount] = useState(0);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    

    useEffect(() => {
        setLoading(true);
        setError(null);

        Promise.all([
            getStudents(),
            getCompanies(),
            getPlacementDrives(),
            getApplications()
        ])
            .then(([students, companies, drives, applications]) => {
                setStudentCount(students.length);
                setCompanyCount(companies.length);
                setDriveCount(drives.length);
                setApplicationCount(applications.length);

                setLoading(false);
            })
            .catch(error => {
                console.log(error);
                setError(error.message);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <p>Loading dashboard...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div>
            <h1 className="title">Placement Management Dashboard</h1>
            <button className="logout-button" onClick={handleLogout}>Logout</button>
            <div className="dashboard-buttons">
            <button onClick={()=> navigate("/students")}>Students</button>
            <button onClick={()=> navigate("/companies")}>Company</button>
            <button onClick={()=> navigate("/applications")}>Application</button>
            <button onClick={()=> navigate("/placement-drives")}>Placement Drives</button>
            </div>
            <div className="dashboard-grid">
                <div><h2>Students</h2>
                <p>{studentCount}</p></div>
                <div><h2>Companies</h2>
                <p>{companyCount}</p></div>
               <div><h2>Placement Drives</h2>
                <p>{driveCount}</p></div>
                <div><h2>Applications</h2>
                <p>{applicationCount}</p></div>
                    </div>
        </div>
    );
}

export default Dashboard; 