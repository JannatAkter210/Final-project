import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { MapPin, BedDouble, Bath, Maximize, CheckCircle } from "lucide-react";
import Modal from "../components/ui/Modal";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";

import familyImg from "../assets/family.jpg";
import bachelorImg from "../assets/bachelor.jpg";
import subletImg from "../assets/sublet.jpg";
import officeImg from "../assets/office.jpg";

const propertyData = {
  1: {
    title: "Luxury 3 Bed Family Apartment",
    location: "Road 27, Dhanmondi, Dhaka-1205",
    rent: "32,000",
    type: "Family Apartment",
    beds: 3,
    baths: 3,
    size: "1,450 sqft",
    image: familyImg,
  },
  2: {
    title: "Modern Bachelor Flat (2 Seats Available)",
    location: "Mirpur-10, Dhaka",
    rent: "6,500",
    type: "Bachelor Flat",
    beds: 2,
    baths: 2,
    size: "950 sqft",
    image: bachelorImg,
  },
  3: {
    title: "Sunny Sublet Room with Attached Bath",
    location: "Uttara Sector 7, Dhaka",
    rent: "11,000",
    type: "Sublet Room",
    beds: 1,
    baths: 1,
    size: "500 sqft",
    image: subletImg,
  },
  4: {
    title: "Spacious Office Space on Main Road",
    location: "Banani, Dhaka",
    rent: "55,000",
    type: "Commercial Space",
    beds: 4,
    baths: 2,
    size: "2,200 sqft",
    image: officeImg,
  },
};

const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [moveInDate, setMoveInDate] = useState("");
  const [phone, setPhone] = useState("");

  const property = propertyData[id] || propertyData[1];

  const handleBookingConfirm = (e) => {
    e.preventDefault();
    setIsModalOpen(false);
    navigate("/dashboard/my-bookings");
  };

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
            <div className="flex items-center gap-3">
              <span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">
                {property.type}
              </span>
              <span className="text-xs text-gray-400">ID: #{id}</span>
            </div>

            <h1 className="text-3xl font-bold text-gray-900">{property.title}</h1>
            <p className="text-gray-600 flex items-center gap-1.5">
              <MapPin size={18} className="text-blue-600" /> {property.location}
            </p>

            <div className="flex flex-wrap gap-6 py-4 border-y border-gray-100 text-gray-700 font-medium">
              <span className="flex items-center gap-2"><BedDouble size={18} className="text-blue-600" /> {property.beds} Bedrooms</span>
              <span className="flex items-center gap-2"><Bath size={18} className="text-blue-600" /> {property.baths} Bathrooms</span>
              <span className="flex items-center gap-2"><Maximize size={18} className="text-blue-600" /> {property.size}</span>
            </div>

            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Description & Facilities</h3>
              <p className="text-gray-600 leading-relaxed">
                Modern space with 24/7 CCTV security, high-speed lift, full generator backup, gas/electricity connection, and convenient transport access in Dhaka.
              </p>
            </div>
          </div>

          <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 h-fit space-y-4">
            <p className="text-sm text-gray-500">Monthly Rent</p>
            <p className="text-3xl font-extrabold text-blue-600">৳ {property.rent}</p>
            <p className="text-xs text-gray-500">+ Service Charge: ৳ 3,000/mo</p>
            <hr />
            <div className="text-sm space-y-1 text-gray-700">
              <p><strong>Owner:</strong> Md. Rahim Uddin</p>
              <p><strong>Status:</strong> <span className="text-green-600 font-semibold">Available Now</span></p>
            </div>
            <Button onClick={() => setIsModalOpen(true)} className="w-full py-3">
              Request Booking
            </Button>
          </div>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Confirm Booking Request">
        <form onSubmit={handleBookingConfirm} className="space-y-4">
          <Input label="Preferred Move-in Date" type="date" value={moveInDate} onChange={(e) => setMoveInDate(e.target.value)} required />
          <Input label="Your Phone Number" type="tel" placeholder="017XXXXXXXX" value={phone} onChange={(e) => setPhone(e.target.value)} required />
          <Button type="submit" className="w-full">
            <CheckCircle size={18} /> Submit Request
          </Button>
        </form>
      </Modal>
    </div>
  );
};

export default PropertyDetails;
