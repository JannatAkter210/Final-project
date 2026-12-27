import { useState, useEffect } from "react";
import { Trash2, MapPin } from "lucide-react";
import axiosInstance from "../api/axiosInstance";
import Loader from "../components/ui/Loader";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axiosInstance.get("/bookings/my-bookings");
        setBookings(res.data.bookings || []);
      } catch (err) {
        console.error("Failed to load bookings:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const handleCancel = async (id) => {
    try {
      await axiosInstance.delete(`/bookings/${id}`);
      setBookings(bookings.filter((item) => item._id !== id));
    } catch (err) {
      alert("Failed to cancel booking");
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">My Booking Requests</h1>
        <p className="text-sm text-gray-500">Manage your property visits and rental requests</p>
      </div>

      {bookings.length > 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b text-xs uppercase text-gray-500 font-semibold">
                  <th className="p-4">Property</th>
                  <th className="p-4">Monthly Rent</th>
                  <th className="p-4">Move-in Date</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {bookings.map((item) => (
                  <tr key={item._id} className="hover:bg-gray-50 transition">
                    <td className="p-4">
                      <p className="font-bold text-gray-800">{item.listing?.title || "Property"}</p>
                      <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                        <MapPin size={12} /> {item.listing?.location}
                      </p>
                    </td>
                    <td className="p-4 font-semibold text-blue-600">
                      ৳ {item.listing?.rent?.toLocaleString()}
                    </td>
                    <td className="p-4 text-gray-600">{item.moveInDate}</td>
                    <td className="p-4">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-700">
                        {item.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleCancel(item._id)}
                        className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition cursor-pointer"
                        title="Cancel Booking"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white p-12 rounded-xl border text-center text-gray-500">
          You have no booking requests yet.
        </div>
      )}
    </div>
  );
};

export default MyBookings;
