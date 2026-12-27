import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  CalendarCheck,
  Clock,
  Building2,
  PlusCircle,
  Search,
  MapPin,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import axiosInstance from "../api/axiosInstance";
import Loader from "../components/ui/Loader";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [totalProperties, setTotalProperties] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetch total properties count for the summary card
        const listingsRes = await axiosInstance.get("/listings");
        const listings = listingsRes.data.listings || [];
        setTotalProperties(listings.length);

        // Fetch bookings (if your backend route is /bookings)
        const bookingsRes = await axiosInstance.get("/bookings");
        setBookings(bookingsRes.data.bookings || bookingsRes.data || []);
      } catch (err) {
        console.error("Error loading dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const pendingCount = bookings.filter((b) => b.status === "Pending").length;

  return (
    <div className="max-w-6xl mx-auto space-y-8 p-2 sm:p-4">
      {/* 1. Welcome Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
            Dashboard Overview
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold mt-1">
            Welcome back, Jannat Akter! 👋
          </h1>
          <p className="text-slate-300 text-sm mt-1">
            Track your rental requests, manage property visits, and post new ads easily.
          </p>
        </div>

        <Link
          to="/dashboard/add-property"
          className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-5 py-3 rounded-xl transition flex items-center gap-2 w-fit shadow-xs shrink-0"
        >
          <PlusCircle size={18} /> Add New Property
        </Link>
      </div>

      {/* 2. Summary Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <CalendarCheck size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Total Bookings</p>
            <h3 className="text-2xl font-extrabold text-gray-800">{bookings.length}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <Clock size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Pending Requests</p>
            <h3 className="text-2xl font-extrabold text-gray-800">{pendingCount}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <Building2 size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Active Properties</p>
            <h3 className="text-2xl font-extrabold text-gray-800">{totalProperties}</h3>
          </div>
        </div>
      </div>

      {/* 3. My Booking Requests Section */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-gray-800">My Booking Requests</h2>
            <p className="text-sm text-gray-500">
              Manage your property visits and rental requests
            </p>
          </div>
        </div>

        {loading ? (
          <div className="p-10">
            <Loader />
          </div>
        ) : bookings.length > 0 ? (
          <div className="divide-y divide-gray-100">
            {bookings.map((booking) => (
              <div
                key={booking._id}
                className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-gray-50/70 transition"
              >
                <div className="space-y-1">
                  <h3 className="font-bold text-gray-800 text-lg">
                    {booking.propertyTitle || "Property Visit Request"}
                  </h3>
                  <p className="text-sm text-gray-500 flex items-center gap-1.5">
                    <MapPin size={14} className="text-blue-600" />
                    {booking.location || "Dhaka, Bangladesh"}
                  </p>
                  {booking.visitDate && (
                    <p className="text-xs text-gray-400">
                      Preferred Date: {new Date(booking.visitDate).toLocaleDateString()}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${
                      booking.status === "Approved"
                        ? "bg-green-100 text-green-700"
                        : booking.status === "Rejected"
                        ? "bg-red-100 text-red-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {booking.status === "Approved" && <CheckCircle2 size={14} />}
                    {booking.status === "Rejected" && <XCircle size={14} />}
                    {booking.status || "Pending"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Enhanced Empty State */
          <div className="py-16 px-6 text-center">
            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <CalendarCheck size={32} />
            </div>
            <h3 className="text-lg font-bold text-gray-800">
              No Booking Requests Yet
            </h3>
            <p className="text-sm text-gray-500 max-w-md mx-auto mt-1.5 mb-6">
              You haven't requested any property visits or bookings yet. Explore available spaces and book your preferred room today!
            </p>
            <Link
              to="/listings"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-xl transition text-sm"
            >
              <Search size={16} /> Browse Properties
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
