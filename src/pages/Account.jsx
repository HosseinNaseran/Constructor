import User from "../assets/User.png";
import Input from "../components/Input";
import { InputFields } from "../constants";

export default function Account() {

 
  return (
    <div className="w-full flex flex-col justify-center items-center">
      <h1>Account</h1>
      <div className="shadow-2xl m-10 p-15 rounded-2xl ">
        <div className="flex justify-between my-10">
          <div>
            <h2>Account Profile</h2>
            <div className="relative">
              <img src={User} alt="" className="w-30" />
              <div className="absolute">
                <button>Change</button>
              </div>
            </div>
          </div>
          <div>
            <h2>About me</h2>
            <textarea name="AboutUser" id=""></textarea>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-7">
        {InputFields.map((input)=>(
          <Input key={input.label} label={input.label} type={input.type} pHolder={input.holder}/>
        ))}
          
      </div>
    </div>
    
    </div>
  )
}
