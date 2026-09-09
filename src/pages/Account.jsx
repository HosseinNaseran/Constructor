import User from "../assets/User.png";

export default function Account() {
  return (
    <div className="w-full flex flex-col justify-center items-center">
      <h1>Account</h1>
      <div className="shadow m-10">
        <div>
          <div>
            <h2>Account Profile</h2>
            <div className="">
              <img src={User} alt="" className="w-30" />
              <div>
                <button>Change</button>
              </div>
            </div>
          </div>
          <div>
            <h2>About me</h2>
            <textarea name="AboutUser" id=""></textarea>
          </div>
        </div>
        <div>
          <div>
            <label>FirstName</label>
            <div>
              <input type="text" placeholder="Name.." />
            </div>
          </div>
          <div>
            <label>SecondName</label>
            <div>
              <input type="text" placeholder="LastName" />
            </div>
          </div>
          <div>
            <label>NickName</label>
            <div>
              <input type="text" placeholder="NickName.." />
            </div>
          </div>
          <div>
            <label>Email</label>
            <div>
              <input type="email" placeholder="you@gmail.com" />
            </div>
          </div>
          <div>
            <label>Phone Number</label>
            <div>
              <input type="tel" placeholder="+1 000 000 00 00" />
            </div>
          </div>
          <div>
            <label>Password</label>
            <div>
              <input type="password" placeholder="1234?!" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
