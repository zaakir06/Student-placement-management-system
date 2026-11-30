const API_URL = `${import.meta.env.VITE_API_URL}/companies`;

const getCompanies = async () => {
    const token = localStorage.getItem("token");

    const response = await fetch(API_URL, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const data = await response.json();

    return data;
};

const getCompanyById = async (id) => {
    const response = await fetch(`${API_URL}/${id}`);

    const data = await response.json();

    return data;
};

const createCompany = async (companyData) => {
    const token = localStorage.getItem("token");

    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(companyData)
    });

    const data = await response.json();

    return data;
};

const updateCompany = async (id, companyData) => {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(companyData)
    });

    const data = await response.json();

    return data;
};

const deleteCompany = async (id) => {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const data = await response.json();

    return data;
};

export {
    getCompanies,
    getCompanyById,
    createCompany,
    updateCompany,
    deleteCompany
};