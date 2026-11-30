import { useState } from "react";
import CompanyList from "../components/CompanyList";
import CompanyForm from "../components/CompanyForm";

function Companies() {
    const [selectedCompany, setSelectedCompany] = useState(null);

    const [refreshCompanies, setRefreshCompanies] = useState(0);

    return (
        <div>
            <h1>Companies</h1>

            <CompanyList
                setSelectedCompany={setSelectedCompany}
                refreshCompanies={refreshCompanies}
                setRefreshCompanies= {setRefreshCompanies}
            />

            <CompanyForm
                selectedCompany={selectedCompany}
                setRefreshCompanies={setRefreshCompanies}
                setSelectedCompany= {setSelectedCompany}
            />
        </div>
    );
}

export default Companies;