import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Students from "./pages/Students";
import StudentDetails from "./pages/StudentDetails";
import Companies from "./pages/Companies";
import ProtectedRoute from "./ProtectedRoute";
import PlacementDrive from "./pages/PlacementDrives";
import Applications from "./pages/Applications";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/login";
import Register from "./pages/register";

function App() {
    console.log(import.meta.env.VITE_API_URL);
    return (
        <Routes>
            <Route
                path="/"
                element={<Home />}
            />

            <Route
                path="/students"
                element={
                    <ProtectedRoute>
                        <Students />
                    </ProtectedRoute>
                }
            >
                <Route
                    path=":id"
                    element={
                        <ProtectedRoute>
                    <StudentDetails />
                    </ProtectedRoute>
                }
                />
            </Route>

            <Route
                path="/companies"
                element={ 
                <ProtectedRoute>
                       <Companies />
                </ProtectedRoute>
            }
            />
            <Route
            path ="/placement-drives"
            element = { 
                <ProtectedRoute>
                    <PlacementDrive/>
                </ProtectedRoute>
        }
            />
            <Route 
            path = "/applications"
            element = {
                <ProtectedRoute>
                    <Applications />
                </ProtectedRoute>
            }
            />

            <Route
            path = "/dashboard"
            element = {
                <ProtectedRoute>
                    <Dashboard />
                </ProtectedRoute>
            }
            />

            <Route
            path = "/login"
            element = {<Login />}
            />

            <Route 
            path = "/register"
            element = {<Register />}
            />
            

            
        </Routes>
    );
}

export default App;