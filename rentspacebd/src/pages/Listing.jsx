import { useState } from "react";
import PropertyCard from "../components/PropertyCard";

import familyImg from "../assets/family.jpg";
import bachelorImg from "../assets/bachelor.jpg";
import subletImg from "../assets/sublet.jpg";
import officeImg from "../assets/office.jpg";

const allProperties = [
  {
    id: 1,
    title: "Luxury 3 Bed Family Apartment",
    location: "Dhanmondi 27, Dhaka",
    rent: 32000,
    type: "Family",
    beds: 3,
    baths: 3,
    size: 1450,
    image: familyImg,
  },
  {
    id: 2,
    title: "Modern Bachelor Flat (2 Seats Available)",
    location: "Mirpur-10, Dhaka",
    rent: 6500,
    type: "Bachelor",
    beds: 2,
    baths: 2,
    size: 950,
    image: bachelorImg,
  },
  {
    id: 3,
    title: "Sunny Sublet Room with Attached Bath",
    location: "Uttara Sector 7, Dhaka",
    rent: 11000,
    type: "Sublet",
    beds: 1,
    baths: 1,
    size: 500,
    image: subletImg,
  },
  {
    id: 4,
    title: "Spacious Office Space on Main Road",
    location: "Banani, Dhaka",
    rent: 55000,
    type: "Commercial",
    beds: 4,
    baths: 2,
    size: 2200,
    image: officeImg,
  },
];

const Listing = () => {
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("All");

  const filtered = allProperties.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.location.toLowerCase().includes(search.toLowerCase());
    const matchesType = selectedType === "All" || item.type === selectedType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Explore All Properties</h1>
          <p className="text-sm text-gray-500">Showing {filtered.length} available spaces</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <input
            type="text"
            placeholder="Search location (e.g. Mirpur)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-300 px-4 py-2 rounded-lg focus:outline-none focus:border-blue-500 w-full sm:w-64"
          />
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="border border-gray-300 px-4 py-2 rounded-lg focus:outline-none focus:border-blue-500 bg-white"
          >
            <option value="All">All Categories</option>
            <option value="Family">Family</option>
            <option value="Bachelor">Bachelor</option>
            <option value="Sublet">Sublet</option>
            <option value="Commercial">Commercial</option>
          </select>
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filtered.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-xl border">
          <p className="text-gray-500 text-lg">No properties found matching your filter.</p>
        </div>
      )}
    </div>
  );
};

export default Listing;