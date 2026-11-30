import { useState } from "react";

import PlacementDriveList from "../components/PlacementDrivesList";
import PlacementDriveForm from "../components/PlacementDrivesForm";


function PlacementDrives() {

    const [selectedDrive, setSelectedDrive] = useState(null);

    const [refreshDrives, setRefreshDrives] = useState(0);


    return (
        <div>

            <h1>Placement Drives</h1>


            <PlacementDriveList
                setSelectedDrive={setSelectedDrive}
                refreshDrives={refreshDrives}
                setRefreshDrives={setRefreshDrives}
            />


            <PlacementDriveForm
                selectedDrive={selectedDrive}
                setSelectedDrive={setSelectedDrive}
                setRefreshDrives={setRefreshDrives}
            />

        </div>
    );
}


export default PlacementDrives;