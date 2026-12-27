import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { MapPin, BedDouble, Bath, Maximize, CheckCircle } from "lucide-react";
import axiosInstance from "../api/axiosInstance";
import useAuth from "../hooks/useAuth";
import Modal from "../components/ui/Modal";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Loader from "../components/ui/Loader";

const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [moveInDate, setMoveInDate] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const res = await axiosInstance.get(`/listings/${id}`);
        setProperty(res.data.listing);
      } catch (err) {
        console.error("Failed to fetch property:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  const handleOpenBooking = () => {
    if (!user) {
      navigate("/auth/login");
      return;
    }
    setIsModalOpen(true);
  };

  const handleBookingConfirm = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await axiosInstance.post("/bookings", {
        listingId: property._id,
        moveInDate,
        phone,
      });
      setIsModalOpen(false);
      alert("Booking request saved to database!");
      navigate("/dashboard/my-bookings");
    } catch (err) {
      alert(err.response?.data?.message || "Booking failed");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader />;
  if (!property) return <div className="text-center py-20 text-gray-500">Property not found.</div>;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <Link to="/listings" className="text-blue-600 hover:underline text-sm font-medium inline-block">
        ← Back to Properties
      </Link>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-80 md:h-[420px] object-cover"
        />

        <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-4">
            <span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">
              {property.type}
            </span>

            <h1 className="text-3xl font-bold text-gray-900">{property.title}</h1>
            <p className="text-gray-600 flex items-center gap-1.5">
              <MapPin size={18} className="text-blue-600" /> {property.location}
            </p>

            <div className="flex flex-wrap gap-6 py-4 border-y border-gray-100 text-gray-700 font-medium">
              <span className="flex items-center gap-2"><BedDouble size={18} className="text-blue-600" /> {property.beds} Bedrooms</span>
              <span className="flex items-center gap-2"><Bath size={18} className="text-blue-600" /> {property.baths} Bathrooms</span>
              <span className="flex items-center gap-2"><Maximize size={18} className="text-blue-600" /> {property.size} sqft</span>
            </div>

            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Description & Facilities</h3>
              <p className="text-gray-600 leading-relaxed">
                {property.description || "Modern space with 24/7 security, lift, and utility facilities."}
              </p>
            </div>
          </div>

          <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 h-fit space-y-4">
            <p className="text-sm text-gray-500">Monthly Rent</p>
            <p className="text-3xl font-extrabold text-blue-600">৳ {property.rent?.toLocaleString()}</p>
            <hr />
            <div className="text-sm space-y-1 text-gray-700">
              <p><strong>Owner:</strong> {property.owner?.name || "Verified Owner"}</p>
              <p><strong>Email:</strong> {property.owner?.email}</p>
            </div>
            <Button onClick={handleOpenBooking} className="w-full py-3">
              Request Booking
            </Button>
          </div>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Confirm Booking Request">
        <form onSubmit={handleBookingConfirm} className="space-y-4">
          <Input label="Preferred Move-in Date" type="date" value={moveInDate} onChange={(e) => setMoveInDate(e.target.value)} required />
          <Input label="Your Phone Number" type="tel" placeholder="017XXXXXXXX" value={phone} onChange={(e) => setPhone(e.target.value)} required />
          <Button type="submit" className="w-full" disabled={submitting}>
            <CheckCircle size={18} /> {submitting ? "Submitting..." : "Submit Request"}
          </Button>
        </form>
      </Modal>
    </div>
  );
};

export default PropertyDetails;
