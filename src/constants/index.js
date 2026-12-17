import { BiLaptop } from "react-icons/bi";
import { BsCpu, BsWatch } from "react-icons/bs";
import {
  FiClock,
  FiHeart,
  FiHome,
  FiLock,
  FiMail,
  FiSettings,
  FiSmartphone,
} from "react-icons/fi";
import { LiaTabletSolid } from "react-icons/lia";
import AdAirpod from "../assets/ad-Airpod.webp";
import AdIpad from "../assets/ad-ipad.webp";
import AdGoogle from "../assets/ad-google.webp";
import AdSamsung from "../assets/ad-samsung.webp";
import AdStadia from "../assets/ad-stadia.webp";
import ProDisplayXDR from "../assets/ProDisplayXDR.webp";
import ProDisplayXDRCase from "../assets/ProDisplayXDRCase.webp";
import GamepadXboxOneX from "../assets/GamepadXboxOneX.webp";
import IpadPro11 from "../assets/IpadPro11.webp";
import Galaxys10 from "../assets/Galaxys10.webp";
import SamsungQled4K from "../assets/SamsungQled4K.webp";
import PortableSpeaker from "../assets/PortableSpeaker.webp";
import MicrosoftSurfaceStudio from "../assets/MicrosoftSurfaceStudio.webp";

export const brandName = "Constructor";

export const sidebarItems = [
  {
    id: "smartphones",
    label: "Smartphones",
    labelKey: "catSmartphones",
    path: "/catalog/smartphones",
    icon: FiSmartphone,
  },
  {
    id: "laptops",
    label: "Laptops",
    labelKey: "catLaptops",
    path: "/catalog/laptops",
    icon: BiLaptop,
  },
  {
    id: "tablets",
    label: "Tablets",
    labelKey: "catTablets",
    path: "/catalog/tablets",
    icon: LiaTabletSolid,
  },
  {
    id: "mobile-accessories",
    label: "Accessories",
    labelKey: "catMobileAccessories",
    path: "/catalog/mobile-accessories",
    icon: BsCpu,
  },
  {
    id: "mens-watches",
    label: "Men's Watches",
    labelKey: "catMensWatches",
    path: "/catalog/mens-watches",
    icon: BsWatch,
  },
  {
    id: "womens-watches",
    label: "Women's Watches",
    labelKey: "catWomensWatches",
    path: "/catalog/womens-watches",
    icon: BsWatch,
  },
];

export const techCategories = sidebarItems.filter((item) =>
  item.path.startsWith("/catalog")
);

export const sidebarPromos = [
  {
    id: "promo-1",
    title: "🔥 Hot Deals",
    titleKey: "sale",
    description: "Biggest discounts on electronics",
    descriptionKey: "promoHotDealsDesc",
    link: "/sale",
    bgColor: "bg-gradient-to-r from-orange-400 to-red-500",
  },
  {
    id: "promo-2",
    title: "✨ New Arrivals",
    titleKey: "newArrivals",
    description: "Check out the latest gadgets",
    descriptionKey: "promoNewArrivalsDesc",
    link: "/new-arrivals",
    bgColor: "bg-gradient-to-r from-blue-400 to-indigo-500",
  },
];

export const footerItems = [
  { id: 1, label: "Delivery", labelKey: "footerDelivery", path: "/info/delivery" },
  {
    id: 2,
    label: "Exchange and return of goods",
    labelKey: "footerReturns",
    path: "/info/returns",
  },
  { id: 3, label: "Warranty service", labelKey: "footerWarranty", path: "/info/warranty" },
  { id: 4, label: "Ways of payment", labelKey: "footerPayment", path: "/info/payment" },
  {
    id: 5,
    label: "How to place an order",
    labelKey: "footerHowToOrder",
    path: "/info/how-to-order",
  },
  { id: 6, label: "Order status", labelKey: "footerOrderStatus", path: "/account/orders" },
  { id: 7, label: "Knowledge base", labelKey: "footerFaq", path: "/info/faq" },
  { id: 8, label: "Customer service", labelKey: "customerService", path: "/support" },
];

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
];

