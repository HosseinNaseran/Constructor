import { useState } from "react";
import Section from "../../components/Section";
import Input from "../../components/Input";
import AddressCard from "../../components/AddressCard";
import { LocationFields, UserAddresses } from "../../constants";

export default function Addresses() {
  const [addresses, setAddresses] = useState(UserAddresses);
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    receiver: "",
    country: "",
    state: "",
    city: "",
    postalCode: "",
    address: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    const newAddress = {
      ...formData,
      id: Date.now(),
      type: "home",
      isDefault: addresses.length === 0,
    };
    setAddresses((prev) => [...prev, newAddress]);
    setFormData({
      title: "",
      receiver: "",
      country: "",
      state: "",
      city: "",
      postalCode: "",
      address: "",
    });
    setShowForm(false);
  };

  const handleRemove = (id) => {
    if (window.confirm("Remove this address?")) {
      setAddresses((prev) => prev.filter((addr) => addr.id !== id));
    }
  };

  const handleSetDefault = (id) => {
    setAddresses((prev) =>
      prev.map((addr) => ({ ...addr, isDefault: addr.id === id }))
    );
  };

  const handleEdit = (address) => {
    console.log("Edit:", address);
  };

  return (
    <div className="w-full flex flex-col items-center">
      <h1 className="text-2xl text-gray-600 font-bold mt-7">Addresses</h1>

      <Section title="Saved Addresses">
        <p className="text-sm text-gray-500 mb-6">
          Your default address is selected automatically at checkout.
        </p>

        <button
          onClick={() => setShowForm(true)}
          className="px-4 py-2.5 border border-blue-600 text-blue-600 
            rounded-full hover:bg-blue-600 duration-300 hover:text-white 
            cursor-pointer text-sm font-medium"
        >
          + New Address
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
          {addresses.map((address) => (
            <AddressCard
              key={address.id}
              address={address}
              onEdit={handleEdit}
              onRemove={handleRemove}
              onSetDefault={handleSetDefault}
            />
          ))}
        </div>
      </Section>

      {showForm && (
        <Section title="New Address">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {LocationFields.map((field) => (
              <div
                key={field.id}
                className={field.colSpan === 2 ? "md:col-span-2" : ""}
              >
                <Input
                  id={field.id}
                  name={field.id}
                  label={field.label}
                  type={field.type}
                  placeholder={field.placeholder}
                  options={field.options}
                  value={formData[field.id] || ""}
                  onChange={handleChange}
                />
              </div>
            ))}
          </div>

          <div className="flex gap-3 mt-10">
            <button
              onClick={handleSave}
              className="bg-blue-600 hover:bg-blue-700 text-white 
                font-semibold py-2 px-6 rounded-full transition-all 
                duration-300 shadow-lg hover:shadow-xl cursor-pointer"
            >
              Save
            </button>
            <button
              onClick={() => setShowForm(false)}
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 
                font-semibold py-2 px-6 rounded-full transition-all 
                duration-300 cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </Section>
      )}
    </div>
  );
}