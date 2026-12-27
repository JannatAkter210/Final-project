import { createBrowserRouter } from "react-router-dom";
import MainLayouts from "./layouts/MainLayouts";
import AuthLayout from "./layouts/AuthLayout";
import DashboardLayout from "./layouts/DashboardLayout";
import Home from "./pages/Home";
import Listing from "./pages/Listing";
import PropertyDetails from "./pages/PropertyDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AddProperty from "./pages/AddProperty";
import MyBookings from "./pages/MyBookings";
import NotFound from "./NotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayouts />,
    errorElement: <NotFound />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/listings", element: <Listing /> },
      { path: "/property/:id", element: <PropertyDetails /> },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
    ],
  },
  {
    path: "/dashboard",
    element: <DashboardLayout />,
    children: [
      { path: "add-property", element: <AddProperty /> },
      { path: "my-bookings", element: <MyBookings /> },
    ],
  },
]);

export default router;

