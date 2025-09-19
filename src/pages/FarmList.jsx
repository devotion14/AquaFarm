import { useState, useContext } from "react";
import { Search, MoreVertical, Edit, Trash2, BarChart3 } from "lucide-react";
import { FarmContext } from "../context/FarmContext.jsx";
import MapComponent from "../components/MapComponent.jsx";
import { useNavigate } from "react-router-dom";

export const FarmList = () => {
  const [search, setSearch] = useState("");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [farmToDelete, setFarmToDelete] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingFarm, setEditingFarm] = useState(null);
  const [showOperationsForm, setShowOperationsForm] = useState(false);
  const [selectedFarm, setSelectedFarm] = useState(null);

  const farmContext = useContext(FarmContext);
  const navigate = useNavigate();

  if (!farmContext) {
    return <p>Loading...</p>;
  }

  const { farms, updateFarm } = farmContext;

  const handleAnalyticsClick = (farmId) => {
    navigate(`/farm/${farmId}/analytics`);
  };
  const handleDeleteClick = (farmId) => {
    setFarmToDelete(farmId);
    setShowDeleteConfirm(true);
  };
  const handleEditClick = (farm) => {
    setEditingFarm(farm);
    setShowEditModal(true);
  };
  const confirmDelete = () => {
    if (farmToDelete) {
      console.log("Deleting farm with id:", farmToDelete);
      setShowDeleteConfirm(false);
      setFarmToDelete(null);
    }
  };
  const cancelDelete = () => {
    setShowDeleteConfirm(false);
    setFarmToDelete(null);
  };
  const handleOpenOperationsForm = (farm) => {
    setSelectedFarm(farm);
    setShowOperationsForm(true);
  };
  const handleSaveOperation = (operation) => {
    if (!selectedFarm) return;
    const updatedFarm = {
      ...selectedFarm,
      operations: [...(selectedFarm.operations || []), operation],
    };
    updateFarm(updatedFarm);
    setShowOperationsForm(false);
    setSelectedFarm(null);
  };

  const filteredFarms = farms.filter(
    (farm) =>
      farm.name.toLowerCase().includes(search.toLowerCase()) ||
      farm.location.toLowerCase().includes(search.toLowerCase()) ||
      farm.fishType.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-blue-900 mb-4">Farm Locations</h1>
        <MapComponent farms={farms} center={[farms[0]?.latitude || 0, farms[0]?.longitude || 0]} zoom={8} />
      </div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-blue-900">Farm List</h1>
        <button onClick={() => (window.location.href = "/farms/add")} className="px-4 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700 transition">Add New Farm</button>
      </div>
      <div className="flex items-center gap-2 mb-6">
        <Search className="text-gray-400" />
        <input type="text" placeholder="Search farms by name, location, or fish type..." value={search} onChange={(e) => setSearch(e.target.value)} className="px-4 py-2 border rounded w-full max-w-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500" />
      </div>
      {filteredFarms.length === 0 ? (
        <div className="text-center text-gray-500 mt-10">
          <Search className="mx-auto mb-2" />
          <p>No farms found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredFarms.map((farm) => (
            <div key={farm.id} className="bg-white shadow rounded-lg p-6 relative hover:shadow-lg transition">
              <div className="absolute top-4 right-4">
                <DropdownMenu farm={farm} onDeleteClick={handleDeleteClick} onEditClick={handleEditClick} handleAnalyticsClick={handleAnalyticsClick} />
              </div>
              <h2 className="text-lg font-bold text-blue-900">{farm.name}</h2>
              <p className="text-gray-500 text-sm">{farm.location}</p>
              <span className={`inline-block mt-2 px-2 py-1 text-xs rounded font-medium ${farm.status === "active" ? "bg-blue-600 text-white" : "bg-gray-300 text-gray-700"}`}>{farm.status}</span>
              <div className="mt-4 text-sm grid grid-cols-2 gap-2 text-gray-700">
                <div>
                  <p className="font-medium">Fish Type</p>
                  <p>{farm.fishType}</p>
                </div>
                <div>
                  <p className="font-medium">Fish Cages</p>
                  <p>{farm.cages} cages</p>
                </div>
                <div>
                  <p className="font-medium">Current Stock</p>
                  <p>{farm.stock} fish</p>
                </div>
                <div>
                  <p className="font-medium">Total Harvested</p>
                  <p className="text-green-600">{farm.harvested}</p>
                </div>
                <div className="col-span-2 text-xs text-gray-400 mt-2">Last update: {farm.lastUpdate}</div>
                {farm.licenseNumber && (
                  <div className="col-span-2 text-xs text-gray-500 mt-2">License: {farm.licenseNumber}</div>
                )}
              </div>
              <div className="mt-4 flex gap-2">
                <button onClick={() => handleOpenOperationsForm(farm)} className="flex-1 px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition">Operations</button>
                <button onClick={() => handleAnalyticsClick(farm.id)} className="flex-1 px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition">Analytics</button>
              </div>
            </div>
          ))}
        </div>
      )}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-8 rounded-lg shadow-xl">
            <h2 className="text-xl font-bold mb-4">Confirm Deletion</h2>
            <p className="mb-6">Are you sure you want to delete this farm?</p>
            <div className="flex justify-end gap-4">
              <button onClick={cancelDelete} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">Cancel</button>
              <button onClick={confirmDelete} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">Delete</button>
            </div>
          </div>
        </div>
      )}
      {showOperationsForm && selectedFarm && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center">
          <FarmOperationsForm onSubmit={handleSaveOperation} onCancel={() => setShowOperationsForm(false)} />
        </div>
      )}
      {showEditModal && editingFarm && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-8 rounded-lg shadow-xl w-1/2">
            <h2 className="text-xl font-bold mb-4">Edit Farm: {editingFarm.name}</h2>
            <div className="flex justify-end gap-4 mt-6">
              <button onClick={() => setShowEditModal(false)} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">Cancel</button>
              <button onClick={() => console.log("Save changes for farm:", editingFarm.id)} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Save Changes</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const DropdownMenu = ({ farm, onDeleteClick, onEditClick, handleAnalyticsClick }) => {
  const handleEdit = () => onEditClick(farm);
  const handleAnalytics = () => handleAnalyticsClick(farm.id);
  const handleDelete = () => onDeleteClick(farm.id);
  return (
    <div className="relative group">
      <MoreVertical className="cursor-pointer text-gray-400" />
      <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-200 rounded shadow hidden group-hover:block z-10">
        <button onClick={handleEdit} className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 w-full text-sm">
          <Edit className="w-4 h-4" /> Edit
        </button>
        <button onClick={handleAnalytics} className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 w-full text-sm">
          <BarChart3 className="w-4 h-4" /> Analytics
        </button>
        <button onClick={handleDelete} className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 w-full text-sm text-red-600">
          <Trash2 className="w-4 h-4" /> Delete
        </button>
      </div>
    </div>
  );
};

const FarmOperationsForm = ({ onSubmit, onCancel }) => {
  const [inputStock, setInputStock] = useState(0);
  const [harvestedStock, setHarvestedStock] = useState(0);
  const [notes, setNotes] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    const newOperation = {
      id: Date.now(),
      date: new Date().toISOString().split("T")[0],
      inputStock,
      harvestedStock,
      notes,
    };
    onSubmit(newOperation);
  };
  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md space-y-4 max-w-md mx-auto">
      <h2 className="text-lg font-semibold text-gray-800">Record Farm Operation</h2>
      <div>
        <label className="block text-sm font-medium text-gray-700">Input Stock</label>
        <input type="number" value={inputStock} onChange={(e) => setInputStock(Number(e.target.value))} className="mt-1 block w-full border border-gray-300 rounded p-2 focus:ring-2 focus:ring-blue-500" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Harvested Stock</label>
        <input type="number" value={harvestedStock} onChange={(e) => setHarvestedStock(Number(e.target.value))} className="mt-1 block w-full border border-gray-300 rounded p-2 focus:ring-2 focus:ring-blue-500" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Notes</label>
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded p-2 focus:ring-2 focus:ring-blue-500" rows={3} placeholder="Optional remarks" />
      </div>
      <div className="flex justify-end gap-3">
        <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">Cancel</button>
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Save Operation</button>
      </div>
    </form>
  );
};


