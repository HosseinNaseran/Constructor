import { BiData, BiLaptop, BiMouse, BiSpeaker } from "react-icons/bi";
import { BsCpu, BsRouter, BsWatch } from "react-icons/bs";
import { FaComputer } from "react-icons/fa6";
import { FiClock, FiCreditCard, FiHeart, FiHome, FiLock, FiMail, FiSettings, FiSmartphone, FiUsers, FiVideo } from "react-icons/fi";
import { LiaTabletSolid } from "react-icons/lia";
import { MdAudiotrack } from "react-icons/md";
import { PiClock, PiClockLight, PiTelevisionSimple } from "react-icons/pi";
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
import { RiFileHistoryFill, RiFileHistoryLine } from "react-icons/ri";

export const brandName = "Constructor";
export const sidebarItems = [
  
  { id: "smartphones", label: "SmartPhones", path: "/catalog/smartphones", icon: FiSmartphone },
  { id: "laptops", label: "Laptops", path: "/catalog/laptops", icon: BiLaptop },
  { id: "tablets", label: "Tablets", path: "/catalog/tablets", icon: LiaTabletSolid },
  { id: "mobile-accessories", label: "Accessories", path: "/catalog/mobile-accessories", icon: BsCpu },

  
  { id: "computers", label: "Computers", path: "#", icon: FaComputer },
  { id: "video-games", label: "Video Games", path: "#", icon: FiVideo },
  { id: "digital-watch", label: "Digital Watch", path: "/catalog/mobile-accessories", icon: BsWatch },
  { id: "television", label: "Television Set", path: "#", icon: PiTelevisionSimple },
  { id: "appliances", label: "Appliances", path: "#", icon: BiData },
  { id: "audio", label: "Audio", path: "/catalog/mobile-accessories", icon: MdAudiotrack },
  { id: "controls", label: "Controls", path: "/catalog/mobile-accessories", icon: BiMouse },
  { id: "equipment", label: "Equipment", path: "/catalog/mobile-accessories", icon: BsRouter },
  { id: "speakers", label: "Speakers", path: "/catalog/mobile-accessories", icon: BiSpeaker },
];

export const techCategories = sidebarItems.filter(item => item.path.startsWith("/catalog"));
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
  { id: 1, name: "Airpod", img: AdAirpod, path: "/catalog/mobile-accessories", span: "col-span-3" },
  { id: 2, name: "iPad", img: AdIpad, path: "/catalog/tablets", span: "col-span-3" },
  { id: 3, name: "Google", img: AdGoogle, path: "/catalog/mobile-accessories", span: "col-span-2" },
  { id: 4, name: "Samsung", img: AdSamsung, path: "/catalog/mobile-accessories", span: "col-span-2" },
  { id: 5, name: "Stadia", img: AdStadia, path: "/catalog/mobile-accessories", span: "col-span-2" },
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
  { id: 1, label: "FirstName", type: "text", placeholder: "FirstName", ShowInOrder: true },
  { id: 2, label: "LastName", type: "text", placeholder: "LastName", ShowInOrder: true },
  { id: 3, label: "Email", type: "email", placeholder: "example@gmail.com", ShowInOrder: true },
  { id: 4, label: "Tel", type: "tel", placeholder: "+1 000 000", ShowInOrder: true },
  { id: 5, label: "Password", type: "password", placeholder: "1234?" },
  { id: 6, label: "NickName", type: "text", placeholder: "NickName" },
];

