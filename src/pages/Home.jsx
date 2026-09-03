import { MdMail } from "react-icons/md";

export function Home(){
    return(
        <header className="flex justify-between w-full p-7 mt-20">
            <div className="relative">

            <span className="absolute -top-16 text-9xl font-bold text-gray-100">New</span>
            <h1 className="relative text-2xl font-bold">Hypermarket Electronics</h1>
            </div>

            <div className="flex h-fit gap-5 items-center">
                <div className="rounded-3xl shadow-sm p-3 px-5 gap-2 shadow-gray-300 flex items-center ">
                    <MdMail className="text-gray-400"/>
                    <input type="email" className="outline-0 text-sm" placeholder="Your Email" />
                </div>
                <div>
                    <button className="py-3 px-4 text-[14px] font-bold text-white bg-orange-500 rounded-3xl">Subscribe</button>
                </div>
            </div>

        </header>
    )
}