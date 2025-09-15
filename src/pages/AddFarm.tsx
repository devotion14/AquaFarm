import { useState } from "react";
import { Fish } from "lucide-react";
import { toast } from "react-hot-toast";
import { useFarms } from "../context/useFarms"; // ✅ import context

type FarmForm = {
  name: string;
  location: string;
  cages: string;
  fishType: string;
  stock: string;
  description: string;
};

type InputFieldProps = {
  label: string;
  name: keyof FarmForm;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  type?: string;
};

type SelectFieldProps = {
  label: string;
  name: keyof FarmForm;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: string[];
};

type TextAreaFieldProps = {
  label: string;
  name: keyof FarmForm;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
};

export const AddFarm = () => {
  const { addFarm } = useFarms(); // ✅ use context
  const [form, setForm] = useState<FarmForm>({
    name: "",
    location: "",
    cages: "",
    fishType: "",
    stock: "",
    description: "",
  });

  // Handle input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Validate form
  const validateForm = (): boolean => {
    if (!form.name || !form.location || !form.cages || !form.fishType) {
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
    return true;
  };

  // Handle submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    addFarm({
      name: form.name,
      location: form.location,
      cages: Number(form.cages),
      fishType: form.fishType,
      stock: Number(form.stock),
      harvested: "0 kg", // default
      status: "active", // default
      lastUpdate: "Just now",
  
    });

    toast.success("Farm created successfully!");

    // Reset form
    setForm({
      name: "",
      location: "",
      cages: "",
      fishType: "",
      stock: "",
      description: "",
    });
  };

  // Reset form
  const handleCancel = () => {
    setForm({
      name: "",
      location: "",
      cages: "",
      fishType: "",
      stock: "",
      description: "",
    });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6 text-blue-700">Add New Farm</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg p-8 rounded-xl max-w-xl border border-gray-200"
      >
        <div className="flex items-center gap-2 mb-6">
          <Fish className="text-blue-600" />
          <h2 className="text-lg font-bold text-gray-700">Farm Details</h2>
        </div>

        <div className="grid gap-4">
          <InputField
            label="Farm Name*"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <InputField
            label="Location*"
            name="location"
            value={form.location}
            onChange={handleChange}
            required
          />
          <InputField
            label="Number of Fish Cages*"
            name="cages"
            value={form.cages}
            onChange={handleChange}
            required
            type="number"
          />
          <SelectField
            label="Fish Type*"
            name="fishType"
            value={form.fishType}
            onChange={handleChange}
            options={["Tilapia", "Catfish", "Nile Perch", "Trout", "Salmon", "Bass", "Other"]}
          />
          <InputField
            label="Initial Stock"
            name="stock"
            value={form.stock}
            onChange={handleChange}
            type="number"
          />
          <TextAreaField
            label="Description"
            name="description"
            value={form.description}
            onChange={handleChange}
          />
        </div>

        <div className="mt-8 flex gap-4 justify-end">
          <button
            type="button"
            onClick={handleCancel}
            className="px-4 py-2 bg-gray-200 text-gray-700 border border-gray-300 rounded hover:bg-gray-300"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700"
          >
            Create Farm
          </button>
          
        </div>
      </form>
    </div>
  );
};

/* Reusable Input Field */
const InputField = ({ label, name, value, onChange, required = false, type = "text" }: InputFieldProps) => (
  <div>
    <label className="block text-sm font-medium mb-1 text-gray-700">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      required={required}
      className="w-full px-4 py-2 border rounded border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
    />
  </div>
);

/* Reusable Select Field */
const SelectField = ({ label, name, value, onChange, options }: SelectFieldProps) => (
  <div>
    <label className="block text-sm font-medium mb-1 text-gray-700">{label}</label>
    <select
      name={name}
      value={value}
      onChange={onChange}
      required
      className="w-full px-4 py-2 border rounded border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
    >
      <option value="">Select fish type</option>
      {options.map((opt) => (
        <option key={opt} value={opt}>{opt}</option>
      ))}
    </select>
  </div>
);

/* Reusable Text Area */
const TextAreaField = ({ label, name, value, onChange }: TextAreaFieldProps) => (
  <div>
    <label className="block text-sm font-medium mb-1 text-gray-700">{label}</label>
    <textarea
      name={name}
      value={value}
      onChange={onChange}
      rows={3}
      className="w-full px-4 py-2 border rounded border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
    ></textarea>
  </div>
);
