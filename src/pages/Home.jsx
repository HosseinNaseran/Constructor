import { MdMail } from "react-icons/md";
import AdAirpod from "../assets/ad-Airpod.jpg"
import AdGoogle from "../assets/ad-google.jpg"
import AdSamsung from "../assets/ad-samsung.jpg"
import AdIpad from "../assets/ad-ipad.jpg"
import AdStadia from "../assets/ad-stadia.jpg"
export default function Home(){
    return(
        <div className="w-290">
        <header className="flex flex-col md:flex-row justify-between  p-7 mt-20 gap-6">
            <div className="relative">

            <span className="absolute -top-12 md:-top-16 text-6xl md:text-9xl font-bold text-gray-100 select-none">New</span>
            <h1 className="relative text-2xl font-bold">Hypermarket Electronics</h1>
            </div>

            <div className="flex h-fit gap-5 items-center">
                <div className="rounded-3xl shadow-sm p-3 px-5 gap-2 shadow-gray-300 flex items-center ">
                    <MdMail className="text-gray-400"/>
                    <input type="email" id="email" name="email" className="outline-0 text-sm" placeholder="Your Email" />
                </div>
                <div>
                    <button type="button" className="py-3 px-4 text-[14px] font-bold text-white bg-orange-500 rounded-3xl">Subscribe</button>
                </div>
            </div>

        </header>
        <main className="mt-20">
            <img src={AdAirpod} alt="" className="rounded-2xl" />
            <img src={AdGoogle} alt="" className="rounded-2xl" />
            <img src={AdSamsung} alt="" className="rounded-2xl" />
            <img src={AdIpad} alt="" className="rounded-2xl" />
            <img src={AdStadia} alt="" className="rounded-2xl" />
        </main>
        </div>
    )
}