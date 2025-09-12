import { useState } from "react";
import { ArrowLeft, Fish } from "lucide-react";
import { toast } from "react-hot-toast"; // ✅ import toast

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

  // Validate the form
  const validateForm = (): boolean => {
    if (!form.name || !form.location || !form.cages || !form.fishType) {
      toast.error("Please fill in all required fields."); // ✅ show error toast
      return false;
    }
    if (form.cages && Number(form.cages) <= 0) {
      toast.error("Number of cages must be greater than 0.");
      return false;
    }
    if (form.stock && Number(form.stock) < 0) {
      toast.error("Stock cannot be negative.");
      return false;
    }
    return true;
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    console.log("Creating farm:", form);
    toast.success("Farm created successfully!"); // ✅ show success toast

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
    <div>
      <button className="flex items-center gap-2 text-accent mb-4">
        <ArrowLeft className="w-4 h-4" /> Back
      </button>

      <h1 className="text-2xl font-semibold mb-4">Add New Farm</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-card p-6 rounded max-w-xl"
      >
        <div className="flex items-center gap-2 mb-6">
          <Fish className="text-primary" />
          <h2 className="text-lg font-bold">Farm Details</h2>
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

        <div className="mt-6 flex gap-4">
          <button
            type="button"
            onClick={handleCancel}
            className="px-4 py-2 bg-secondary text-foreground border border-border rounded hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-primary text-white rounded shadow-ocean hover:opacity-90"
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
    <label className="block text-sm font-medium mb-1">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      required={required}
      className="w-full px-4 py-2 border rounded border-border"
    />
  </div>
);

/* Reusable Select Field */
const SelectField = ({ label, name, value, onChange, options }: SelectFieldProps) => (
  <div>
    <label className="block text-sm font-medium mb-1">{label}</label>
    <select
      name={name}
      value={value}
      onChange={onChange}
      required
      className="w-full px-4 py-2 border rounded border-border"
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
    <label className="block text-sm font-medium mb-1">{label}</label>
    <textarea
      name={name}
      value={value}
      onChange={onChange}
      rows={3}
      className="w-full px-4 py-2 border rounded border-border"
    ></textarea>
  </div>
);
