

export default function Toggle({ value, onChange }) {
  // const [active, setActive] = useState(false);

  // const handleToggle = () => {
  //   setActive(!active);
  //   console.log(active);
  // };

  return (
    <label>
      <input
        type="checkbox"
        checked={value}
        onChange={onChange}
        className="sr-only peer"
      />

      <div
        className="relative w-10 h-6 bg-gray-600 rounded-full peer-checked:bg-blue-500 transition-colors duration-300
        after:content-[''] after:absolute after:top-1 after:left-1 
         after:bg-white after:rounded-full after:h-4 after:w-4 
          after:transition-all peer-checked:after:translate-x-4

      "
      />
    </label>

    // <div>
    //   {active ? (
    //     <div onClick={handleToggle} className="bg-gray-400 rounded-2xl w-10 h-6 flex items-center">
    //       <button

    //         className="bg-white rounded-full w-4 h-4 m-1 "
    //       ></button>
    //     </div>
    //   ) : (
    //     <div onClick={handleToggle} className="bg-blue-500 rounded-2xl w-10 h-6 flex items-center justify-end">
    //       <button

    //         className="bg-white rounded-full w-4 h-4 m-1 "
    //       ></button>
    //     </div>
    //   )}
    // </div>
  );
}
