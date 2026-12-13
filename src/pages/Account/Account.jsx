import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiHome } from "react-icons/fi";
import User from "../../assets/User.png";
import Input from "../../components/Input";
import Section from "../../components/Section";
import Spinner from "../../components/Spinner";
import LoadingButton from "../../components/LoadingButton";
import { AtributesFeilds, InputFields } from "../../constants";
import { supabase } from "../../services/supabaseClient";
import { addressService, profileService } from "../../services/accountService";
import { useAuth } from "../../context/authContext";
import { useToast } from "../../context/ToastContext";

const PROFILE_KEYS = [
  "first_name", "last_name", "phone", "nickname", "about",
  "height_unit", "height", "weight_unit", "weight",
  "birth_day", "birth_month", "birth_year", "gender",
];

const heightOptions = (unit) =>
  unit === "Centimeters"
    ? Array.from({ length: 101 }, (_, i) => `${120 + i} cm`)
    : Array.from({ length: 48 }, (_, i) => `${4 + Math.floor(i / 12)}' ${i % 12}"`);

const DEFAULTS = {
  ...Object.fromEntries(PROFILE_KEYS.map((k) => [k, ""])),
  height_unit: "Feet / Inches",
  height: heightOptions("Feet / Inches")[0],
  weight_unit: "Kilograms",
};

