import { useState } from "react";

import ApplicationList from "../components/ApplicationList";
import ApplicationForm from "../components/ApplicationForm";


function Applications() {

    const [selectedApplication, setSelectedApplication] =
        useState(null);

    const [refreshApplications, setRefreshApplications] =
        useState(0);


    return (
        <div>

            <h1>Applications</h1>


            <ApplicationList
                setSelectedApplication={setSelectedApplication}
                refreshApplications={refreshApplications}
                setRefreshApplications={setRefreshApplications}
            />


            <ApplicationForm
                selectedApplication={selectedApplication}
                setSelectedApplication={setSelectedApplication}
                setRefreshApplications={setRefreshApplications}
            />

        </div>
    );
}


export default Applications;