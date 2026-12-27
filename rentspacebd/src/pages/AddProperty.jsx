import { useState } from "react";

const AddProperty = () => {
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    rent: "",
    type: "Family",
    description: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("New Property:", formData);
    alert("Property added successfully!");
  };

  return (
    <div className="max-w-xl bg-white p-6 rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Add New Property</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Property Title (e.g., 3 Bed Flat in Mirpur)"
          required
          className="w-full border p-2 rounded"
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />
        <input
          type="text"
          placeholder="Location (e.g., Dhanmondi, Dhaka)"
          required
          className="w-full border p-2 rounded"
          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
        />
        <input
          type="number"
          placeholder="Monthly Rent (BDT)"
          required
          className="w-full border p-2 rounded"
          onChange={(e) => setFormData({ ...formData, rent: e.target.value })}
        />
        <select
          className="w-full border p-2 rounded"
          onChange={(e) => setFormData({ ...formData, type: e.target.value })}
        >
          <option value="Family">Family</option>
          <option value="Bachelor">Bachelor</option>
          <option value="Sublet">Sublet</option>
          <option value="Commercial">Commercial</option>
        </select>
        <textarea
          placeholder="Property Description & Facilities..."
          rows="4"
          className="w-full border p-2 rounded"
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        ></textarea>
        <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
          Post Property
        </button>
      </form>
    </div>
  );
};

export default AddProperty;