export const AtributesFeilds = [
  {
    id: "unitHeight",
    label: "Unit Height",
    type: "select",
    options: ["Feet / Inches", "Centimeters"],
  },
  {
    id: "height",
    label: "Height",
    type: "select",
    options: ["4' 0\"", "4' 1\"", "4' 2\""],
  },
  {
    id: "unitWeight",
    label: "Unit Weight",
    type: "select",
    options: ["Kilograms", "Pounds"],
  },
  {
    id: "weight",
    label: "Weight",
    type: "number",
    placeholder: "Weight",
    suffix: "KG",
  },
  {
    id: "dateOfBirth",
    label: "Date of Birth",
    type: "group",
    fields: [
      { id: "day", name: "day", type: "select", placeholder: "Day", options: Array.from({ length: 31 }, (_, i) => i + 1) },
      { id: "month", name: "month", type: "select", placeholder: "Month", options: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] },
      { id: "year", name: "year", type: "select", placeholder: "Year", options: Array.from({ length: 50 }, (_, i) => 2024 - i) },
    ],
  },
  {
    id: "gender",
    label: "Gender",
    type: "radio",
    options: [
      { label: "Male", value: "male" },
      { label: "Female", value: "female" },
    ],
  },
];

export const LocationFields = [
  {
    id: "title",
    label: "Title",
    type: "text",
    placeholder: "Home, Work, ...",
  },
  {
    id: "receiver",
    label: "Receiver Name",
    type: "text",
    placeholder: "Brent Cook",
  },
  {
    id: "country",
    label: "Country / Region",
    type: "select",
    options: ["United States", "Canada", "Iran", "UK"],
  },
  {
    id: "state",
    label: "State",
    type: "select",
    options: ["Alabama", "California", "New York", "Texas"],
  },
  {
    id: "city",
    label: "City",
    type: "select",
    options: ["Adamsville", "Los Angeles", "New York", "Houston"],
  },
  {
    id: "postalCode",
    label: "Zip Code",
    type: "text",
    placeholder: "72217",
  },
  {
    id: "address",
    label: "Address",
    type: "text",
    placeholder: "121 Blue Hill Rd, Hopewell Junction, NY 12533",
    colSpan: 2,
  },
];

export const bagItems = [
  {
    id: 1,
    name: "Orange Sports Dress",
    image: "https://via.placeholder.com/100",
    size: "Size 10",
    price: 32,
    quantity: 1,
  },
  {
    id: 2,
    name: "Red Jacket with White Lines",
    image: "https://via.placeholder.com/100",
    size: "Size 10",
    price: 78,
    quantity: 2,
  },
  {
    id: 3,
    name: "Black Leather Jacket",
    image: "https://via.placeholder.com/100",
    size: "Size 10",
    price: 78,
    quantity: 1,
  },
];

export const quantityOptions = [1, 2, 3, 4, 5];

export const AccountMenuItems = [
  { id: 1, label: "Account", icon: FiSettings, path: "/account" },
  { id: 2, label: "Privacy", icon: FiLock, path: "/account/privacy" },
  { id: 3, label: "Addresses", icon: FiHome, path: "/account/addresses" },
  // { id: 4, label: "Payment Options", icon: FiCreditCard, path: "/account/payment" },
  // { id: 5, label: "Sharing", icon: FiUsers, path: "/account/sharing" },
  { id: 6, label: "Notifications", icon: FiMail, path: "/account/notifications" },
  // { id: 7, label: "Applications", icon: FiSmartphone, path: "/account/applications" },
  {id : 8 , label : "Orders History" , icon : FiClock, path : "/account/orders"},
  { id: 9, label: "Wishlist", icon: FiHeart, path: "/account/wishlist" }
]

export const UserAddresses = [
  {
    id: 1,
    type: "home",
    title: "Hopewell Junction",
    receiver: "Brent Cook",
    address: "121 Blue Hill Rd\nHopewell Junction, NY 12533",
    postalCode: "12533",
    isDefault: true,
  },
  {
    id: 2,
    type: "work",
    title: "Constructor Studio",
    receiver: "Brent Cook",
    address: "85 Mercer Street, Floor 4\nNew York, NY 10012",
    postalCode: "10012",
    isDefault: false,
  },
];

export const UserNotifications = [

  { id: 1, type: "order", title: "order shipped", message: "your order is on the way", isRead: false, createdAt: "2 hours ago" },
  { id: 2, type: "promo", title: "50% OFF", message: "special discount just for you", isRead: true, createdAt: "1 day ago" },


]



