import { useRef, useState } from "react";
import User from "../../assets/User.png";
import Input from "../../components/Input";
import Section from "../../components/Section";
import { AtributesFeilds, InputFields } from "../../constants";
import { Link } from "react-router-dom";
import { FiHome } from "react-icons/fi";

export default function Account({ defaultAddress }) {
  const [weightUnit, setWeightUnit] = useState("Kilograms");
  const [gender, setGender] = useState("");

  const uploadRef = useRef(null);
  const [preview, setPreview] = useState(User);

  function handleClick(e) {
    if (e.target.tagName !== "INPUT") {
      uploadRef.current.click();
    }
  }
  function handleImageChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
  }

  const handleUnitChange = (e) => {
    setWeightUnit(e.target.value);
  };

  const handleGenderChange = (e) => {
    setGender(e.target.value);
  };

  const getWeightSuffix = () => {
    if (weightUnit === "Kilograms") return "KG";
    if (weightUnit === "Pounds") return "LBS";
    return "KG";
  };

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
                <button
                  onClick={handleClick}
                  className="cursor-pointer font-bold"
                >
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
              <h2 className="text-sm md:text-base text-gray-600 font-medium">
                About me
              </h2>
              <textarea
                className="w-full max-h-40 border-gray-200 border rounded-xl md:rounded-2xl outline-0 p-3 md:p-4 text-sm focus:border-blue-400 transition-colors bg-gray-50 focus:bg-white"
                name="aboutUser"
                placeholder="Write something about yourself..."
              ></textarea>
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
            />
          ))}
        </div>
      </Section>

      <Section title="Attributes">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-7">
          {AtributesFeilds.map((field) => {
            if (field.type === "group") {
              return (
                <div
                  key={field.id}
                  className="flex flex-col gap-2 col-span-2 md:col-span-2"
                >
                  <label className="text-gray-600 font-medium">
                    {field.label}
                  </label>
                  <div className="flex gap-3">
                    {field.fields.map((subField) => (
                      <div key={subField.id} className="flex-1">
                        <Input
                          id={subField.id}
                          type={subField.type}
                          placeholder={subField.placeholder}
                          options={subField.options}
                          name={subField.name}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              );
            }

            const extraProps = {};

            if (field.id === "unitWeight") {
              extraProps.onChange = handleUnitChange;
            }

            if (field.id === "weight") {
              extraProps.suffix = getWeightSuffix();
            }

            if (field.id === "gender") {
              extraProps.value = gender;
              extraProps.onChange = handleGenderChange;
            }

            return (
              <Input
                key={field.id}
                id={field.id}
                label={field.label}
                type={field.type}
                placeholder={field.placeholder}
                options={field.options}
                {...extraProps}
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
              <h3 className="font-semibold text-gray-800">
                {defaultAddress.title}
              </h3>
              <span
                className="bg-green-100 text-green-700 text-[10px] 
          font-bold px-2 py-0.5 rounded-full"
              >
                DEFAULT
              </span>
            </div>
            <p className="text-sm text-gray-500">{defaultAddress.receiver}</p>
            <p className="text-sm text-gray-500 whitespace-pre-line">
              {defaultAddress.address}
            </p>
            <p className="text-sm text-gray-500">{defaultAddress.postalCode}</p>

            <Link
              to="/account/addresses"
              className="inline-block mt-4 text-sm text-blue-600 
          hover:text-blue-800 font-medium"
            >
              Manage Addresses →
            </Link>
          </div>
        ) : (
          <p className="text-gray-400 text-sm">No address saved yet.</p>
        )}
      </Section>
    </div>
  );
}
