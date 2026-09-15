import { useState } from "react";
import User from "../assets/User.png";
import Input from "../components/Input";
import { AtributesFeilds, InputFields, LocationFields } from "../constants";

export default function Account() {
  
  const [weightUnit, setWeightUnit] = useState("Pounds");

  
  const [gender, setGender] = useState("");

  

  const handleUnitChange = (e) => {
    setWeightUnit(e.target.value);
  };

  
  const handleGenderChange = (e) => {
    setGender(e.target.value);
  };

  
  const getWeightSuffix = () => {
    if (weightUnit === "Kilograms") return "KG";
    if (weightUnit === "Pounds") return "LBS";
    return "LBS";
  };

  return (
    <div className="w-full flex flex-col items-center">
      <h1 className="text-2xl text-gray-600 font-bold mt-7">Account</h1>

      <div className="shadow-2xl m-10 p-14 rounded-2xl w-full max-w-5xl">
        <div className="mb-10">
          <h2 className="mb-10 text-xl font-semibold text-gray-700">
            Account Profile
          </h2>
          <div className="flex gap-10 items-center">
            <div className="relative flex justify-center">
              <img src={User} alt="User" className="w-40 object-contain" />
              <div className="absolute bottom-2 bg-black rounded-full py-2 px-4 text-white text-[12px]">
                <button className="cursor-pointer">Change</button>
              </div>
            </div>
            <div className="flex gap-2 flex-col w-full">
              <h2 className="text-gray-600">About me</h2>
              <textarea
                className="w-full max-h-40 border-gray-300 border rounded-2xl outline-0 p-4 focus:border-blue-400 transition-colors"
                name="aboutUser"
                placeholder="Write something about yourself..."
              ></textarea>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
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
      </div>

      <div className="shadow-2xl m-10 p-14 rounded-2xl w-full max-w-5xl">
        <h2 className="mb-10 text-xl font-semibold text-gray-700">
          Attributes
        </h2>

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
      </div>
      <div className="shadow-2xl m-10 p-14 rounded-2xl w-full max-w-5xl">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-xl font-semibold text-gray-700">Location</h2>
          <button className="text-gray-400 hover:text-gray-600 cursor-pointer">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 15l7-7 7 7"
              />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {LocationFields.map((field) => (
            <div
              key={field.id}
              className={field.colSpan === 2 ? "md:col-span-2" : ""}
            >
              <Input
                id={field.id}
                label={field.label}
                type={field.type}
                placeholder={field.placeholder}
                options={field.options}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
