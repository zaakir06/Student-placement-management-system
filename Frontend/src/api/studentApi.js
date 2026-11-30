const API_URL = `${import.meta.env.VITE_API_URL}/students`;

const getStudents = async () => {
    const token = localStorage.getItem("token");

    const response = await fetch(API_URL, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const data = await response.json();

    return data;
};

const getStudentById = async (id) => {
    const response = await fetch(`${API_URL}/${id}`);

    const data = await response.json();

    return data;
};

const createStudent = async (studentData) => {
    const token = localStorage.getItem("token");

    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(studentData)
    });

    const data = await response.json();

    return data;
};

const updateStudent = async (id, studentData) => {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(studentData)
    });

    const data = await response.json();

    return data;
};

const deleteStudent = async (id) => {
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
    getStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent
};