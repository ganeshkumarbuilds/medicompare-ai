import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
} from "react-router-dom";

import Home from "./pages/Home";

import { lazy, Suspense, useEffect } from "react";
import { startKeepAlive } from "./utils/keepAlive";


const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));

const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const AdminBookings = lazy(() => import("./pages/AdminBookings"));

const Hospitals = lazy(() => import("./pages/Hospitals"));
const HospitalForm = lazy(() => import("./pages/HospitalForm"));
const EditHospital = lazy(() => import("./pages/EditHospital"));
const AdminServices = lazy(() => import("./pages/AdminServices"));
const AdminImages = lazy(() => import("./pages/AdminImages"));
const AdminHospitalDetails = lazy(() => import("./pages/AdminHospitalDetails"));

const HospitalDetails = lazy(() => import("./pages/HospitalDetails"));

const Compare = lazy(() => import("./pages/Compare"));
const Profile = lazy(() => import("./pages/Profile"));
const AiChat = lazy(() => import("./pages/AiChat"));
const Map = lazy(() => import("./pages/Map"));
const Recommendations = lazy(() => import("./pages/Recommendations"));

const Booking = lazy(() => import("./pages/Booking"));
const BookingStatus = lazy(() => import("./pages/BookingStatus"));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const AdminProtectedRoute = ({ children }) => {
    const token = localStorage.getItem("adminToken");
    const role = localStorage.getItem("adminRole");

    if (!token || role !== "ADMIN") {
        return <Navigate to="/admin/login" replace />;
    }

    return children;
};


const UserProtectedRoute = ({ children }) => {
    const token =
        localStorage.getItem("token") ||
        localStorage.getItem("userToken");

    const role =
        localStorage.getItem("role") ||
        localStorage.getItem("userRole");

    if (!token || role !== "USER") {
        return <Navigate to="/login" replace />;
    }

    return children;
};


function App() {
    useEffect(() => {
        startKeepAlive();
    }, []);

    return (
        <BrowserRouter>
            <Suspense fallback={<main role="status" className="p-8 text-center">Loading MediCompare?</main>}>
            <Routes>

                {/* Public */}
                <Route path="/" element={<Home />} />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                {/*
                    Legacy admin bookmark: the login page is now
                    unified, so admins sign in through /login too.
                */}
                <Route
                    path="/admin/login"
                    element={<Login />}
                />


                {/* ================= USER ================= */}

                <Route
                    path="/hospitals"
                    element={
                        <UserProtectedRoute>
                            <Hospitals />
                        </UserProtectedRoute>
                    }
                />

                <Route
                    path="/hospitals/:id"
                    element={
                        <UserProtectedRoute>
                            <HospitalDetails />
                        </UserProtectedRoute>
                    }
                />

                <Route
                    path="/compare"
                    element={
                        <UserProtectedRoute>
                            <Compare />
                        </UserProtectedRoute>
                    }
                />

                <Route
                    path="/ai-chat"
                    element={
                        <UserProtectedRoute>
                            <AiChat />
                        </UserProtectedRoute>
                    }
                />
                <Route path="/forgot-password" element={<ForgotPassword />} />
<Route path="/reset-password" element={<ResetPassword />} />

                <Route
                    path="/map"
                    element={
                        <UserProtectedRoute>
                            <Map />
                        </UserProtectedRoute>
                    }
                />

                <Route
                    path="/profile"
                    element={
                        <UserProtectedRoute>
                            <Profile />
                        </UserProtectedRoute>
                    }
                />

                <Route
                    path="/recommendations"
                    element={
                        <UserProtectedRoute>
                            <Recommendations />
                        </UserProtectedRoute>
                    }
                />


                {/* ================= BOOKING ================= */}

                {/* Create a new appointment */}
                <Route
                    path="/booking"
                    element={
                        <UserProtectedRoute>
                            <Booking />
                        </UserProtectedRoute>
                    }
                />

                {/* View booking status/history */}
                <Route
                    path="/bookings"
                    element={
                        <UserProtectedRoute>
                            <BookingStatus />
                        </UserProtectedRoute>
                    }
                />


                {/* ================= ADMIN ================= */}

                <Route
                    path="/admin"
                    element={
                        <AdminProtectedRoute>
                            <AdminDashboard />
                        </AdminProtectedRoute>
                    }
                />

                <Route
                    path="/admin/bookings"
                    element={
                        <AdminProtectedRoute>
                            <AdminBookings />
                        </AdminProtectedRoute>
                    }
                />

                <Route
                    path="/admin/hospitals"
                    element={
                        <AdminProtectedRoute>
                            <Hospitals />
                        </AdminProtectedRoute>
                    }
                />

                <Route
                    path="/admin/hospitals/new"
                    element={
                        <AdminProtectedRoute>
                            <HospitalForm />
                        </AdminProtectedRoute>
                    }
                />

                {/*
                    "+ Add Hospital" buttons navigate here. Static
                    segment outranks :hospitalId, so "add" never
                    resolves as a hospital id.
                */}
                <Route
                    path="/admin/hospitals/add"
                    element={
                        <AdminProtectedRoute>
                            <HospitalForm />
                        </AdminProtectedRoute>
                    }
                />

                <Route
                    path="/admin/hospitals/:id/edit"
                    element={
                        <AdminProtectedRoute>
                            <EditHospital />
                        </AdminProtectedRoute>
                    }
                />

                <Route
                    path="/admin/hospitals/:hospitalId"
                    element={
                        <AdminProtectedRoute>
                            <AdminHospitalDetails />
                        </AdminProtectedRoute>
                    }
                />

                <Route
                    path="/admin/services"
                    element={
                        <AdminProtectedRoute>
                            <AdminServices />
                        </AdminProtectedRoute>
                    }
                />

                <Route
                    path="/admin/hospitals/:hospitalId/images"
                    element={
                        <AdminProtectedRoute>
                            <AdminImages />
                        </AdminProtectedRoute>
                    }
                />


                {/* Fallback */}
                <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                />

            </Routes>
            </Suspense>
        </BrowserRouter>
    );
}

export default App;