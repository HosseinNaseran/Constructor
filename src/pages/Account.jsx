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
import { useAuth } from "../../context/authContext";


const PROFILE_KEYS = [
  "first_name", "last_name", "phone", "nickname", "about",
  "height_unit", "height", "weight_unit", "weight",
  "birth_day", "birth_month", "birth_year", "gender",
];

const EMPTY = Object.fromEntries(PROFILE_KEYS.map((k) => [k, ""]));
const DEFAULTS = {
  ...EMPTY,
  height_unit: "Feet / Inches",
  height: "4' 0\"",
  weight_unit: "Kilograms",
};

export default function Account({ defaultAddress }) {
  const { user } = useAuth();
  const userId = user?.id;

  const [form, setForm] = useState(DEFAULTS);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState(null); 

  const uploadRef = useRef(null);
  const [preview, setPreview] = useState(User);

  
  useEffect(() => {
    if (!userId) return;
    let ignore = false;

    (async () => {
      setIsLoading(true);
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .maybeSingle(); 

      if (ignore) return;

      if (error) {
        setMessage({ type: "error", text: error.message });
      } else if (data) {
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
      }
      setIsLoading(false);
    })();

    return () => { ignore = true; };
  }, [userId]); 

  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setMessage(null);
  };

  
  const handleSave = async () => {
    setMessage(null);
    setIsSaving(true);
    try {
      const payload = { id: userId };
      PROFILE_KEYS.forEach((k) => {
        payload[k] = form[k] === "" ? null : form[k];
      });

      const { error } = await supabase.from("profiles").upsert(payload);
      if (error) throw error;

      setMessage({ type: "success", text: "Profile saved successfully." });
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setIsSaving(false);
    }
  };

  
  function handleClick(e) {
    if (e.target.tagName !== "INPUT") uploadRef.current.click();
  }
  function handleImageChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
  }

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
                className="w-28 h-28 md:w-40 md:h-33 object-cover rounded-full border-4 border-gray-50 shadow-sm"
              />
              <div className="absolute -bottom-2 bg-black rounded-full py-1.5 px-3 text-white text-[10px] md:text-[12px] shadow-md">
                <button onClick={handleClick} className="cursor-pointer font-bold">
                  Change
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
                <div key={field.id} className="flex flex-col gap-2 col-span-2 md:col-span-2">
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
                options={field.options}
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
            <p className="text-sm text-gray-500">{defaultAddress.postalCode}</p>
            <Link to="/account/addresses" className="inline-block mt-4 text-sm text-blue-600 hover:text-blue-800 font-medium">
              Manage Addresses →
            </Link>
          </div>
        ) : (
          <p className="text-gray-400 text-sm">No address saved yet.</p>
        )}
      </Section>

      <div className="w-full max-w-5xl px-2 md:px-10 mb-10 flex flex-col sm:flex-row items-center gap-4">
        <LoadingButton
          onClick={handleSave}
          isLoading={isSaving}
          loadingText="Saving..."
          className="w-full sm:w-48 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-full shadow-lg cursor-pointer"
        >
          Save Changes
        </LoadingButton>

        {message && (
          <p className={`text-sm ${message.type === "error" ? "text-red-500" : "text-green-600"}`}>
            {message.text}
          </p>
        )}
      </div>
    </div>
  );
}