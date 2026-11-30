import { useEffect, useState } from "react";

import {
    createApplication,
    updateApplication
} from "../api/applicationApi";


function ApplicationForm({
    selectedApplication,
    setSelectedApplication,
    setRefreshApplications
}) {

    const [student, setStudent] = useState("");

    const [company, setCompany] = useState("");

    const [jobRole, setJobRole] = useState("");

    const [applicationDate, setApplicationDate] =
        useState("");

    const [status, setStatus] = useState("");

    const [error, setError] = useState(null);


    useEffect(() => {

        if (selectedApplication) {

            setStudent(selectedApplication.student);

            setCompany(selectedApplication.company);

            setJobRole(selectedApplication.jobRole);

            setApplicationDate(
                selectedApplication.applicationDate
                    ? selectedApplication.applicationDate.split("T")[0]
                    : ""
            );

            setStatus(selectedApplication.status);

        }

    }, [selectedApplication]);


    const handleSubmit = async (event) => {

        event.preventDefault();

        setError(null);


        const applicationData = {
            student,
            company,
            jobRole,
            applicationDate,
            status
        };


        try {

            if (selectedApplication) {

                await updateApplication(
                    selectedApplication._id,
                    applicationData
                );

                setSelectedApplication(null);

            } else {

                await createApplication(
                    applicationData
                );

            }


            setRefreshApplications(
                value => value + 1
            );


            setStudent("");
            setCompany("");
            setJobRole("");
            setApplicationDate("");
            setStatus("");


        } catch (error) {

            console.log(error);

            setError(error.message);

        }
    };


    return (
        <form onSubmit={handleSubmit}>

            <h2>
                {selectedApplication
                    ? "Update Application"
                    : "Add Application"}
            </h2>


            {error && (
                <p>{error}</p>
            )}


            <input
                type="text"
                placeholder="Student"
                value={student}
                onChange={event =>
                    setStudent(event.target.value)
                }
            />


            <input
                type="text"
                placeholder="Company"
                value={company}
                onChange={event =>
                    setCompany(event.target.value)
                }
            />


            <input
                type="text"
                placeholder="Job Role"
                value={jobRole}
                onChange={event =>
                    setJobRole(event.target.value)
                }
            />


            <input
                type="date"
                value={applicationDate}
                onChange={event =>
                    setApplicationDate(event.target.value)
                }
            />


            <input
                type="text"
                placeholder="Status"
                value={status}
                onChange={event =>
                    setStatus(event.target.value)
                }
            />


            <button type="submit">
                {selectedApplication
                    ? "Update Application"
                    : "Add Application"}
            </button>

        </form>
    );
}


export default ApplicationForm;