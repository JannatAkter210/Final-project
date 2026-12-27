import { useState } from "react";
import { Trash2, MapPin } from "lucide-react";

const initialBookings = [
  {
    id: 101,
    title: "Luxury 3 Bed Family Apartment",
    location: "Dhanmondi 27, Dhaka",
    rent: 32000,
    date: "2027-01-01",
    status: "Pending",
  },
  {
    id: 102,
    title: "Modern Bachelor Flat (2 Seats)",
    location: "Mirpur-10, Dhaka",
    rent: 6500,
    date: "2026-12-28",
    status: "Approved",
  },
];

const MyBookings = () => {
  const [bookings, setBookings] = useState(initialBookings);

  const handleCancel = (id) => {
    setBookings(bookings.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">My Booking Requests</h1>
        <p className="text-sm text-gray-500">Manage your property visits and rental requests</p>
      </div>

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
                <tr key={item.id} className="hover:bg-gray-50 transition">
                  <td className="p-4">
                    <p className="font-bold text-gray-800">{item.title}</p>
                    <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                      <MapPin size={12} /> {item.location}
                    </p>
                  </td>
                  <td className="p-4 font-semibold text-blue-600">৳ {item.rent.toLocaleString()}</td>
                  <td className="p-4 text-gray-600">{item.date}</td>
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        item.status === "Approved"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => handleCancel(item.id)}
                      className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition"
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
    </div>
  );
};

export default MyBookings;
