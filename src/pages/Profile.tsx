import { useState } from "react";

export const Profile = () => {
  const [profile, setProfile] = useState({
    name: "Devotha",
    email: "devotha@aquafarmer.com",
    role: "Farm Manager",
    phone: "0712345678",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    role: "",
    phone: "",
  });

  // Validate inputs
  const validate = () => {
    const newErrors = { name: "", email: "", role: "", phone: "" };
    let isValid = true;

    if (!profile.name.trim()) {
      newErrors.name = "Full name is required";
      isValid = false;
    }

    if (!profile.email.trim()) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(profile.email)) {
      newErrors.email = "Invalid email address";
      isValid = false;
    }

    if (!profile.role.trim()) {
      newErrors.role = "Role is required";
      isValid = false;
    }

    if (!profile.phone.trim()) {
      newErrors.phone = "Phone number is required";
      isValid = false;
    } else if (!/^\d{10}$/.test(profile.phone)) {
      newErrors.phone = "Phone number must be 10 digits";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      console.log("Updated profile:", profile);
      alert("Profile updated successfully!");
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white shadow-card p-6 rounded">
      <h1 className="text-2xl font-semibold mb-4">Profile Settings</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <InputField
          label="Full Name"
          name="name"
          value={profile.name}
          onChange={handleChange}
          error={errors.name}
        />
        <InputField
          label="Email Address"
          name="email"
          value={profile.email}
          onChange={handleChange}
          error={errors.email}
        />
        <InputField
          label="Role"
          name="role"
          value={profile.role}
          onChange={handleChange}
          error={errors.role}
        />
        <InputField
          label="Phone Number"
          name="phone"
          value={profile.phone}
          onChange={handleChange}
          error={errors.phone}
        />
        <div className="pt-4 flex gap-4">
          <button
            type="submit"
            className="px-4 py-2 bg-primary text-white rounded shadow-ocean hover:opacity-90"
          >
            Save Changes
          </button>
          <button
            type="button"
            className="px-4 py-2 bg-secondary text-foreground border border-border rounded"
            onClick={() =>
              setProfile({
                name: "Devotha",
                email: "devotha@aquafarmer.com",
                role: "Farm Manager",
                phone: "0712345678",
              })
            }
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

const InputField = ({
  label,
  name,
  value,
  onChange,
  error,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}) => (
  <div>
    <label className="block text-sm font-medium mb-1">{label}</label>
    <input
      type="text"
      name={name}
      value={value}
      onChange={onChange}
      className={`w-full px-4 py-2 border rounded border-border focus:outline-none focus:ring-2 focus:ring-primary ${
        error ? "border-red-500" : ""
      }`}
    />
    {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
  </div>
);
