import { useEffect, useState } from "react";

import {
    getPlacementDrives,
    deletePlacementDrive
} from "../api/placementDriveApi";


function PlacementDriveList({
    setSelectedDrive,
    refreshDrives,
    setRefreshDrives
}) {

    const [drives, setDrives] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [error, setError] = useState(null);

    const filteredDrives = drives.filter((drive) =>
    drive.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    drive.jobRole.toLowerCase().includes(searchTerm.toLowerCase()) ||
    drive.location.toLowerCase().includes(searchTerm.toLowerCase())
);


    useEffect(() => {

        setLoading(true);
        setError(null);


        getPlacementDrives()
            .then(data => {

                setDrives(data);

                setLoading(false);

            })
            .catch(error => {

                console.log(error);

                setError(error.message);

                setLoading(false);

            });

    }, [refreshDrives]);


    const handleDelete = (driveId) => {

        deletePlacementDrive(driveId)
            .then(() => {

                setRefreshDrives(
                    value => value + 1
                );

            })
            .catch(error => {

                console.log(error);

                setError(error.message);

            });

    };


    if (loading) {
        return <p>Loading placement drives...</p>;
    }


    if (error) {
        return <p>{error}</p>;
    }


    return (
        <div>
            <input
            type="text"
            placeholder="Search placement drives..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
        />

            {filteredDrives.map(drive => (

                <div key={drive._id}>

                    <h3>
                        {drive.company}
                    </h3>

                    <p>
                        Job Role: {drive.jobRole}
                    </p>

                    <p>
                        Date: {drive.driveDate}
                    </p>

                    <p>
                        Package: {drive.package}
                    </p>

                    <p>
                        Location: {drive.location}
                    </p>

                    <p>
                        Eligibility: {drive.eligibility}
                    </p>


                    <button
                        onClick={() => {
                            setSelectedDrive(drive);
                        }}
                    >
                        Edit
                    </button>


                    <button
                        onClick={() => {
                            handleDelete(drive._id);
                        }}
                    >
                        Delete
                    </button>

                </div>

            ))}

        </div>
    );
}


export default PlacementDriveList;