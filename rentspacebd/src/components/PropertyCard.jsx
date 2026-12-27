import { Link } from "react-router-dom";

const PropertyCard = ({ property }) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 border border-gray-100 flex flex-col">
      {/* Property Image */}
      <div className="relative h-52 w-full overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover hover:scale-105 transition duration-500"
        />
        <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
          {property.type}
        </span>
        <span className="absolute bottom-3 right-3 bg-gray-900/80 text-white text-sm font-bold px-3 py-1 rounded-lg">
          ৳ {property.rent.toLocaleString()}/mo
        </span>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <p className="text-xs text-gray-500 font-medium mb-1">📍 {property.location}</p>
          <h3 className="text-lg font-bold text-gray-800 line-clamp-1">{property.title}</h3>
          
          {/* Features */}
          <div className="flex items-center gap-4 text-sm text-gray-600 mt-3 pt-3 border-t border-gray-100">
            <span>🛏️ {property.beds} Beds</span>
            <span>🚿 {property.baths} Baths</span>
            <span>📐 {property.size} sqft</span>
          </div>
        </div>

        <Link
          to={`/property/${property._id || property.id}`}
          className="block text-center w-full bg-blue-50 text-blue-600 font-semibold py-2.5 rounded-lg hover:bg-blue-600 hover:text-white transition"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default PropertyCard;