export const InputFields = [
  {
    id: "first_name",
    label: "First Name",
    labelKey: "firstName",
    type: "text",
    placeholder: "First Name",
    placeholderKey: "firstName",
    ShowInOrder: true,
  },
  {
    id: "last_name",
    label: "Last Name",
    labelKey: "lastName",
    type: "text",
    placeholder: "Last Name",
    placeholderKey: "lastName",
    ShowInOrder: true,
  },
  {
    id: "email",
    label: "Email",
    labelKey: "email",
    type: "email",
    placeholder: "example@gmail.com",
    ShowInOrder: true,
    readOnly: true,
  },
  {
    id: "phone",
    label: "Tel",
    labelKey: "telLabel",
    type: "tel",
    placeholder: "+1 000 000",
    ShowInOrder: true,
  },
  {
    id: "nickname",
    label: "Nick Name",
    labelKey: "nickName",
    type: "text",
    placeholder: "Nick Name",
    placeholderKey: "nickName",
  },
];

export const AtributesFeilds = [
  {
    id: "height_unit",
    label: "Unit Height",
    labelKey: "unitHeight",
    type: "select",
    options: [
      { label: "Feet / Inches", labelKey: "feetInches", value: "Feet / Inches" },
      { label: "Centimeters", labelKey: "centimeters", value: "Centimeters" },
    ],
  },
  {
    id: "height",
    label: "Height",
    labelKey: "heightLabel",
    type: "select",
    options: ["4' 0\"", "4' 1\"", "4' 2\""],
  },
  {
    id: "weight_unit",
    label: "Unit Weight",
    labelKey: "unitWeight",
    type: "select",
    options: [
      { label: "Kilograms", labelKey: "kilograms", value: "Kilograms" },
      { label: "Pounds", labelKey: "pounds", value: "Pounds" },
    ],
  },
  {
    id: "weight",
    label: "Weight",
    labelKey: "weightLabel",
    type: "number",
    placeholder: "Weight",
    placeholderKey: "weightLabel",
    suffix: "KG",
    suffixKey: "kgUnit",
  },
  {
    id: "dateOfBirth",
    label: "Date of Birth",
    labelKey: "dateOfBirth",
    type: "group",
    fields: [
      {
        id: "birth_day",
        name: "birth_day",
        type: "select",
        placeholder: "Day",
        placeholderKey: "dayPlaceholder",
        options: Array.from({ length: 31 }, (_, i) => i + 1),
      },
      {
        id: "birth_month",
        name: "birth_month",
        type: "select",
        placeholder: "Month",
        placeholderKey: "monthPlaceholder",
        options: [
          { label: "Jan", labelKey: "monthJan", value: "Jan" },
          { label: "Feb", labelKey: "monthFeb", value: "Feb" },
          { label: "Mar", labelKey: "monthMar", value: "Mar" },
          { label: "Apr", labelKey: "monthApr", value: "Apr" },
          { label: "May", labelKey: "monthMay", value: "May" },
          { label: "Jun", labelKey: "monthJun", value: "Jun" },
          { label: "Jul", labelKey: "monthJul", value: "Jul" },
          { label: "Aug", labelKey: "monthAug", value: "Aug" },
          { label: "Sep", labelKey: "monthSep", value: "Sep" },
          { label: "Oct", labelKey: "monthOct", value: "Oct" },
          { label: "Nov", labelKey: "monthNov", value: "Nov" },
          { label: "Dec", labelKey: "monthDec", value: "Dec" },
        ],
      },
      {
        id: "birth_year",
        name: "birth_year",
        type: "select",
        placeholder: "Year",
        placeholderKey: "yearPlaceholder",
        options: Array.from({ length: 50 }, (_, i) => 2024 - i),
      },
    ],
  },
  {
    id: "gender",
    label: "Gender",
    labelKey: "genderLabel",
    type: "radio",
    options: [
      { label: "Male", labelKey: "male", value: "male" },
      { label: "Female", labelKey: "female", value: "female" },
    ],
  },
];

