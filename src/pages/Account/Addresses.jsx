import { useCallback, useEffect, useState } from "react";
import Section from "../../components/Section";
import Input from "../../components/Input";
import AddressCard from "../../components/AddressCard";
import LoadingButton from "../../components/LoadingButton";
import Spinner from "../../components/Spinner";
import { LocationFields } from "../../constants";
import { addressService } from "../../services/accountService";
import { useToast } from "../../context/ToastContext";

const EMPTY = { title: "", receiver: "", country: "", state: "", city: "", postalCode: "", address: "" };

export default function Addresses() {
  const { notify } = useToast();
  const [addresses, setAddresses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(EMPTY);
  const [isSaving, setIsSaving] = useState(false);

  const load = useCallback(async () => {
    try {
      setAddresses(await addressService.list());
    } catch (err) {
      notify(err.message, "error");
    } finally {
      setIsLoading(false);
    }
  }, [notify]);

  useEffect(() => {
    load();
  }, [load]);

  const openNew = () => {
    setEditingId(null);
    setFormData(EMPTY);
    setShowForm(true);
  };

  const handleEdit = (address) => {
    setEditingId(address.id);
    setFormData({
      title: address.title,
      receiver: address.receiver,
      country: address.country,
      state: address.state,
      city: address.city,
      postalCode: address.postalCode,
      address: address.address,
    });
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(EMPTY);
  };

  const handleChange = (e) => setFormData((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      if (editingId) await addressService.update(editingId, formData);
      else await addressService.create(formData, addresses.length === 0);
      notify(editingId ? "Address updated" : "Address saved");
      closeForm();
      await load();
    } catch (err) {
      notify(err.message, "error");
    } finally {
      setIsSaving(false);
    }
  };

  const handleRemove = async (id) => {
    if (!window.confirm("Remove this address?")) return;
    try {
      const target = addresses.find((a) => a.id === id);
      await addressService.remove(id);
      const rest = addresses.filter((a) => a.id !== id);
      if (target?.isDefault && rest.length) await addressService.setDefault(rest[0].id);
      await load();
    } catch (err) {
      notify(err.message, "error");
    }
  };

  const handleSetDefault = async (id) => {
    try {
      await addressService.setDefault(id);
      await load();
    } catch (err) {
      notify(err.message, "error");
    }
  };

  return (
    <div className="w-full flex flex-col items-center">
      <h1 className="text-2xl text-gray-600 font-bold mt-7">Addresses</h1>

      <Section title="Saved Addresses">
        <p className="text-sm text-gray-500 mb-6">
          Your default address is selected automatically at checkout.
        </p>

        <button
          onClick={openNew}
          className="px-4 py-2.5 border border-blue-600 text-blue-600 rounded-full hover:bg-blue-600 duration-300 hover:text-white cursor-pointer text-sm font-medium"
        >
          + New Address
        </button>

        {isLoading ? (
          <div className="flex justify-center py-10 text-blue-600">
            <Spinner size={28} />
          </div>
        ) : addresses.length === 0 ? (
          <p className="text-gray-400 text-sm mt-6">No address saved yet.</p>
        ) : (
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
        )}
      </Section>

      {showForm && (
        <Section title={editingId ? "Edit Address" : "New Address"}>
          <form onSubmit={handleSave}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {LocationFields.map((field) => (
                <div key={field.id} className={field.colSpan === 2 ? "md:col-span-2" : ""}>
                  <Input
                    id={field.id}
                    name={field.id}
                    label={field.label}
                    type={field.type}
                    placeholder={field.placeholder}
                    options={field.options}
                    value={formData[field.id]}
                    onChange={handleChange}
                    required
                  />
                </div>
              ))}
            </div>

            <div className="flex gap-3 mt-10">
              <LoadingButton
                type="submit"
                isLoading={isSaving}
                loadingText="Saving..."
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-full transition-all duration-300 shadow-lg cursor-pointer"
              >
                Save
              </LoadingButton>
              <button
                type="button"
                onClick={closeForm}
                disabled={isSaving}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-2 px-6 rounded-full transition-all duration-300 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        </Section>
      )}
    </div>
  );
}