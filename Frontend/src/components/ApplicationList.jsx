import { useEffect, useState } from "react";

import {
    getApplications,
    deleteApplication
} from "../api/applicationApi";


function ApplicationList({
    setSelectedApplication,
    refreshApplications,
    setRefreshApplications
}) {

    const [applications, setApplications] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState(null);

    const filteredApplications = applications.filter((application) =>
    application.student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    application.company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    application.status.toLowerCase().includes(searchTerm.toLowerCase())
);


    useEffect(() => {

        setLoading(true);
        setError(null);


        getApplications()
            .then(data => {

                setApplications(data);

                setLoading(false);

            })
            .catch(error => {

                console.log(error);

                setError(error.message);

                setLoading(false);

            });

    }, [refreshApplications]);


    const handleDelete = (applicationId) => {

        deleteApplication(applicationId)
            .then(() => {

                setRefreshApplications(
                    value => value + 1
                );

            })
            .catch(error => {

                console.log(error);

                setError(error.message);

            });

    };


    if (loading) {
        return <p>Loading applications...</p>;
    }


    if (error) {
        return <p>{error}</p>;
    }


    return (
        <div>
            <input
                type="text"
                placeholder="Search applications..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
            />

            {applications.map(application => (

                <div key={application._id}>

                    <h3>
                        {application.student}
                    </h3>

                    <p>
                        Company: {application.company}
                    </p>

                    <p>
                        Job Role: {application.jobRole}
                    </p>

                    <p>
                        Application Date: {application.applicationDate}
                    </p>

                    <p>
                        Status: {application.status}
                    </p>


                    <button
                        onClick={() => {
                            setSelectedApplication(application);
                        }}
                    >
                        Edit
                    </button>


                    <button
                        onClick={() => {
                            handleDelete(application._id);
                        }}
                    >
                        Delete
                    </button>

                </div>

            ))}

        </div>
    );
}


export default ApplicationList;