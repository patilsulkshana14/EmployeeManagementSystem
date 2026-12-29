import { Routes, Route, Navigate } from 'react-router-dom';

import Login from './pages/Login';
import Register from './pages/Register';
import EmployeeDashboard from './pages/EmployeeDashboard';
import MyProfile from './pages/MyProfile';
import ApplyLeave from './pages/ApplyLeave';
import HRDashboard from "./pages/HRDashboard";
import MyLeaves from "./components/MyLeaves";
import ManagerDashboard from "./components/ManagerDashboard";
import './App.css';

function App() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/login" />} />

            <Route path="/login" element={<Login />} />

            <Route path="/register" element={<Register />} />
            <Route path="/employee/dashboard" element={<EmployeeDashboard/> }/>
            <Route
                path="/employee/profile"
                element={<MyProfile />}
            />

            <Route
                path="/employee/apply-leave"
                element={<ApplyLeave />}
            />
            <Route
                path="/hr/dashboard"
                element={<HRDashboard />}
            />
            <Route path="/employee/my-leaves" element={<MyLeaves />} />
            <Route path="/manager/dashboard" element={<ManagerDashboard />} />
        </Routes>
    );
}

export default App;

