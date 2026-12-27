import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  MapPin,
  BedDouble,
  Bath,
  Layers,
  Calendar,
  Phone,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";
import axiosInstance from "../api/axiosInstance";
import Loader from "../components/ui/Loader";

const PropertyDetails = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [visitDate, setVisitDate] = useState("");
  const [bookingSent, setBookingSent] = useState(false);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const res = await axiosInstance.get(`/listings/${id}`);
        setProperty(res.data);
      } catch (err) {
        console.error("Failed to fetch property details:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  const handleBookingRequest = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post("/bookings", {
        propertyId: property._id,
        propertyTitle: property.title,
        location: property.location,
        visitDate,
        status: "Pending",
      });
      setBookingSent(true);
      alert("Visit request sent successfully!");
    } catch (err) {
      console.error("Booking error:", err);
      alert("Could not send request. Please try again.");
    }
  };

  if (loading) return <Loader />;
  if (!property) return <div className="text-center py-20 text-gray-500">Property not found.</div>;

  return (
    <div className="max-w-5xl mx-auto p-6 my-6 space-y-8">
      <Link to="/listings" className="inline-flex items-center gap-2 text-blue-600 font-medium hover:underline">
        <ArrowLeft size={18} /> Back to All Properties
      </Link>

      {/* Main Image & Header */}
      <div className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-xs">
        <div className="h-72 sm:h-96 bg-gray-100 relative">
          <img src={property.image} alt={property.title} className="w-full h-full object-cover" />
          <span className="absolute top-4 left-4 bg-blue-600 text-white text-sm font-semibold px-4 py-1.5 rounded-xl">
            {property.type}
          </span>
        </div>

        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left 2 Columns: Details */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">{property.title}</h1>
              <p className="text-gray-500 flex items-center gap-1.5 mt-2">
                <MapPin size={18} className="text-blue-600" /> {property.location}
              </p>
            </div>

            {/* Key Specs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-gray-50 p-4 rounded-2xl border border-gray-100">
              <div>
                <p className="text-xs text-gray-500">Bedrooms</p>
                <p className="font-bold text-gray-800 flex items-center gap-1.5 mt-1">
                  <BedDouble size={18} className="text-blue-600" /> {property.beds || 1} Beds
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Bathrooms</p>
                <p className="font-bold text-gray-800 flex items-center gap-1.5 mt-1">
                  <Bath size={18} className="text-blue-600" /> {property.baths || 1} Baths
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Floor</p>
                <p className="font-bold text-gray-800 flex items-center gap-1.5 mt-1">
                  <Layers size={18} className="text-blue-600" /> {property.floor || "N/A"}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Available From</p>
                <p className="font-bold text-gray-800 flex items-center gap-1.5 mt-1">
                  <Calendar size={18} className="text-blue-600" /> {property.availableFrom || "Now"}
                </p>
              </div>
            </div>

            {/* Amenities */}
            {property.amenities?.length > 0 && (
              <div>
                <h3 className="font-bold text-lg text-gray-800 mb-3">Facilities & Amenities</h3>
                <div className="flex flex-wrap gap-2">
                  {property.amenities.map((item, idx) => (
                    <span
                      key={idx}
                      className="bg-green-50 text-green-700 border border-green-200 px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1"
                    >
                      <CheckCircle2 size={14} /> {item}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Description */}
            <div>
              <h3 className="font-bold text-lg text-gray-800 mb-2">Description</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {property.description || "No additional description provided."}
              </p>
            </div>
          </div>

          {/* Right Column: Rent, Contact & Request Visit */}
          <div className="bg-blue-50/60 p-6 rounded-2xl border border-blue-100 h-fit space-y-5">
            <div>
              <p className="text-sm text-gray-500">Monthly Rent</p>
              <p className="text-3xl font-extrabold text-blue-600">
                ৳ {property.rent} <span className="text-sm font-normal text-gray-500">/ month</span>
              </p>
            </div>

            {property.contactPhone && (
              <div className="bg-white p-3.5 rounded-xl border border-blue-100 flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 text-green-600 rounded-lg flex items-center justify-center">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Owner Contact</p>
                  <p className="font-bold text-gray-800">{property.contactPhone}</p>
                </div>
              </div>
            )}

            {bookingSent ? (
              <div className="bg-green-100 text-green-800 p-4 rounded-xl text-sm font-medium text-center">
                ✓ Your visit request has been submitted! Check your Dashboard.
              </div>
            ) : (
              <form onSubmit={handleBookingRequest} className="space-y-3">
                <label className="block text-sm font-medium text-gray-700">
                  Select Preferred Visit Date
                </label>
                <input
                  type="date"
                  required
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  className="w-full p-2.5 bg-white border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition cursor-pointer"
                >
                  Request Property Visit
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
