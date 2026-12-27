import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

const AddProperty = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    rent: "",
    type: "Family",
    beds: 2,
    baths: 2,
    size: 1000,
    image: "",
    description: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axiosInstance.post("/listings", {
        ...formData,
        rent: Number(formData.rent),
      });
      alert("Property posted successfully to MongoDB!");
      navigate("/listings");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to post property");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl bg-white p-8 rounded-xl shadow-sm border border-gray-100">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Post a New Property</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Property Title"
          placeholder="e.g., 3 Bed Modern Flat in Dhanmondi"
          required
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Location"
            placeholder="e.g., Mirpur-10, Dhaka"
            required
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          />
          <Input
            label="Monthly Rent (BDT)"
            type="number"
            placeholder="25000"
            required
            onChange={(e) => setFormData({ ...formData, rent: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">Category</label>
            <select
              className="w-full border border-gray-300 px-3.5 py-2.5 rounded-lg bg-white"
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
            >
              <option value="Family">Family</option>
              <option value="Bachelor">Bachelor</option>
              <option value="Sublet">Sublet</option>
              <option value="Commercial">Commercial</option>
            </select>
          </div>
          <Input
            label="Image URL (ImgBB or Direct Link)"
            placeholder="https://ibb.co..."
            required
            onChange={(e) => setFormData({ ...formData, image: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            rows="3"
            placeholder="Write details about facilities, floor, gas, lift..."
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          ></textarea>
        </div>

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Posting..." : "Submit Property"}
        </Button>
      </form>
    </div>
  );
};

export default AddProperty;
