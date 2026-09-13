import { BiData, BiLaptop, BiMouse, BiSolidVideoRecording, BiSpeaker, BiVideo, BiVideoRecording } from "react-icons/bi";
import { BsCpu, BsRouter, BsWatch } from "react-icons/bs";
import { FaPhotoVideo } from "react-icons/fa";
import { FaComputer, FaViadeo, FaVideo, FaVideoSlash } from "react-icons/fa6";
import { FcAudioFile } from "react-icons/fc";
import { FiSmartphone, FiVideo } from "react-icons/fi";
import { LiaTabletSolid } from "react-icons/lia";
import { MdAudiotrack } from "react-icons/md";
import { PiTelevision, PiTelevisionDuotone, PiTelevisionSimple } from "react-icons/pi";
import { TbVideo } from "react-icons/tb";
import AdAirpod from "../assets/ad-airpod.jpg";
import AdIpad from "../assets/ad-ipad.jpg";
import AdGoogle from "../assets/ad-google.jpg";
import AdSamsung from "../assets/ad-samsung.jpg";
import AdStadia from "../assets/ad-stadia.jpg";
import ProDisplayXDR from "../assets/ProDisplayXDR.png";
import ProDisplayXDRCase from "../assets/ProDisplayXDRCase.png";
import GamepadXboxOneX from "../assets/GamepadXboxOneX.png";
import IpadPro11 from "../assets/IpadPro11.png";
import Galaxys10 from "../assets/Galaxys10.png";
import SamsungQled4K from "../assets/SamsungQled4K.jpg";
import PortableSpeaker from "../assets/PortableSpeaker.jpg";
import MicrosoftSurfaceStudio from "../assets/MicrosoftSurfaceStudio.jpg";

export const brandName = "Constructor";


export const sidebarItems = [
  { id: 1, label: "SmartPhones", path: "", icon: FiSmartphone },
  { id: 2, label: "Laptops", path: "", icon: BiLaptop },
  { id: 3, label: "Computers", path: "", icon: FaComputer },
  { id: 4, label: "Accessories", path: "", icon: BsCpu },
  { id: 5, label: "Tablets", path: "", icon: LiaTabletSolid },
  { id: 6, label: "Video Games", path: "", icon: FiVideo },
  { id: 7, label: "Digital Watch", path: "", icon: BsWatch },
  { id: 8, label: "Television Set", path: "", icon: PiTelevisionSimple },
  { id: 9, label: "Appliances", path: "", icon: BiData },
  { id: 10, label: "Audio", path: "", icon: MdAudiotrack },
  { id: 11, label: "Controls", path: "", icon: BiMouse },
  { id: 12, label: "Equipment", path: "", icon: BsRouter },
  { id: 13, label: "Speakers", path: "", icon: BiSpeaker },
]
export const sidebarPromos = [
  {
    id: 'promo-1',
    title: "🔥 Summer Sale!",
    description: "Up to 50% off on all items",
    link: "/sale",
    bgColor: "bg-gradient-to-r from-orange-400 to-red-500",
  },
  {
    id: 'promo-2',
    title: "✨ New Arrivals",
    description: "Check out the latest gadgets",
    link: "/new-arrivals",
    bgColor: "bg-gradient-to-r from-blue-400 to-indigo-500",
  },
];

export const footerItems = [
  { id: 1, label: "Corporate sales", path: "#" },
  { id: 2, label: "Jobs", path: "#" },
  { id: 3, label: "News", path: "#" },
  { id: 4, label: "Sales Rules", path: "#" },
  { id: 5, label: "For partners", path: "#" },
  { id: 6, label: "Bonus program", path: "#" },
  { id: 7, label: "Bill Payment Verification", path: "#" },
  { id: 8, label: "Loans", path: "#" },
  { id: 9, label: "Delivery", path: "#" },
  { id: 10, label: "Service centers", path: "#" },
  { id: 11, label: "How to place an order", path: "#" },
  { id: 12, label: "Ways of payment", path: "#" },
  { id: 13, label: "Gift Cards", path: "#" },
  { id: 14, label: "Warranty service", path: "#" },
  { id: 15, label: "Order status ", path: "#" },
  { id: 16, label: "Knowledge base", path: "#" },
  { id: 17, label: "Feedback", path: "#" },
  { id: 18, label: "Exchange and return of goods", path: "#" },


]

export const bannerItems = [
  { id: 1, name: "Airpod", img: AdAirpod, path: "/airpod", span: "col-span-3" },
  { id: 2, name: "iPad", img: AdIpad, path: "/ipad", span: "col-span-3" },
  { id: 3, name: "Google", img: AdGoogle, path: "/google", span: "col-span-2" },
  { id: 4, name: "Samsung", img: AdSamsung, path: "/samsung", span: "col-span-2" },
  { id: 5, name: "Stadia", img: AdStadia, path: "/stadia", span: "col-span-2" },
];

export const product = [
  { id: 1, name: "Pro Display XDR", img: ProDisplayXDR, path: "/ProDisplayXDR", class: "z-1 w-3/4 aspect-[4/3] object-cover rounded-2xl b" },
  { id: 2, name: "Pro Display XDR Case", img: ProDisplayXDRCase, path: "/ProDisplayXDRCase", class: "z-1 w-3/4 aspect-[4/3] object-cover rounded-2xl b" },
  { id: 3, name: "Gamepad Xbox One X", img: GamepadXboxOneX, path: "/GamepadXboxOneX", class: "z-1 w-3/4 aspect-[4/3] object-cover rounded-2xl b" },
  { id: 4, name: "Ipad Pro 11", img: IpadPro11, path: "/IpadPro11", class: "z-1 w-3/4 aspect-[4/3] object-cover rounded-2xl b" },
  { id: 5, name: "Samsung Galaxy s10", img: Galaxys10, path: "/SamsungGalaxys10", class: "w-3/4 aspect-[4/3] object-cover rounded-2xl" },
  { id: 6, name: "Samsung Qled 4K", img: SamsungQled4K, path: "/SamsungQled4K", class: "w-3/4 aspect-[4/3] object-cover rounded-2xl" },
  { id: 7, name: "Portable Speaker", img: PortableSpeaker, path: "/PortableSpeaker", class: "w-3/4 aspect-[4/3] object-cover rounded-2xl" },
  { id: 8, name: "Microsoft Surface Studio", img: MicrosoftSurfaceStudio, path: "/MicrosoftSurfaceStudio", class: "w-3/4 aspect-[4/3] object-cover rounded-2xl" },
]

 export const InputFields = [
     { label: "FirstName", type: "text", holder: "FirstName" },
     { label: "LastName", type: "text", holder: "LastName" },
     { label: "Email", type: "email", holder: "example@gmail.com" },
     { label: "Tel", type: "tel", holder: "+1 000 000" },
     { label: "Password", type: "password", holder: "1234?" },
     { label: "NickName", type: "text", holder: "NickName" },
  ]