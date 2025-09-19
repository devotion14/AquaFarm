import { useState } from "react";
import { Fish } from "lucide-react";
import { toast } from "react-hot-toast";
import { useFarms } from "../context/useFarms.js";

export const AddFarm = () => {
  const { addFarm } = useFarms();
  const [form, setForm] = useState({
    name: "",
    location: "",
    latitude: "",
    longitude: "",
    cages: "",
    fishType: "",
    stock: "",
    description: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    if (!form.name || !form.location || !form.cages || !form.fishType || !form.latitude || !form.longitude) {
      toast.error("Please fill in all required fields.");
      return false;
    }
    if (Number(form.cages) <= 0) {
      toast.error("Number of cages must be greater than 0.");
      return false;
    }
    if (Number(form.stock) < 0) {
      toast.error("Stock cannot be negative.");
      return false;
    }
    if (isNaN(Number(form.latitude)) || isNaN(Number(form.longitude))) {
      toast.error("Latitude and Longitude must be valid numbers.");
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    addFarm({
      name: form.name,
      location: form.location,
      latitude: Number(form.latitude),
      longitude: Number(form.longitude),
      cages: Number(form.cages),
      fishType: form.fishType,
      stock: Number(form.stock),
      harvested: "0 kg",
      status: "active",
      lastUpdate: "Just now",
    });

    toast.success("Farm created successfully!");
    setForm({
      name: "",
      location: "",
      latitude: "",
      longitude: "",
      cages: "",
      fishType: "",
      stock: "",
      description: "",
    });
  };

  const handleCancel = () => {
    setForm({
      name: "",
      location: "",
      latitude: "",
      longitude: "",
      cages: "",
      fishType: "",
      stock: "",
      description: "",
    });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6 text-blue-700 text-center">Add New Farm</h1>
      <form onSubmit={handleSubmit} className="bg-white shadow-lg p-8 rounded-xl max-w-xl mx-auto border border-gray-200">
        <div className="flex items-center gap-2 mb-6">
          <Fish className="text-blue-600" />
          <h2 className="text-lg font-bold text-gray-700">Farm Details</h2>
        </div>
        <div className="grid gap-4">
          <InputField label="Farm Name*" name="name" value={form.name} onChange={handleChange} required />
          <InputField label="Location*" name="location" value={form.location} onChange={handleChange} required />
          <InputField label="Latitude*" name="latitude" value={form.latitude} onChange={handleChange} required type="number" />
          <InputField label="Longitude*" name="longitude" value={form.longitude} onChange={handleChange} required type="number" />
          <InputField label="Number of Fish Cages*" name="cages" value={form.cages} onChange={handleChange} required type="number" />
          <SelectField label="Fish Type*" name="fishType" value={form.fishType} onChange={handleChange} options={["Tilapia", "Catfish", "Nile Perch", "Trout", "Salmon", "Bass", "Other"]} />
          <InputField label="Initial Stock" name="stock" value={form.stock} onChange={handleChange} type="number" />
          <TextAreaField label="Description" name="description" value={form.description} onChange={handleChange} />
        </div>
        <div className="mt-8 flex gap-4 justify-end">
          <button type="button" onClick={handleCancel} className="px-4 py-2 bg-gray-200 text-gray-700 border border-gray-300 rounded hover:bg-gray-300">Cancel</button>
          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700">Create Farm</button>
        </div>
      </form>
    </div>
  );
};

const InputField = ({ label, name, value, onChange, required = false, type = "text" }) => (
  <div>
    <label className="block text-sm font-medium mb-1 text-gray-700">{label}</label>
    <input type={type} name={name} value={value} onChange={onChange} required={required} className="w-full px-4 py-2 border rounded border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400" />
  </div>
);

const SelectField = ({ label, name, value, onChange, options }) => (
  <div>
    <label className="block text-sm font-medium mb-1 text-gray-700">{label}</label>
    <select name={name} value={value} onChange={onChange} required className="w-full px-4 py-2 border rounded border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400">
      <option value="">Select fish type</option>
      {options.map((opt) => (
        <option key={opt} value={opt}>{opt}</option>
      ))}
    </select>
  </div>
);

const TextAreaField = ({ label, name, value, onChange }) => (
  <div>
    <label className="block text-sm font-medium mb-1 text-gray-700">{label}</label>
    <textarea name={name} value={value} onChange={onChange} rows={3} className="w-full px-4 py-2 border rounded border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"></textarea>
  </div>
);


