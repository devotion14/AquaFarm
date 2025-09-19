import { useState } from "react";
import { useFarms } from "../context/useFarms.js";
import { User, Mail, Shield, Edit3, Save, X, Bell, Settings } from "lucide-react";

export const Profile = () => {
  const { farms } = useFarms();

  // Simulated user profile (no backend in this project)
  const [profile, setProfile] = useState({
    firstName: "Sabrina",
    lastName: "Aryan",
    username: "@Sabrina",
    email: "SabrinaAry208@gmail.com",
    phoneCountry: "+234",
    phoneNumber: "904 6470",
    birth: "",
    gender: "",
    role: "Fish Farmer",
    notifications: true,
    lightMode: true,
  });

  const search = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const [isEditing, setIsEditing] = useState(search?.get('edit') === '1');
  const [draft, setDraft] = useState(profile);

  const handleSave = () => {
    setProfile(draft);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setDraft(profile);
    setIsEditing(false);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-blue-700 text-center w-full">{isEditing ? "Edit Profile" : "Profile"}</h1>
        {!isEditing ? (
          <button onClick={() => setIsEditing(true)} className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700">
            <Edit3 className="w-4 h-4" /> Edit Profile
          </button>
        ) : (
          <div className="flex gap-2">
            <button onClick={handleCancel} className="inline-flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300">
              <X className="w-4 h-4" /> Cancel
            </button>
            <button onClick={handleSave} className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700">
              <Save className="w-4 h-4" /> Save
            </button>
          </div>
        )}
      </div>

      {/* Profile Card / Edit Form */}
      <div className="bg-white border border-gray-200 rounded-xl shadow p-6 grid grid-cols-1 gap-6 max-w-2xl mx-auto">
        <div className="flex flex-col items-center text-center">
          <img src="/avatar.png" alt="Avatar" className="w-24 h-24 rounded-full border border-border object-cover" />
          <p className="mt-3 text-lg font-semibold text-gray-800">{profile.firstName} {profile.lastName}</p>
          <p className="text-sm text-gray-500">{profile.email}</p>
        </div>

        {!isEditing ? (
          <div className="grid grid-cols-1 gap-4">
            <div className="grid grid-cols-[24px_1fr] gap-3 items-center">
              <Mail className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="text-gray-800 font-medium">{profile.email}</p>
              </div>
            </div>
            <div className="grid grid-cols-[24px_1fr] gap-3 items-center">
              <Shield className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-xs text-gray-500">Role</p>
                <p className="text-gray-800 font-medium">{profile.role}</p>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); handleSave(); }} className="grid gap-4">
            <div className="grid gap-1">
              <label className="text-xs text-gray-500">First Name</label>
              <input className="w-full border rounded px-3 py-2 border-gray-300" value={draft.firstName} onChange={(e) => setDraft({ ...draft, firstName: e.target.value })} />
            </div>
            <div className="grid gap-1">
              <label className="text-xs text-gray-500">Last Name</label>
              <input className="w-full border rounded px-3 py-2 border-gray-300" value={draft.lastName} onChange={(e) => setDraft({ ...draft, lastName: e.target.value })} />
            </div>
            <div className="grid gap-1">
              <label className="text-xs text-gray-500">Email</label>
              <input type="email" className="w-full border rounded px-3 py-2 border-gray-300" value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} />
            </div>
            <div className="grid gap-1">
              <label className="text-xs text-gray-500">Phone Number</label>
              <div className="flex gap-2">
                <select className="border rounded px-2 py-2 border-gray-300" value={draft.phoneCountry} onChange={(e) => setDraft({ ...draft, phoneCountry: e.target.value })}>
                  <option value="+234">+234</option>
                  <option value="+255">+255</option>
                  <option value="+254">+254</option>
                </select>
                <input className="flex-1 border rounded px-3 py-2 border-gray-300" value={draft.phoneNumber} onChange={(e) => setDraft({ ...draft, phoneNumber: e.target.value })} />
              </div>
            </div>
            <div className="pt-2">
              <button type="button" className="w-full px-4 py-2 bg-blue-600 text-white rounded">Change Password</button>
            </div>
          </form>
        )}
      </div>
      {/* Preferences */}
      <div className="bg-white border border-gray-200 rounded-xl shadow p-6 space-y-4 max-w-2xl mx-auto">
        <h2 className="text-lg font-semibold flex items-center gap-2 text-gray-800"><Settings className="w-5 h-5 text-blue-600" /> Preferences</h2>
        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={draft.notifications}
            onChange={(e) => setDraft({ ...draft, notifications: e.target.checked })}
            disabled={!isEditing}
          />
          <span className="flex items-center gap-2 text-gray-700">
            <Bell className="w-4 h-4 text-blue-600" /> Enable notifications
          </span>
        </label>
        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={draft.lightMode}
            onChange={(e) => setDraft({ ...draft, lightMode: e.target.checked })}
            disabled={!isEditing}
          />
          <span className="flex items-center gap-2 text-gray-700">Light mode</span>
        </label>
      </div>
    </div>
  );
};


