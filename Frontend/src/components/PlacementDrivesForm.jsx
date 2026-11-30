import { useEffect, useState } from "react";

import {
    createPlacementDrive,
    updatePlacementDrive
} from "../api/placementDriveApi";


function PlacementDriveForm({
    selectedDrive,
    setSelectedDrive,
    setRefreshDrives
}) {

    const [company, setCompany] = useState("");
    const [jobRole, setJobRole] = useState("");
    const [driveDate, setDriveDate] = useState("");
    const [packageValue, setPackageValue] = useState("");
    const [location, setLocation] = useState("");
    const [eligibility, setEligibility] = useState("");

    const [error, setError] = useState(null);


    useEffect(() => {

        if (selectedDrive) {

            setCompany(selectedDrive.company);
            setJobRole(selectedDrive.jobRole);

            setDriveDate(
                selectedDrive.driveDate
                    ? selectedDrive.driveDate.split("T")[0]
                    : ""
            );

            setPackageValue(selectedDrive.package || "");
            setLocation(selectedDrive.location);
            setEligibility(selectedDrive.eligibility);

        }

    }, [selectedDrive]);


    const handleSubmit = async (event) => {

        event.preventDefault();

        setError(null);


        const driveData = {
            company,
            jobRole,
            driveDate,
            package: packageValue,
            location,
            eligibility
        };


        try {

            if (selectedDrive) {

                await updatePlacementDrive(
                    selectedDrive._id,
                    driveData
                );

                setSelectedDrive(null);

            } else {

                await createPlacementDrive(
                    driveData
                );

            }


            setRefreshDrives(
                value => value + 1
            );


            setCompany("");
            setJobRole("");
            setDriveDate("");
            setPackageValue("");
            setLocation("");
            setEligibility("");


        } catch (error) {

            console.log(error);

            setError(error.message);

        }
    };


    return (
        <form onSubmit={handleSubmit}>

            <h2>
                {selectedDrive
                    ? "Update Placement Drive"
                    : "Add Placement Drive"}
            </h2>


            {error && (
                <p>{error}</p>
            )}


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
                value={driveDate}
                onChange={event =>
                    setDriveDate(event.target.value)
                }
            />


            <input
                type="text"
                placeholder="Package"
                value={packageValue}
                onChange={event =>
                    setPackageValue(event.target.value)
                }
            />


            <input
                type="text"
                placeholder="Location"
                value={location}
                onChange={event =>
                    setLocation(event.target.value)
                }
            />


            <input
                type="text"
                placeholder="Eligibility"
                value={eligibility}
                onChange={event =>
                    setEligibility(event.target.value)
                }
            />


            <button type="submit">

                {selectedDrive
                    ? "Update Placement Drive"
                    : "Add Placement Drive"}

            </button>

        </form>
    );
}


export default PlacementDriveForm;