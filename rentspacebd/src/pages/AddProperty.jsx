import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";

import bachelorImg from "../assets/bachelor.jpg";
import familyImg from "../assets/family.jpg";
import subletImg from "../assets/sublet.jpg";
import officeImg from "../assets/office.jpg";
import heroImg from "../assets/hero.jpg";

const AddProperty = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const assetImages = [
    { label: "Bachelor Room", src: bachelorImg },
    { label: "Family Flat", src: familyImg },
    { label: "Sublet Space", src: subletImg },
    { label: "Office Space", src: officeImg },
    { label: "Modern Interior", src: heroImg },
  ];

  const amenitiesList = ["Line Gas", "WiFi", "Lift", "Generator / IPS", "Parking", "24/7 Security"];

  const [formData, setFormData] = useState({
    title: "",
    location: "",
    rent: "",
    type: "Bachelor",
    beds: 1,
    baths: 1,
    floor: "2nd Floor",
    availableFrom: "January 2027",
    contactPhone: "",
    amenities: ["WiFi"],
    image: bachelorImg,
    description: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAmenityToggle = (item) => {
    setFormData((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(item)
        ? prev.amenities.filter((a) => a !== item)
        : [...prev.amenities, item],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axiosInstance.post("/listings", formData);
      alert("Property added successfully!");
      navigate("/listings");
    } catch (error) {
      console.error("Failed to add property:", error);
      alert("Failed to add property. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 sm:p-8 bg-white rounded-2xl shadow-xs border border-gray-200 my-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Add New Property</h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Title & Phone */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Property Title</label>
            <input
              type="text"
              name="title"
              required
              placeholder="e.g. Sunny 2 Bed Family Flat"
              value={formData.title}
              onChange={handleChange}
              className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Owner Phone Number</label>
            <input
              type="tel"
              name="contactPhone"
              required
              placeholder="e.g. 017XXXXXXXX"
              value={formData.contactPhone}
              onChange={handleChange}
              className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Location, Rent, Type */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
            <input
              type="text"
              name="location"
              required
              placeholder="Mirpur 10, Dhaka"
              value={formData.location}
              onChange={handleChange}
              className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Monthly Rent (৳)</label>
            <input
              type="number"
              name="rent"
              required
              placeholder="12000"
              value={formData.rent}
              onChange={handleChange}
              className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Property Type</label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 bg-white"
            >
              <option value="Bachelor">Bachelor</option>
              <option value="Family">Family</option>
              <option value="Sublet">Sublet</option>
              <option value="Commercial">Commercial</option>
            </select>
          </div>
        </div>

        {/* Beds, Baths, Floor, Available From */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Bedrooms</label>
            <input
              type="number"
              name="beds"
              min="1"
              value={formData.beds}
              onChange={handleChange}
              className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Bathrooms</label>
            <input
              type="number"
              name="baths"
              min="1"
              value={formData.baths}
              onChange={handleChange}
              className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Floor Level</label>
            <input
              type="text"
              name="floor"
              placeholder="e.g. 3rd Floor"
              value={formData.floor}
              onChange={handleChange}
              className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Available From</label>
            <input
              type="text"
              name="availableFrom"
              placeholder="e.g. Jan 2027"
              value={formData.availableFrom}
              onChange={handleChange}
              className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Amenities Checkboxes */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Facilities & Amenities</label>
          <div className="flex flex-wrap gap-2">
            {amenitiesList.map((item) => {
              const active = formData.amenities.includes(item);
              return (
                <button
                  type="button"
                  key={item}
                  onClick={() => handleAmenityToggle(item)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition cursor-pointer ${
                    active
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-gray-50 text-gray-700 border-gray-200 hover:border-blue-300"
                  }`}
                >
                  {active ? `✓ ${item}` : `+ ${item}`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Select Image from Assets */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Select Property Photo</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {assetImages.map((imgItem, index) => {
              const isSelected = formData.image === imgItem.src;
              return (
                <div
                  key={index}
                  onClick={() => setFormData({ ...formData, image: imgItem.src })}
                  className={`cursor-pointer rounded-xl overflow-hidden border-2 transition ${
                    isSelected ? "border-blue-600 ring-2 ring-blue-200" : "border-gray-200"
                  }`}
                >
                  <img src={imgItem.src} alt={imgItem.label} className="w-full h-24 object-cover" />
                  <div
                    className={`text-xs font-medium py-1.5 text-center ${
                      isSelected ? "bg-blue-600 text-white" : "bg-gray-50 text-gray-700"
                    }`}
                  >
                    {imgItem.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            name="description"
            rows="3"
            placeholder="Write extra details about rules, service charge, etc..."
            value={formData.description}
            onChange={handleChange}
            className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition cursor-pointer"
        >
          {loading ? "Posting Property..." : "Post Property"}
        </button>
      </form>
    </div>
  );
};

export default AddProperty;