export default function Account() {
  const { user } = useAuth();
  const { notify } = useToast();
  const userId = user?.id;

  const [form, setForm] = useState(DEFAULTS);
  const [defaultAddress, setDefaultAddress] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [preview, setPreview] = useState(User);
  const uploadRef = useRef(null);

  useEffect(() => {
    if (!userId) return;
    let ignore = false;
    (async () => {
      setIsLoading(true);
      const [{ data, error }, addresses] = await Promise.all([
        supabase.from("profiles").select("*").eq("id", userId).maybeSingle(),
        addressService.list().catch(() => []),
      ]);
      if (ignore) return;

      if (error) notify("Could not load your profile.", "error");
      else if (data) {
        const saved = {};
        PROFILE_KEYS.forEach((k) => {
          if (data[k] !== null && data[k] !== undefined) saved[k] = String(data[k]);
        });
        if (!saved.first_name && data.full_name) {
          const [first, ...rest] = data.full_name.trim().split(" ");
          saved.first_name = first;
          if (rest.length && !saved.last_name) saved.last_name = rest.join(" ");
        }
        setForm((prev) => ({ ...prev, ...saved }));
        if (data.avatar_url) setPreview(data.avatar_url);
      }
      setDefaultAddress(addresses.find((a) => a.isDefault) || null);
      setIsLoading(false);
    })();
    return () => {
      ignore = true;
    };
  }, [userId, notify]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => {
      const next = { ...prev, [name]: value };
      if (name === "height_unit") next.height = heightOptions(value)[0];
      return next;
    });
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const payload = { id: userId };
      PROFILE_KEYS.forEach((k) => {
        payload[k] = form[k] === "" ? null : form[k];
      });
      const { error } = await supabase.from("profiles").upsert(payload);
      if (error) throw error;
      notify("Profile saved successfully.");
    } catch {
      notify("Could not save your profile.", "error");
    } finally {
      setIsSaving(false);
    }
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) return notify("Please choose an image file.", "error");
    if (file.size > 2 * 1024 * 1024) return notify("Image must be under 2 MB.", "error");

    setIsUploading(true);
    try {
      setPreview(await profileService.uploadAvatar(userId, file));
      notify("Photo updated.");
    } catch (err) {
      notify(err.message, "error");
    } finally {
      setIsUploading(false);
    }
  };

  const weightSuffix = form.weight_unit === "Pounds" ? "LBS" : "KG";

  if (isLoading) {
    return (
      <div className="w-full flex justify-center py-32 text-blue-600">
        <Spinner size={36} />
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col items-center">
      <h1 className="text-2xl text-gray-600 font-bold mt-7">Account</h1>

      <Section title="Account Profile">
        <div className="mb-6 md:mb-10">
          <div className="flex flex-col md:flex-row gap-6 md:gap-10 items-center">
            <div className="relative flex justify-center">
              <img
                src={preview}
                alt="User"
                className="w-28 h-28 md:w-40 md:h-40 object-cover rounded-full border-4 border-gray-50 shadow-sm"
              />
              <div className="absolute -bottom-2 bg-black rounded-full py-1.5 px-3 text-white text-[10px] md:text-[12px] shadow-md">
                <button
                  type="button"
                  onClick={() => uploadRef.current.click()}
                  disabled={isUploading}
                  className="cursor-pointer font-bold disabled:opacity-60"
                >
                  {isUploading ? "Uploading..." : "Change"}
                </button>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  ref={uploadRef}
                  onChange={handleImageChange}
                />
              </div>
            </div>

            <div className="flex gap-2 flex-col w-full">
              <h2 className="text-sm md:text-base text-gray-600 font-medium">About me</h2>
              <textarea
                className="w-full max-h-40 border-gray-200 border rounded-xl md:rounded-2xl outline-0 p-3 md:p-4 text-sm focus:border-blue-400 transition-colors bg-gray-50 focus:bg-white"
                name="about"
                placeholder="Write something about yourself..."
                value={form.about}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-7">
          {InputFields.map((field) => (
            <Input
              key={field.id}
              id={field.id}
              label={field.label}
              type={field.type}
              placeholder={field.placeholder}
              value={field.id === "email" ? (user?.email ?? "") : form[field.id]}
              onChange={handleChange}
              disabled={field.readOnly}
            />
          ))}
        </div>
      </Section>

      <Section title="Attributes">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-7">
          {AtributesFeilds.map((field) => {
            if (field.type === "group") {
              return (
                <div key={field.id} className="flex flex-col gap-2 col-span-2">
                  <label className="text-gray-600 font-medium">{field.label}</label>
                  <div className="flex gap-3">
                    {field.fields.map((sub) => (
                      <div key={sub.id} className="flex-1">
                        <Input
                          id={sub.id}
                          name={sub.name}
                          type={sub.type}
                          placeholder={sub.placeholder}
                          options={sub.options}
                          value={form[sub.id]}
                          onChange={handleChange}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              );
            }
            return (
              <Input
                key={field.id}
                id={field.id}
                label={field.label}
                type={field.type}
                placeholder={field.placeholder}
                options={field.id === "height" ? heightOptions(form.height_unit) : field.options}
                value={form[field.id]}
                onChange={handleChange}
                suffix={field.id === "weight" ? weightSuffix : undefined}
              />
            );
          })}
        </div>
      </Section>

      <Section title="Default Address">
        {defaultAddress ? (
          <div className="border border-gray-200 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <FiHome className="text-blue-600" />
              <h3 className="font-semibold text-gray-800">{defaultAddress.title}</h3>
              <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
                DEFAULT
              </span>
            </div>
            <p className="text-sm text-gray-500">{defaultAddress.receiver}</p>
            <p className="text-sm text-gray-500 whitespace-pre-line">{defaultAddress.address}</p>
            <p className="text-sm text-gray-500">
              {[defaultAddress.city, defaultAddress.state, defaultAddress.postalCode].filter(Boolean).join(", ")}
            </p>
            <Link
              to="/account/addresses"
              className="inline-block mt-4 text-sm text-blue-600 hover:text-blue-800 font-medium"
            >
              Manage Addresses →
            </Link>
          </div>
        ) : (
          <div className="text-sm text-gray-400">
            No address saved yet.{" "}
            <Link to="/account/addresses" className="text-blue-600 hover:underline">
              Add one
            </Link>
          </div>
        )}
      </Section>

      <div className="w-full max-w-5xl px-2 md:px-10 mb-10">
        <LoadingButton
          onClick={handleSave}
          isLoading={isSaving}
          loadingText="Saving..."
          className="w-full sm:w-48 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-full shadow-lg cursor-pointer"
        >
          Save Changes
        </LoadingButton>
      </div>
    </div>
  );
}