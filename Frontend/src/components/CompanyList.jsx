import { useEffect, useState } from "react";
import { getCompanies, deleteCompany } from "../api/companyApi";


function CompanyList({
    setSelectedCompany,
    refreshCompanies,
    setRefreshCompanies
}) {
    const [companies, setCompanies] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [deleteError, setDeleteError] = useState(null);

    const filteredCompanies = companies.filter((company) =>
    company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    company.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    company.industry.toLowerCase().includes(searchTerm.toLowerCase())
);

    useEffect(() => {
        setLoading(true);
        setError(null);

        getCompanies()
            .then(data => {
                setCompanies(data);
                setLoading(false);
            })
            .catch(error => {
                console.log(error);
                setError(error.message);
                setLoading(false);
            });
    }, [refreshCompanies]);

    const handleDelete = (companyId)=> {
        setDeleteError(null)
        deleteCompany(companyId)
        .then(data=>{
            console.log(data);
            setRefreshCompanies(value=> value+1);
        })
        .catch(error=>{
            console.log(error);
            setDeleteError(error.message)
        });
    }

    if (loading) {
        return <p>Loading companies...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div>
            <input 
            type="text"
            placeholder="Enter Company"
            value={searchTerm}
            onChange={(event)=>
                setSearchTerm(event.target.value)
            }/>
            {deleteError && (<p>{deleteError}</p>)}
            {filteredCompanies.map(company => (
                <div key={company._id}>
                    <h3>{company.name}</h3>
                    <button
                        onClick={() => {
                            setSelectedCompany(company);
                        }}
                    >
                        Edit
                    </button>
                    <button onClick = {()=> {
                        handleDelete(company._id);
                    }}>
                        Delete
                    </button>
                    <button onClick={()=> {
                        setSelectedCompany(company)
                    }}> view </button>
                </div>
            ))}
        </div>
    );
}

export default CompanyList;