export const LocationFields = [
  {
    id: "title",
    label: "Title",
    labelKey: "addressTitleLabel",
    type: "text",
    placeholder: "Home, Work, ...",
    placeholderKey: "addressTitlePlaceholder",
  },
  {
    id: "receiver",
    label: "Receiver Name",
    labelKey: "receiverNameLabel",
    type: "text",
    placeholder: "Brent Cook",
    placeholderKey: "fullName",
  },
  {
    id: "country",
    label: "Country / Region",
    labelKey: "countryRegionLabel",
    type: "select",
    placeholder: "Select country",
    placeholderKey: "selectCountryPlaceholder",
    options: [
      { label: "United States", labelKey: "countryUS", value: "United States" },
      { label: "Canada", labelKey: "countryCA", value: "Canada" },
      { label: "United Kingdom", labelKey: "countryUK", value: "United Kingdom" },
      { label: "Germany", labelKey: "countryDE", value: "Germany" },
      { label: "France", labelKey: "countryFR", value: "France" },
      { label: "Iran", labelKey: "countryIR", value: "Iran" },
      { label: "Other", labelKey: "countryOther", value: "Other" },
    ],
  },
  {
    id: "state",
    label: "State / Province",
    labelKey: "stateProvinceLabel",
    type: "text",
    placeholder: "New York",
    placeholderKey: "stateProvinceLabel",
  },
  {
    id: "city",
    label: "City",
    labelKey: "cityLabel",
    type: "text",
    placeholder: "Hopewell Junction",
    placeholderKey: "cityLabel",
  },
  {
    id: "postalCode",
    label: "Zip Code",
    labelKey: "postalCodeLabel",
    type: "text",
    placeholder: "12533",
    placeholderKey: "postalCodeLabel",
  },
  {
    id: "address",
    label: "Address",
    labelKey: "addressLabel",
    type: "text",
    placeholder: "121 Blue Hill Rd",
    placeholderKey: "addressLabel",
    colSpan: 2,
  },
];

export const bagItems = [
  {
    id: 1,
    name: "Orange Sports Dress",
    image: "https://via.placeholder.com/100",
    size: "Size 10",
    sizeKey: "size10",
    price: 32,
    quantity: 1,
  },
  {
    id: 2,
    name: "Red Jacket with White Lines",
    image: "https://via.placeholder.com/100",
    size: "Size 10",
    sizeKey: "size10",
    price: 78,
    quantity: 2,
  },
  {
    id: 3,
    name: "Black Leather Jacket",
    image: "https://via.placeholder.com/100",
    size: "Size 10",
    sizeKey: "size10",
    price: 78,
    quantity: 1,
  },
];

export const quantityOptions = [1, 2, 3, 4, 5];

export const AccountMenuItems = [
  { id: 1, label: "Account", labelKey: "menuAccount", icon: FiSettings, path: "/account" },
  { id: 2, label: "Privacy", labelKey: "menuPrivacy", icon: FiLock, path: "/account/privacy" },
  { id: 3, label: "Addresses", labelKey: "menuAddresses", icon: FiHome, path: "/account/addresses" },
  // { id: 4, label: "Payment Options", icon: FiCreditCard, path: "/account/payment" },
  // { id: 5, label: "Sharing", icon: FiUsers, path: "/account/sharing" },
  { id: 6, label: "Notifications", labelKey: "menuNotifications", icon: FiMail, path: "/account/notifications" },
  // { id: 7, label: "Applications", icon: FiSmartphone, path: "/account/applications" },
  { id: 8, label: "Orders History", labelKey: "menuOrdersHistory", icon: FiClock, path: "/account/orders" },
  { id: 9, label: "Wishlist", labelKey: "menuWishlist", icon: FiHeart, path: "/account/wishlist" },
];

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
  {
    id: 1,
    type: "order",
    title: "order shipped",
    titleKey: "notifOrderShippedTitle",
    message: "your order is on the way",
    messageKey: "notifOrderShippedMsg",
    isRead: false,
    createdAt: "2 hours ago",
    createdAtKey: "twoHoursAgo",
  },
  {
    id: 2,
    type: "promo",
    title: "50% OFF",
    titleKey: "notifPromoTitle",
    message: "special discount just for you",
    messageKey: "notifPromoMsg",
    isRead: true,
    createdAt: "1 day ago",
    createdAtKey: "oneDayAgo",
  },
];