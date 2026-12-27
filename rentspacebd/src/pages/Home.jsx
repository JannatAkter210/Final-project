import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, ShieldCheck, Home as HomeIcon, CheckCircle, MapPin, ArrowRight } from "lucide-react";
import PropertyCard from "../components/PropertyCard";

import heroImg from "../assets/hero.jpg";
import familyImg from "../assets/family.jpg";
import bachelorImg from "../assets/bachelor.jpg";
import subletImg from "../assets/sublet.jpg";

const featuredProperties = [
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
];

const popularLocations = [
  { name: "Dhanmondi", count: "180+ Spaces" },
  { name: "Mirpur", count: "320+ Spaces" },
  { name: "Uttara", count: "240+ Spaces" },
  { name: "Banani & Gulshan", count: "150+ Spaces" },
  { name: "Mohammadpur", count: "210+ Spaces" },
  { name: "Bashundhara R/A", count: "190+ Spaces" },
];

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState("All");
  const navigate = useNavigate();

  const handleHeroSearch = (e) => {
    e.preventDefault();
    navigate("/listings");
  };

  return (
    <div className="space-y-20">
      {/* 1. Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-indigo-50/70 to-white rounded-3xl p-6 md:p-12 border border-blue-100 shadow-xs">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="space-y-6 max-w-xl">
            <span className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider">
              <ShieldCheck size={15} /> Verified Rental Platform in BD
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
              Find Your Next <span className="text-blue-600">Dream Space</span> Effortlessly
            </h1>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              Discover verified family flats, bachelor seats, sublets, and commercial spaces across Dhaka and major cities in Bangladesh—without middleman hassle.
            </p>

            {/* Quick Search Box */}
            <form
              onSubmit={handleHeroSearch}
              className="bg-white p-2.5 rounded-2xl shadow-md border border-gray-200 flex flex-col sm:flex-row gap-2"
            >
              <div className="flex items-center gap-2 px-3 flex-1">
                <MapPin size={18} className="text-blue-600 shrink-0" />
                <input
                  type="text"
                  placeholder="Enter area (e.g. Mirpur, Uttara)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full py-2 text-sm focus:outline-none text-gray-700"
                />
              </div>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="border-t sm:border-t-0 sm:border-l border-gray-200 px-3 py-2 text-sm text-gray-700 focus:outline-none bg-transparent"
              >
                <option value="All">All Types</option>
                <option value="Family">Family Flat</option>
                <option value="Bachelor">Bachelor Seat</option>
                <option value="Sublet">Sublet</option>
                <option value="Commercial">Commercial</option>
              </select>

              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Search size={18} /> Search
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-4 pt-1 text-sm">
              <Link
                to="/listings"
                className="text-blue-600 font-semibold hover:underline flex items-center gap-1"
              >
                Browse All Properties <ArrowRight size={16} />
              </Link>
              <span className="text-gray-300">|</span>
              <Link
                to="/dashboard/add-property"
                className="text-gray-700 font-medium hover:text-blue-600"
              >
                + Post Your Property for Free
              </Link>
            </div>
          </div>

          {/* Right Apartment Image */}
          <div className="w-full lg:w-1/2 relative">
            <img
              src={heroImg}
              alt="Modern Apartment Building"
              className="w-full h-80 md:h-[420px] object-cover rounded-2xl shadow-xl"
            />
            <div className="hidden sm:flex items-center gap-3 bg-white/95 backdrop-blur-xs p-4 rounded-xl shadow-lg absolute -bottom-5 left-6 border border-gray-100">
              <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold">
                ✓
              </div>
              <div>
                <p className="text-sm font-bold text-gray-800">100% Owner Verified</p>
                <p className="text-xs text-gray-500">Direct contact, zero broker fee</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Stats Section */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-white p-8 rounded-2xl shadow-xs border border-gray-100 text-center">
        <div>
          <h3 className="text-3xl font-extrabold text-blue-600">1,200+</h3>
          <p className="text-gray-500 text-sm mt-1">Verified Properties</p>
        </div>
        <div>
          <h3 className="text-3xl font-extrabold text-blue-600">850+</h3>
          <p className="text-gray-500 text-sm mt-1">Happy Tenants</p>
        </div>
        <div>
          <h3 className="text-3xl font-extrabold text-blue-600">15+</h3>
          <p className="text-gray-500 text-sm mt-1">Major Cities</p>
        </div>
        <div>
          <h3 className="text-3xl font-extrabold text-blue-600">24/7</h3>
          <p className="text-gray-500 text-sm mt-1">Customer Support</p>
        </div>
      </section>

      {/* 3. Featured Properties */}
      <section>
        <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-2 mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Featured Properties</h2>
            <p className="text-gray-500 mt-1">Handpicked spaces available for immediate rent</p>
          </div>
          <Link to="/listings" className="text-blue-600 font-semibold hover:underline flex items-center gap-1">
            View All Properties <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      {/* 4. Popular Areas in Dhaka */}
      <section>
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Explore Popular Areas</h2>
          <p className="text-gray-500 mt-1">Find rental homes in top neighborhoods</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {popularLocations.map((area, idx) => (
            <Link
              key={idx}
              to="/listings"
              className="bg-white p-5 rounded-xl border border-gray-100 shadow-xs hover:border-blue-500 hover:shadow-md transition text-center group"
            >
              <h3 className="font-bold text-gray-800 group-hover:text-blue-600 transition">{area.name}</h3>
              <p className="text-xs text-gray-500 mt-1">{area.count}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. How It Works */}
      <section className="bg-white rounded-3xl p-8 md:p-12 border border-gray-100 shadow-xs">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl font-bold text-gray-900">How RentSpace BD Works</h2>
          <p className="text-gray-500 mt-2">Rent your next home in three simple steps</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-6 rounded-2xl bg-blue-50/50 space-y-3">
            <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center mx-auto">
              <Search size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-800">1. Search & Filter</h3>
            <p className="text-sm text-gray-600">
              Filter properties by area, budget, and category (Family, Bachelor, or Sublet).
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-blue-50/50 space-y-3">
            <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center mx-auto">
              <HomeIcon size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-800">2. Request Booking</h3>
            <p className="text-sm text-gray-600">
              Contact the landlord to request a viewing and finalize your booking.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-blue-50/50 space-y-3">
            <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center mx-auto">
              <CheckCircle size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-800">3. Move In</h3>
            <p className="text-sm text-gray-600">
              Once the booking is confirmed, you can move into your new home.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
