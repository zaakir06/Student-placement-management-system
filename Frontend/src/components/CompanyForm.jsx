import { useEffect, useState } from "react";

import {
    createCompany,
    updateCompany
} from "../api/companyApi";
import {useNavigate} from "react-router-dom";


function CompanyForm({
    selectedCompany,
    setSelectedCompany,
    setRefreshCompanies
}) {
    const navigate = useNavigate();
    const handleBack = ()=>{
        navigate("/dashboard");
    };
    const handleNext = () => {
        navigate("/placement-drives");
    }

    const [name, setName] = useState("");
    const [location, setLocation] = useState("");
    const [website, setWebsite] = useState("");
    const [industry, setIndustry] = useState("");
    const [description, setDescription] = useState("");

    const [error, setError] = useState(null);


    useEffect(() => {

        if (selectedCompany) {

            setName(selectedCompany.name);
            setLocation(selectedCompany.location);
            setWebsite(selectedCompany.website || "");
            setIndustry(selectedCompany.industry || "");
            setDescription(selectedCompany.description || "");

        }

    }, [selectedCompany]);


    const handleSubmit = async (event) => {

        event.preventDefault();

        setError(null);


        const companyData = {
            name,
            location,
            website,
            industry,
            description
        };


        try {

            if (selectedCompany) {

                await updateCompany(
                    selectedCompany._id,
                    companyData
                );

                // Exit edit mode
                setSelectedCompany(null);

            } else {

                await createCompany(companyData);

            }


            // Refresh company list
            setRefreshCompanies(
                value => value + 1
            );


            // Clear form
            setName("");
            setLocation("");
            setWebsite("");
            setIndustry("");
            setDescription("");


        } catch (error) {

            console.log(error);

            setError(error.message);

        }
    };


    return (
        <form onSubmit={handleSubmit}>

            <h2>
                {selectedCompany
                    ? "Update Company"
                    : "Add Company"}
            </h2>


            {error && (
                <p>{error}</p>
            )}


            <input
                type="text"
                placeholder="Company Name"
                value={name}
                onChange={event =>
                    setName(event.target.value)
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
                placeholder="Website"
                value={website}
                onChange={event =>
                    setWebsite(event.target.value)
                }
            />


            <input
                type="text"
                placeholder="Industry"
                value={industry}
                onChange={event =>
                    setIndustry(event.target.value)
                }
            />


            <textarea
                placeholder="Description"
                value={description}
                onChange={event =>
                    setDescription(event.target.value)
                }
            />


            <button type="submit">

                {selectedCompany
                    ? "Update Company"
                    : "Add Company"}

            </button>

            <button onClick={handleBack}>
                Back
            </button>
            <button onClick={handleNext}>
                Next
            </button>

        </form>
    );
}


export default CompanyForm;