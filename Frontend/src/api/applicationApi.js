const API_URL = `${import.meta.env.VITE_API_URL}/applications`;

const getApplications = async () => {
    const token = localStorage.getItem("token");

    const response = await fetch(API_URL, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const data = await response.json();

    return data;
};

const getApplicationById = async (id) => {
    const response = await fetch(`${API_URL}/${id}`);

    const data = await response.json();

    return data;
};

const createApplication = async (applicationData) => {
    const token = localStorage.getItem("token");

    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(applicationData)
    });

    const data = await response.json();

    return data;
};

const updateApplication = async (id, applicationData) => {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(applicationData)
    });

    const data = await response.json();

    return data;
};

const deleteApplication = async (id) => {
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
    getApplications,
    getApplicationById,
    createApplication,
    updateApplication,
    deleteApplication
};