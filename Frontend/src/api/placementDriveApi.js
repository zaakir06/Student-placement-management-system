const API_URL = `${import.meta.env.VITE_API_URL}/placement-drives`;

const getPlacementDrives = async () => {
    const token = localStorage.getItem("token");

    const response = await fetch(API_URL, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const data = await response.json();

    return data;
};

const getPlacementDriveById = async (id) => {
    const response = await fetch(`${API_URL}/${id}`);

    const data = await response.json();

    return data;
};

const createPlacementDrive = async (placementDriveData) => {
    const token = localStorage.getItem("token");

    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(placementDriveData)
    });

    const data = await response.json();

    return data;
};

const updatePlacementDrive = async (id, placementDriveData) => {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(placementDriveData)
    });

    const data = await response.json();

    return data;
};

const deletePlacementDrive = async (id) => {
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

export{
    getPlacementDrives,
    getPlacementDriveById,
    createPlacementDrive,
    updatePlacementDrive,
    deletePlacementDrive
};