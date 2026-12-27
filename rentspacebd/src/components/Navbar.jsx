import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-blue-600 font-semibold border-b-2 border-blue-600 pb-1"
      : "text-gray-600 hover:text-blue-600 font-medium transition";

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-9 h-9 bg-blue-600 text-white rounded-lg flex items-center justify-center font-bold text-xl">
            R
          </div>
          <span className="text-2xl font-extrabold text-gray-800 tracking-tight">
            RentSpace <span className="text-blue-600">BD</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center space-x-8">
          <NavLink to="/" className={navLinkClass}>Home</NavLink>
          <NavLink to="/listings" className={navLinkClass}>Properties</NavLink>
          <NavLink to="/dashboard/add-property" className={navLinkClass}>Post Ad</NavLink>
          <NavLink to="/dashboard/my-bookings" className={navLinkClass}>Dashboard</NavLink>
        </nav>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center space-x-3">
          <Link
            to="/auth/login"
            className="text-gray-700 hover:text-blue-600 font-medium px-4 py-2 transition"
          >
            Login
          </Link>
          <Link
            to="/auth/register"
            className="bg-blue-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-700 shadow-sm transition"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-700 focus:outline-none text-2xl"
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-t px-4 py-4 space-y-3 flex flex-col">
          <Link to="/" onClick={() => setIsOpen(false)} className="text-gray-700 font-medium">Home</Link>
          <Link to="/listings" onClick={() => setIsOpen(false)} className="text-gray-700 font-medium">Properties</Link>
          <Link to="/dashboard/add-property" onClick={() => setIsOpen(false)} className="text-gray-700 font-medium">Post Ad</Link>
          <Link to="/dashboard/my-bookings" onClick={() => setIsOpen(false)} className="text-gray-700 font-medium">Dashboard</Link>
          <hr />
          <div className="flex gap-3 pt-2">
            <Link to="/auth/login" onClick={() => setIsOpen(false)} className="w-1/2 text-center border border-blue-600 text-blue-600 py-2 rounded-lg">Login</Link>
            <Link to="/auth/register" onClick={() => setIsOpen(false)} className="w-1/2 text-center bg-blue-600 text-white py-2 rounded-lg">Sign Up</Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
