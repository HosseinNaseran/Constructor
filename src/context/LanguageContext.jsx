import { createContext, useContext, useEffect, useState } from "react";

const translations = {
  fa: {
    dir: "rtl",

    // عمومی و نوبار
    sale: "حراج",
    newArrivals: "تازه‌ها",
    promoHotDealsDesc: "بیشترین تخفیف‌ها روی کالای دیجیتال",
    promoNewArrivalsDesc: "جدیدترین گجت‌ها را ببینید",
    customerService: "پشتیبانی",
    searchPlaceholder: "جستجوی کالا...",
    account: "حساب کاربری",
    login: "ورود",
    bag: "سبد خرید",
    home: "خانه",
    products: "محصولات",
    allProducts: "همه محصولات",
    resultsFor: "نتایج برای",
    continueShopping: "ادامه خرید",
    browseProducts: "مشاهده محصولات",
    startShopping: "شروع خرید",
    cancel: "انصراف",
    save: "ذخیره",
    menuTitle: "منو",
    collapse: "بستن بخش",
    expand: "باز کردن بخش",

    // فوتر
    footerDelivery: "ارسال کالا",
    footerReturns: "تعویض و بازگشت کالا",
    footerWarranty: "خدمات گارانتی",
    footerPayment: "روش‌های پرداخت",
    footerHowToOrder: "نحوه ثبت سفارش",
    footerOrderStatus: "وضعیت سفارش",
    footerFaq: "پایگاه دانش",

    // فوتر
    footerDelivery: "ارسال کالا",
    footerReturns: "تعویض و بازگشت کالا",
    footerWarranty: "خدمات گارانتی",
    footerPayment: "روش‌های پرداخت",
    footerHowToOrder: "نحوه ثبت سفارش",
    footerOrderStatus: "وضعیت سفارش",
    footerFaq: "پایگاه دانش",

    // فوتر
    footerDelivery: "ارسال کالا",
    footerReturns: "تعویض و بازگشت کالا",
    footerWarranty: "خدمات گارانتی",
    footerPayment: "روش‌های پرداخت",
    footerHowToOrder: "نحوه ثبت سفارش",
    footerOrderStatus: "وضعیت سفارش",
    footerFaq: "پایگاه دانش",

    // دسته‌بندی‌ها
    catSmartphones: "گوشی هوشمند",
    catLaptops: "لپ‌تاپ",
    catTablets: "تبلت",
    catMobileAccessories: "لوازم جانبی موبایل",
    catMensWatches: "ساعت مردانه",
    catWomensWatches: "ساعت زنانه",

    // صفحه اصلی
    featuredElectronics: "کالای دیجیتال منتخب",
    hypermarketElectronics: "هایپرمارکت دیجیتال",
    newBadge: "جدید",

    // سبد خرید و تسویه حساب
    yourBag: "سبد خرید شما",
    emptyBag: "سبد خرید شما خالی است.",
    bagEmpty: "سبد خرید شما خالی است.",
    size10: "سایز ۱۰",
    totalAmount: "مبلغ کل",
    total: "جمع کل",
    proceedToCheckout: "ادامه جهت تسویه حساب",
    checkout: "تسویه حساب",
    checkoutTitle: "تسویه حساب",
    contact: "اطلاعات تماس",
    contactSection: "اطلاعات تماس",
    fullName: "نام و نام خانوادگی",
    phone: "شماره تماس",
    orderUpdatesSentTo: "اطلاعات سفارش به ایمیل زیر ارسال می‌شود:",
    shippingAddress: "آدرس تحویل",
    shippingAddressSection: "آدرس تحویل",
    manage: "مدیریت",
    addAddress: "افزودن آدرس",
    noSavedAddress: "هنوز آدرسی ثبت نکرده‌اید.",
    paymentMethod: "روش پرداخت",
    paymentMethodSection: "روش پرداخت",
    payOnDelivery: "پرداخت در محل",
    orderSummary: "خلاصه سفارش",
    orderSummarySection: "خلاصه سفارش",
    placeOrder: "ثبت سفارش",
    placingOrder: "در حال ثبت سفارش...",
    selectAddressError: "لطفاً یک آدرس تحویل انتخاب کنید.",
    selectShippingAddress: "لطفاً یک آدرس تحویل انتخاب کنید.",
    enterNamePhoneError: "لطفاً نام و شماره تماس خود را وارد کنید.",
    enterNameAndPhone: "لطفاً نام و شماره تماس خود را وارد کنید.",
    orderPlacedSuccess: "سفارش با موفقیت ثبت شد!",

    // مقایسه محصولات
    compare: "مقایسه",
    compareProducts: "مقایسه محصولات",
    compareProductsTitle: "مقایسه محصولات",
    noCompareItems: "هنوز محصولی برای مقایسه انتخاب نشده است.",
    noProductsToCompare: "هنوز محصولی برای مقایسه انتخاب نشده است.",
    clearAll: "پاک کردن همه",
    remove: "حذف",
    view: "مشاهده",
    addedToCompare: "به لیست مقایسه اضافه شد",
    removedFromCompare: "از لیست مقایسه حذف شد",
    compareLimitError: "حداکثر می‌توانید ۳ محصول را مقایسه کنید.",
    price: "قیمت",
    comparePrice: "قیمت",
    brand: "برند",
    compareBrand: "برند",
    rating: "امتیاز",
    compareRating: "امتیاز",
    stock: "موجودی",
    compareStock: "موجودی",
    units: "عدد",
    warranty: "گارانتی",
    compareWarranty: "گارانتی",
    shipping: "ارسال",
    compareShipping: "ارسال",
    returns: "بازگشت کالا",
    compareReturns: "بازگشت کالا",

    // جزئیات محصول
    productNotFound: "محصول پیدا نشد",
    priceDrop: "اطلاع از کاهش قیمت",
    priceDropAlert: "هشدار کاهش قیمت",
    off: "تخفیف",
    reviews: "دیدگاه",
    addToBag: "افزودن به سبد خرید",
    outOfStock: "ناموجود",
    inStock: "موجود در انبار",
    addedToBagNotify: "به سبد خرید اضافه شد",
    toggleWishlist: "علاقه‌مندی‌ها",
    shippingLabel: "ارسال:",
    returnsLabel: "بازگشت و ضمانت:",
    needHelp: "نیاز به راهنمایی دارید؟",
    contactUs: "تماس با ما",
    productInfo: "اطلاعات محصول",
    overview: "نمای کلی",
    highlights: "ویژگی‌های برجسته",
    category: "دسته‌بندی",
    unitsAvailable: "عدد موجود است",
    specifications: "مشخصات فنی",
    sku: "کد کالا (SKU)",
    weight: "وزن",
    dimensions: "ابعاد",
    minOrder: "حداقل سفارش",
    tags: "برچسب‌ها",
    noReviewsYet: "هنوز دیدگاهی ثبت نشده است.",
    qaTitle: "پرسش و پاسخ",
    currentPriceText: "قیمت فعلی:",
    targetPriceDesc: "قیمت هدف خود را برای این محصول ذخیره کنید.",
    targetPricePlaceholder: "قیمت هدف",
    saveAlert: "ذخیره هشدار",
    saving: "در حال ذخیره...",
    invalidPriceError: "لطفاً یک قیمت معتبر وارد کنید.",
    targetPriceLowerError: "قیمت هدف باید کمتر از قیمت فعلی باشد.",
    alertSavedNotify: "هشدار قیمت ذخیره شد.",

    // ورود، ثبت‌نام و بازیابی رمز
    signInToAccount: "وارد حساب کاربری خود شوید",
    email: "ایمیل",
    password: "رمز عبور",
    passwordMin6: "رمز عبور (حداقل ۶ کاراکتر)",
    rememberMe: "مرا به خاطر بسپار",
    forgotPassword: "رمز عبور را فراموش کرده‌اید؟",
    loggingIn: "در حال ورود...",
    enterEmailFirst: "ابتدا ایمیل خود را در کادر بالا وارد کنید.",
    resetLinkSent:
      "اگر با این ایمیل حسابی وجود داشته باشد، لینک بازیابی ارسال می‌شود.",
    dontHaveAccount: "حساب کاربری ندارید؟",
    signUp: "ثبت‌نام",
    createAccountTitle: "ساخت حساب کاربری",
    createYourAccount: "حساب خود را بسازید",
    creating: "در حال ساخت...",
    createAccountBtn: "ایجاد حساب",
    confirmEmailNotify: "لطفاً ایمیل خود را برای تایید حساب بررسی کنید.",
    alreadyHaveAccount: "قبلاً ثبت‌نام کرده‌اید؟",
    setNewPassword: "تنظیم رمز عبور جدید",
    setNewPasswordTitle: "تنظیم رمز عبور جدید",
    newPassword: "رمز عبور جدید",
    newPasswordLabel: "رمز عبور جدید",
    confirmPassword: "تکرار رمز عبور",
    confirmPasswordLabel: "تکرار رمز عبور",
    updatePassword: "به‌روزرسانی رمز عبور",
    passwordMin8Error: "رمز عبور باید حداقل ۸ کاراکتر باشد.",
    passwordMismatchError: "رمزهای عبور یکسان نیستند.",
    passwordUpdatedNotify: "رمز عبور به‌روزرسانی شد.",
    invalidResetLink: "این لینک بازیابی نامعتبر یا منقضی شده است.",
    resetLinkInvalidOrExpired: "این لینک بازیابی نامعتبر یا منقضی شده است.",
    backToLogin: "بازگشت به ورود",

    // تأیید ایمیل هنگام ثبت‌نام
    verifyEmailTitle: "تأیید ایمیل",
    checkYourInbox: "صندوق ایمیل خود را بررسی کنید",
    sendCodeBtn: "ارسال کد",
    sendingCode: "در حال ارسال کد...",
    verifyAndCreateBtn: "تأیید و ساخت حساب",
    verifying: "در حال تأیید...",
    enterCodeSentTo: "کد ۶ رقمی ارسال‌شده به این ایمیل را وارد کنید:",
    codeSentInfo: "کد تأیید ۶ رقمی به ایمیل شما ارسال شد.",
    codeResent: "کد جدید ارسال شد.",
    resendCode: "ارسال مجدد کد",
    resendIn: "ارسال مجدد در",
    secondsShort: "ثانیه",
    changeEmail: "تغییر ایمیل",
    passwordRulesHint:
      "۸ تا ۳۲ نویسه، شامل حروف انگلیسی بزرگ و کوچک، عدد و نماد.",
    passwordTooWeak:
      "رمز عبور باید ۸ تا ۳۲ نویسه و شامل حروف انگلیسی بزرگ و کوچک، عدد و نماد باشد.",

    // خطاهای احراز هویت و سرویس‌ها
    errRateLimited: "لطفاً یک دقیقه صبر کنید و دوباره تلاش کنید.",
    errOtpSend: "ارسال کد تأیید ممکن نشد. دوباره تلاش کنید.",
    errOtpInvalid: "کد نادرست است یا منقضی شده.",
    errPasswordSet: "ثبت رمز عبور ممکن نشد. لطفاً از ابتدا شروع کنید.",
    errInvalidCredentials: "ایمیل یا رمز عبور نادرست است.",
    errLoadAddresses: "بارگذاری آدرس‌ها ممکن نشد.",
    errSaveAddress: "ذخیره آدرس ممکن نشد.",
    errUpdateAddress: "به‌روزرسانی آدرس ممکن نشد.",
    errRemoveAddress: "حذف آدرس ممکن نشد.",
    errDefaultAddress: "تغییر آدرس پیش‌فرض ممکن نشد.",
    errBagEmpty: "سبد خرید شما خالی است.",
    errPlaceOrder: "ثبت سفارش ممکن نشد. لطفاً دوباره تلاش کنید.",
    errLoadOrders: "بارگذاری سفارش‌ها ممکن نشد.",
    errLoadNotifications: "بارگذاری اعلان‌ها ممکن نشد.",
    errUpdateNotifications: "به‌روزرسانی اعلان‌ها ممکن نشد.",
    errUploadPhoto: "آپلود تصویر ممکن نشد.",
    errSavePhoto: "ذخیره تصویر ممکن نشد.",
    errLoadQuestions: "بارگذاری پرسش‌ها ممکن نشد.",
    errSendQuestion: "ارسال پرسش ممکن نشد.",

    // قوانین رمز عبور
    pwRuleMin: "حداقل ۸ نویسه",
    pwRuleMax: "حداکثر ۳۲ نویسه",
    pwRuleCase: "شامل حروف انگلیسی بزرگ و کوچک",
    pwRuleSymbol: "شامل یک نماد (!@#$%^&*)",
    pwRuleNumber: "شامل یک عدد",

    // صفحه ۴۰۴
    pageNotFound: "صفحه پیدا نشد",
    notFoundDesc: "صفحه‌ای که به دنبال آن هستید وجود ندارد یا منتقل شده است.",
    backToHome: "بازگشت به صفحه اصلی",

    // پشتیبانی
    howCanWeHelp: "امروز چطور می‌توانیم کمکتان کنیم؟",
    phoneLabel: "تلفن",
    emailLabel: "ایمیل",
    addressLabel: "آدرس",
    supportAddress: "خیابان بلو هیل ۱۲۱، نیویورک",

    // حساب کاربری و پروفایل
    accountProfile: "پروفایل کاربری",
    uploading: "در حال آپلود...",
    changePhoto: "تغییر",
    aboutMe: "درباره من",
    aboutPlaceholder: "کمی درباره خودتان بنویسید...",
    attributes: "مشخصات فردی",
    defaultAddress: "آدرس پیش‌فرض",
    defaultBadge: "پیش‌فرض",
    manageAddresses: "مدیریت آدرس‌ها",
    addOne: "افزودن آدرس",
    saveChanges: "ذخیره تغییرات",
    profileLoadError: "بارگذاری پروفایل ناموفق بود.",
    profileSavedSuccess: "پروفایل با موفقیت ذخیره شد.",
    profileSaveError: "ذخیره پروفایل ناموفق بود.",
    chooseImageError: "لطفاً یک فایل تصویری انتخاب کنید.",
    imageSizeError: "حجم تصویر باید کمتر از ۲ مگابایت باشد.",
    photoUpdatedSuccess: "تصویر پروفایل به‌روزرسانی شد.",

    // فیلدهای پروفایل، تاریخ تولد و جنسیت
    firstName: "نام",
    lastName: "نام خانوادگی",
    telLabel: "تلفن",
    nickName: "نام مستعار",
    unitHeight: "واحد قد",
    feetInches: "فوت / اینچ",
    centimeters: "سانتی‌متر",
    heightLabel: "قد",
    unitWeight: "واحد وزن",
    kilograms: "کیلوگرم",
    pounds: "پوند",
    weightLabel: "وزن",
    kgUnit: "کیلوگرم",
    dateOfBirth: "تاریخ تولد",
    dayPlaceholder: "روز",
    monthPlaceholder: "ماه",
    yearPlaceholder: "سال",
    monthJan: "فروردین",
    monthFeb: "اردیبهشت",
    monthMar: "خرداد",
    monthApr: "تیر",
    monthMay: "مرداد",
    monthJun: "شهریور",
    monthJul: "مهر",
    monthAug: "آبان",
    monthSep: "آذر",
    monthOct: "دی",
    monthNov: "بهمن",
    monthDec: "اسفند",
    genderLabel: "جنسیت",
    male: "مرد",
    female: "زن",

    // آدرس‌ها و فیلدهای موقعیت
    addressesTitle: "آدرس‌ها",
    savedAddresses: "آدرس‌های ذخیره‌شده",
    defaultAddressCheckoutNote:
      "آدرس پیش‌فرض شما به‌صورت خودکار در تسویه حساب انتخاب می‌شود.",
    newAddress: "آدرس جدید",
    editAddress: "ویرایش آدرس",
    addressUpdatedNotify: "آدرس به‌روزرسانی شد",
    addressSavedNotify: "آدرس ذخیره شد",
    removeAddressConfirm: "این آدرس حذف شود؟",
    addressTitleLabel: "عنوان",
    addressTitlePlaceholder: "خانه، محل کار، ...",
    receiverNameLabel: "نام گیرنده",
    countryRegionLabel: "کشور / منطقه",
    selectCountryPlaceholder: "انتخاب کشور",
    countryUS: "ایالات متحده",
    countryCA: "کانادا",
    countryUK: "بریتانیا",
    countryDE: "آلمان",
    countryFR: "فرانسه",
    countryIR: "ایران",
    countryOther: "سایر",
    stateProvinceLabel: "استان / منطقه",
    cityLabel: "شهر",
    postalCodeLabel: "کد پستی",

    // منوی حساب کاربری
    menuAccount: "حساب کاربری",
    menuPrivacy: "حریم خصوصی",
    menuAddresses: "آدرس‌ها",
    menuNotifications: "اعلان‌ها",
    menuOrdersHistory: "تاریخچه سفارش‌ها",
    menuWishlist: "علاقه‌مندی‌ها",

    // اعلان‌ها
    notificationsTitle: "اعلان‌ها",
    noNotifications: "هیچ اعلانی ندارید.",
    markAllRead: "علامت‌گذاری همه به‌عنوان خوانده‌شده",
    justNow: "همین الان",
    twoHoursAgo: "۲ ساعت پیش",
    oneDayAgo: "۱ روز پیش",
    notifOrderShippedTitle: "سفارش ارسال شد",
    notifOrderShippedMsg: "سفارش شما در راه است",
    notifPromoTitle: "۵۰٪ تخفیف",
    notifPromoMsg: "تخفیف ویژه مخصوص شما",

    // سفارش‌ها
    myOrders: "سفارش‌های من",
    orderHistory: "تاریخچه سفارش‌ها",
    orderLabel: "سفارش",
    shipTo: "ارسال به:",
    noOrdersYet: "هنوز سفارشی ثبت نکرده‌اید.",
    statusProcessing: "در حال پردازش",
    statusShipped: "ارسال‌شده",
    statusDelivered: "تحویل‌داده‌شده",
    statusCancelled: "لغوشده",

    // پرداخت
    paymentTitle: "پرداخت",

    // حریم خصوصی و امنیت
    privacyTitle: "حریم خصوصی",
    passwordManagement: "مدیریت رمز عبور",
    connectedServices: "سرویس‌های متصل",
    connectedServicesDesc: "سرویس‌های متصل به حساب کاربری شما",
    logout: "خروج از حساب",
    deleteAccount: "حذف حساب کاربری",
    changePassword: "تغییر رمز عبور",
    somethingWentWrong: "مشکلی رخ داد.",

    // علاقه‌مندی‌ها
    myWishlist: "علاقه‌مندی‌های من",
    savedItems: "آیتم‌های ذخیره‌شده",
    emptyWishlist:
      "لیست علاقه‌مندی‌های شما خالی است. همین حالا محصولی اضافه کنید!",

    // دسته‌بندی و مرتب‌سازی
    sortBy: "مرتب‌سازی",
    sortFeatured: "منتخب",
    sortPriceAsc: "قیمت: کم به زیاد",
    sortPriceDesc: "قیمت: زیاد به کم",
    sortTopRated: "بیشترین امتیاز",
    sortDiscount: "بیشترین تخفیف",
    allBrands: "همه برندها",
    productsCount: "محصول",
    noProductsFound: "محصولی پیدا نشد.",
    previous: "قبلی",
    next: "بعدی",
    loadError: "بارگذاری اطلاعات ناموفق بود. دوباره تلاش کنید.",
    retry: "تلاش مجدد",

    // صفحات اطلاعاتی (infoPages)
    infoDeliveryTitle: "ارسال کالا",
    infoDeliveryShippingHeading: "گزینه‌های ارسال",
    infoDeliveryShippingBody:
      "ارسال استاندارد بین ۳ تا ۷ روز کاری زمان می‌برد. جزئیات ارسال هر محصول در صفحه همان محصول نمایش داده می‌شود.",
    infoDeliveryTrackingHeading: "پیگیری مرسوله",
    infoDeliveryTrackingBody:
      "پس از ارسال سفارش، وضعیت آن در بخش حساب کاربری ← تاریخچه سفارش‌ها به‌روزرسانی می‌شود و یک اعلان دریافت خواهید کرد.",

    infoReturnsTitle: "تعویض و بازگشت کالا",
    infoReturnsWindowHeading: "بازه بازگشت",
    infoReturnsWindowBody:
      "می‌توانید کالاهای استفاده‌نشده را در بسته‌بندی اصلی خود تا ۱۴ روز پس از تحویل بازگردانید.",
    infoReturnsHowHeading: "نحوه بازگشت",
    infoReturnsHowBody:
      "همراه با شماره سفارش با پشتیبانی تماس بگیرید. پس از دریافت کالا، بازگشت را تأیید و فرایند استرداد وجه را هماهنگ می‌کنیم.",

    infoWarrantyTitle: "خدمات گارانتی",
    infoWarrantyCoverageHeading: "پوشش گارانتی",
    infoWarrantyCoverageBody:
      "مدت گارانتی بر اساس محصول متفاوت است و در صفحه هر محصول درج شده و شامل ایرادات ساخت کارخانه می‌شود.",
    infoWarrantyClaimHeading: "درخواست گارانتی",
    infoWarrantyClaimBody:
      "همراه با شماره سفارش و توضیح کوتاهی از مشکل با پشتیبانی تماس بگیرید.",

    infoPaymentTitle: "روش‌های پرداخت",
    infoPaymentCodHeading: "پرداخت در محل",
    infoPaymentCodBody:
      "پرداخت هنگام تحویل سفارش انجام می‌شود. پرداخت اینترنتی با کارت به‌زودی فعال خواهد شد.",

    infoHowToOrderTitle: "نحوه ثبت سفارش",
    infoHowToOrderStep1Heading: "۱. انتخاب محصولات",
    infoHowToOrderStep1Body:
      "در کاتالوگ بگردید، محصول را باز کنید و دکمه «افزودن به سبد خرید» را بزنید.",
    infoHowToOrderStep2Heading: "۲. تسویه حساب",
    infoHowToOrderStep2Body:
      "سبد خرید را باز کنید، «ادامه جهت تسویه حساب» را بزنید، آدرس تحویل را انتخاب کنید و اطلاعات تماس را تأیید کنید.",
    infoHowToOrderStep3Heading: "۳. پیگیری سفارش",
    infoHowToOrderStep3Body:
      "پس از ثبت سفارش می‌توانید آن را از مسیر حساب کاربری ← تاریخچه سفارش‌ها دنبال کنید.",

    infoFaqTitle: "پایگاه دانش",
    infoFaqAccountHeading: "آیا برای خرید به حساب کاربری نیاز است؟",
    infoFaqAccountBody:
      "به‌عنوان مهمان می‌توانید محصولات را ببینید و به سبد خرید اضافه کنید؛ برای تسویه حساب داشتن حساب کاربری لازم است.",
    infoFaqPasswordHeading: "چطور رمز عبورم را تغییر دهم؟",
    infoFaqPasswordBody:
      "به مسیر حساب کاربری ← حریم خصوصی ← رمز عبور بروید یا در صفحه ورود گزینه «رمز عبور را فراموش کرده‌اید؟» را بزنید.",
    infoFaqContactHeading: "چطور با شما تماس بگیرم؟",
    infoFaqContactBody:
      "از صفحه پشتیبانی استفاده کنید؛ از طریق ایمیل پاسخ می‌دهیم.",

    infoTermsTitle: "قوانین و مقررات",
    infoTermsGeneralHeading: "عمومی",
    infoTermsGeneralBody:
      "با استفاده از این سایت و ثبت سفارش، این قوانین را می‌پذیرید. این متن را با متن نهایی قوانین خود جایگزین کنید.",

    infoPrivacyTitle: "سیاست حفظ حریم خصوصی",
    infoPrivacyDataHeading: "اطلاعات شما",
    infoPrivacyDataBody:
      "اطلاعاتی که وارد می‌کنید (پروفایل، آدرس‌ها، سفارش‌ها) فقط برای اداره حساب کاربری و انجام سفارش‌های شما نگهداری می‌شود. این متن را با سیاست حریم خصوصی نهایی خود جایگزین کنید.",
  },

  en: {
    dir: "ltr",

    // General & Navbar
    sale: "Sale",
    newArrivals: "New Arrivals",
    promoHotDealsDesc: "Biggest discounts on electronics",
    promoNewArrivalsDesc: "Check out the latest gadgets",
    customerService: "Customer Service",
    searchPlaceholder: "Search goods...",
    account: "Account",
    login: "Login",
    bag: "Bag",
    home: "Home",
    products: "Products",
    allProducts: "All Products",
    resultsFor: "Results for",
    continueShopping: "Continue shopping",
    browseProducts: "Browse products",
    startShopping: "Start shopping",
    cancel: "Cancel",
    save: "Save",
    menuTitle: "Menu",
    collapse: "Collapse section",
    expand: "Expand section",

    // Footer
    footerDelivery: "Delivery",
    footerReturns: "Exchange and return of goods",
    footerWarranty: "Warranty service",
    footerPayment: "Ways of payment",
    footerHowToOrder: "How to place an order",
    footerOrderStatus: "Order status",
    footerFaq: "Knowledge base",

    // Footer
    footerDelivery: "Delivery",
    footerReturns: "Exchange and return of goods",
    footerWarranty: "Warranty service",
    footerPayment: "Ways of payment",
    footerHowToOrder: "How to place an order",
    footerOrderStatus: "Order status",
    footerFaq: "Knowledge base",

    // Footer
    footerDelivery: "Delivery",
    footerReturns: "Exchange and return of goods",
    footerWarranty: "Warranty service",
    footerPayment: "Ways of payment",
    footerHowToOrder: "How to place an order",
    footerOrderStatus: "Order status",
    footerFaq: "Knowledge base",

    // Categories
    catSmartphones: "Smartphones",
    catLaptops: "Laptops",
    catTablets: "Tablets",
    catMobileAccessories: "Mobile Accessories",
    catMensWatches: "Mens Watches",
    catWomensWatches: "Womens Watches",

    // Home
    featuredElectronics: "Featured Electronics",
    hypermarketElectronics: "Hypermarket Electronics",
    newBadge: "New",

    // Bag & Checkout
    yourBag: "Your Bag",
    emptyBag: "Your bag is empty.",
    bagEmpty: "Your bag is empty.",
    size10: "Size 10",
    totalAmount: "Total Amount",
    total: "Total",
    proceedToCheckout: "Proceed to Checkout",
    checkout: "Checkout",
    checkoutTitle: "Checkout",
    contact: "Contact",
    contactSection: "Contact",
    fullName: "Full name",
    phone: "Phone",
    orderUpdatesSentTo: "Order updates will be sent to",
    shippingAddress: "Shipping Address",
    shippingAddressSection: "Shipping Address",
    manage: "Manage",
    addAddress: "Add address",
    noSavedAddress: "You have no saved address yet.",
    paymentMethod: "Payment Method",
    paymentMethodSection: "Payment Method",
    payOnDelivery: "Pay on delivery",
    orderSummary: "Order Summary",
    orderSummarySection: "Order Summary",
    placeOrder: "Place Order",
    placingOrder: "Placing order...",
    selectAddressError: "Please select a shipping address.",
    selectShippingAddress: "Please select a shipping address.",
    enterNamePhoneError: "Please enter your name and phone number.",
    enterNameAndPhone: "Please enter your name and phone number.",
    orderPlacedSuccess: "Order placed successfully!",

    // Compare
    compare: "Compare",
    compareProducts: "Compare Products",
    compareProductsTitle: "Compare Products",
    noCompareItems: "No products to compare yet.",
    noProductsToCompare: "No products to compare yet.",
    clearAll: "Clear all",
    remove: "Remove",
    view: "View",
    addedToCompare: "Added to comparison",
    removedFromCompare: "Removed from comparison",
    compareLimitError: "You can compare up to 3 products.",
    price: "Price",
    comparePrice: "Price",
    brand: "Brand",
    compareBrand: "Brand",
    rating: "Rating",
    compareRating: "Rating",
    stock: "Stock",
    compareStock: "Stock",
    units: "units",
    warranty: "Warranty",
    compareWarranty: "Warranty",
    shipping: "Shipping",
    compareShipping: "Shipping",
    returns: "Returns",
    compareReturns: "Returns",

    // Product Detail
    productNotFound: "Product not found",
    priceDrop: "Price Drop",
    priceDropAlert: "Price Drop Alert",
    off: "OFF",
    reviews: "reviews",
    addToBag: "Add to Bag",
    outOfStock: "Out of stock",
    inStock: "In Stock",
    addedToBagNotify: "Added to your bag",
    toggleWishlist: "Toggle wishlist",
    shippingLabel: "Shipping:",
    returnsLabel: "Returns:",
    needHelp: "Need some help?",
    contactUs: "Contact us",
    productInfo: "Product Information",
    overview: "Overview",
    highlights: "Highlights",
    category: "Category",
    unitsAvailable: "units available",
    specifications: "Specifications",
    sku: "SKU",
    weight: "Weight",
    dimensions: "Dimensions",
    minOrder: "Min. order",
    tags: "Tags",
    noReviewsYet: "No reviews yet.",
    qaTitle: "Questions & Answers",
    currentPriceText: "Current price:",
    targetPriceDesc: "We’ll save your target price for this product.",
    targetPricePlaceholder: "Target price",
    saveAlert: "Save alert",
    saving: "Saving...",
    invalidPriceError: "Enter a valid price.",
    targetPriceLowerError: "Target price must be lower than the current price.",
    alertSavedNotify: "Price alert saved.",

    // Auth & Password
    signInToAccount: "Sign in to your account",
    email: "Email",
    password: "Password",
    passwordMin6: "Password (min 6)",
    rememberMe: "Remember me",
    forgotPassword: "Forgot password?",
    loggingIn: "Logging in...",
    enterEmailFirst: "Enter your email above first.",
    resetLinkSent: "If this email has an account, a reset link is on its way.",
    dontHaveAccount: "Don't have an account?",
    signUp: "Sign up",
    createAccountTitle: "Sign Up",
    createYourAccount: "Create your account",
    creating: "Creating...",
    createAccountBtn: "CREATE ACCOUNT",
    confirmEmailNotify: "Please check your email to confirm your account.",
    alreadyHaveAccount: "Already have an account?",
    setNewPassword: "Set a new password",
    setNewPasswordTitle: "Set a new password",
    newPassword: "New password",
    newPasswordLabel: "New password",
    confirmPassword: "Confirm password",
    confirmPasswordLabel: "Confirm password",
    updatePassword: "Update password",
    passwordMin8Error: "Password must be at least 8 characters.",
    passwordMismatchError: "Passwords do not match.",
    passwordUpdatedNotify: "Password updated.",
    invalidResetLink: "This reset link is invalid or has expired.",
    resetLinkInvalidOrExpired: "This reset link is invalid or has expired.",
    backToLogin: "Back to login",

    // Email verification on sign up
    verifyEmailTitle: "Verify Email",
    checkYourInbox: "Check your inbox",
    sendCodeBtn: "SEND CODE",
    sendingCode: "Sending code...",
    verifyAndCreateBtn: "VERIFY & CREATE",
    verifying: "Verifying...",
    enterCodeSentTo: "Enter the 6-digit code we sent to:",
    codeSentInfo: "We sent a 6-digit code to your email.",
    codeResent: "A new code was sent.",
    resendCode: "Resend code",
    resendIn: "Resend in",
    secondsShort: "s",
    changeEmail: "Change email",
    passwordRulesHint:
      "8–32 characters, upper & lower case, a number and a symbol.",
    passwordTooWeak:
      "Password needs 8–32 characters with upper & lower case, a number and a symbol.",

    // Auth & service errors
    errRateLimited: "Please wait a minute before requesting another code.",
    errOtpSend: "Could not send the verification code. Please try again.",
    errOtpInvalid: "The code is invalid or has expired.",
    errPasswordSet: "Could not set your password. Please start again.",
    errInvalidCredentials: "Incorrect email or password.",
    errLoadAddresses: "Could not load addresses.",
    errSaveAddress: "Could not save the address.",
    errUpdateAddress: "Could not update the address.",
    errRemoveAddress: "Could not remove the address.",
    errDefaultAddress: "Could not change the default address.",
    errBagEmpty: "Your bag is empty.",
    errPlaceOrder: "Could not place the order. Please try again.",
    errLoadOrders: "Could not load your orders.",
    errLoadNotifications: "Could not load notifications.",
    errUpdateNotifications: "Could not update notifications.",
    errUploadPhoto: "Could not upload the photo.",
    errSavePhoto: "Could not save the photo.",
    errLoadQuestions: "Could not load questions.",
    errSendQuestion: "Could not send your question.",

    // Password rules
    pwRuleMin: "At least 8 characters",
    pwRuleMax: "At most 32 characters",
    pwRuleCase: "Contains upper & lowercase letters",
    pwRuleSymbol: "Contains a symbol (!@#$%^&*)",
    pwRuleNumber: "Contains a number",

    // 404
    pageNotFound: "Page Not Found",
    notFoundDesc:
      "Oops! The page you are looking for doesn't exist or has been moved. Let's get you back on track.",
    backToHome: "Back to Home",

    // Support
    howCanWeHelp: "How can we help you today?",
    phoneLabel: "Phone",
    emailLabel: "Email",
    addressLabel: "Address",
    supportAddress: "121 Blue Hill Rd, NY",

    // Account & Profile
    accountProfile: "Account Profile",
    uploading: "Uploading...",
    changePhoto: "Change",
    aboutMe: "About me",
    aboutPlaceholder: "Write something about yourself...",
    attributes: "Attributes",
    defaultAddress: "Default Address",
    defaultBadge: "DEFAULT",
    manageAddresses: "Manage Addresses",
    addOne: "Add one",
    saveChanges: "Save Changes",
    profileLoadError: "Could not load your profile.",
    profileSavedSuccess: "Profile saved successfully.",
    profileSaveError: "Could not save your profile.",
    chooseImageError: "Please choose an image file.",
    imageSizeError: "Image must be under 2 MB.",
    photoUpdatedSuccess: "Photo updated.",

    // Profile Fields, DOB & Gender
    firstName: "First Name",
    lastName: "Last Name",
    telLabel: "Tel",
    nickName: "Nick Name",
    unitHeight: "Unit Height",
    feetInches: "Feet / Inches",
    centimeters: "Centimeters",
    heightLabel: "Height",
    unitWeight: "Unit Weight",
    kilograms: "Kilograms",
    pounds: "Pounds",
    weightLabel: "Weight",
    kgUnit: "KG",
    dateOfBirth: "Date of Birth",
    dayPlaceholder: "Day",
    monthPlaceholder: "Month",
    yearPlaceholder: "Year",
    monthJan: "Jan",
    monthFeb: "Feb",
    monthMar: "Mar",
    monthApr: "Apr",
    monthMay: "May",
    monthJun: "Jun",
    monthJul: "Jul",
    monthAug: "Aug",
    monthSep: "Sep",
    monthOct: "Oct",
    monthNov: "Nov",
    monthDec: "Dec",
    genderLabel: "Gender",
    male: "Male",
    female: "Female",

    // Addresses & Location Fields
    addressesTitle: "Addresses",
    savedAddresses: "Saved Addresses",
    defaultAddressCheckoutNote:
      "Your default address is selected automatically at checkout.",
    newAddress: "New Address",
    editAddress: "Edit Address",
    addressUpdatedNotify: "Address updated",
    addressSavedNotify: "Address saved",
    removeAddressConfirm: "Remove this address?",
    addressTitleLabel: "Title",
    addressTitlePlaceholder: "Home, Work, ...",
    receiverNameLabel: "Receiver Name",
    countryRegionLabel: "Country / Region",
    selectCountryPlaceholder: "Select country",
    countryUS: "United States",
    countryCA: "Canada",
    countryUK: "United Kingdom",
    countryDE: "Germany",
    countryFR: "France",
    countryIR: "Iran",
    countryOther: "Other",
    stateProvinceLabel: "State / Province",
    cityLabel: "City",
    postalCodeLabel: "Zip Code",

    // Account Menu
    menuAccount: "Account",
    menuPrivacy: "Privacy",
    menuAddresses: "Addresses",
    menuNotifications: "Notifications",
    menuOrdersHistory: "Orders History",
    menuWishlist: "Wishlist",

    // Notifications
    notificationsTitle: "Notifications",
    noNotifications: "You have no notifications.",
    markAllRead: "Mark all as read",
    justNow: "just now",
    twoHoursAgo: "2 hours ago",
    oneDayAgo: "1 day ago",
    notifOrderShippedTitle: "order shipped",
    notifOrderShippedMsg: "your order is on the way",
    notifPromoTitle: "50% OFF",
    notifPromoMsg: "special discount just for you",

    // Orders
    myOrders: "My Orders",
    orderHistory: "Order History",
    orderLabel: "Order",
    shipTo: "Ship to:",
    noOrdersYet: "You have no orders yet.",
    statusProcessing: "Processing",
    statusShipped: "Shipped",
    statusDelivered: "Delivered",
    statusCancelled: "Cancelled",

    // Payment
    paymentTitle: "Payment",

    // Privacy & Security
    privacyTitle: "Privacy",
    passwordManagement: "Password Management",
    connectedServices: "Connected Services",
    connectedServicesDesc: "Services connected to your account",
    logout: "Logout",
    deleteAccount: "Delete Account",
    changePassword: "Change Password",
    somethingWentWrong: "Something went wrong.",

    // Wishlist
    myWishlist: "My Wishlist",
    savedItems: "Saved Items",
    emptyWishlist: "Your wishlist is empty. Start adding some products!",

    // Sort & Catalog
    sortBy: "Sort by",
    sortFeatured: "Featured",
    sortPriceAsc: "Price: low to high",
    sortPriceDesc: "Price: high to low",
    sortTopRated: "Top rated",
    sortDiscount: "Biggest discount",
    allBrands: "All brands",
    productsCount: "products",
    noProductsFound: "No products found.",
    previous: "Previous",
    next: "Next",
    loadError: "Could not load data. Please try again.",
    retry: "Try again",

    // Info pages
    infoDeliveryTitle: "Delivery",
    infoDeliveryShippingHeading: "Shipping options",
    infoDeliveryShippingBody:
      "Standard shipping takes 3–7 business days. The shipping details for each product are shown on its page.",
    infoDeliveryTrackingHeading: "Tracking",
    infoDeliveryTrackingBody:
      "Once your order ships, its status is updated in Account → Orders History and you receive a notification.",

    infoReturnsTitle: "Exchange and return of goods",
    infoReturnsWindowHeading: "Return window",
    infoReturnsWindowBody:
      "You can return unused items in their original packaging within 14 days of delivery.",
    infoReturnsHowHeading: "How to return",
    infoReturnsHowBody:
      "Contact Customer Service with your order number. We will confirm the return and arrange a refund after the item is received.",

    infoWarrantyTitle: "Warranty service",
    infoWarrantyCoverageHeading: "Coverage",
    infoWarrantyCoverageBody:
      "Warranty length differs per product and is shown on each product page. It covers manufacturing defects.",
    infoWarrantyClaimHeading: "Claiming warranty",
    infoWarrantyClaimBody:
      "Contact Customer Service with your order number and a short description of the problem.",

    infoPaymentTitle: "Ways of payment",
    infoPaymentCodHeading: "Pay on delivery",
    infoPaymentCodBody:
      "You pay when your order is delivered. Online card payments are coming soon.",

    infoHowToOrderTitle: "How to place an order",
    infoHowToOrderStep1Heading: "1. Choose products",
    infoHowToOrderStep1Body:
      "Browse the catalog, open a product and press “Add to Bag”.",
    infoHowToOrderStep2Heading: "2. Checkout",
    infoHowToOrderStep2Body:
      "Open your bag, press “Proceed to Checkout”, choose a shipping address and confirm your contact details.",
    infoHowToOrderStep3Heading: "3. Track it",
    infoHowToOrderStep3Body:
      "After placing the order you can follow it under Account → Orders History.",

    infoFaqTitle: "Knowledge base",
    infoFaqAccountHeading: "Do I need an account to buy?",
    infoFaqAccountBody:
      "You can browse and fill your bag as a guest. An account is required to check out.",
    infoFaqPasswordHeading: "How do I change my password?",
    infoFaqPasswordBody:
      "Go to Account → Privacy → Password, or use “Forgot password?” on the login page.",
    infoFaqContactHeading: "How do I contact you?",
    infoFaqContactBody: "Use the Customer Service page. We reply by email.",

    infoTermsTitle: "Terms & Conditions",
    infoTermsGeneralHeading: "General",
    infoTermsGeneralBody:
      "By using this site and placing orders you agree to these terms. Replace this text with your final legal terms.",

    infoPrivacyTitle: "Privacy Policy",
    infoPrivacyDataHeading: "Your data",
    infoPrivacyDataBody:
      "We store the information you provide (profile, addresses, orders) only to run your account and fulfil your orders. Replace this text with your final privacy policy.",
  },
};

const CATEGORY_KEY_MAP = {
  smartphones: "catSmartphones",
  laptops: "catLaptops",
  tablets: "catTablets",
  "mobile-accessories": "catMobileAccessories",
  "mens-watches": "catMensWatches",
  "womens-watches": "catWomensWatches",
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem("lang") || "en");

  useEffect(() => {
    const current = translations[lang] || translations.en;
    document.documentElement.lang = lang;
    document.documentElement.dir = current.dir;
    localStorage.setItem("lang", lang);
  }, [lang]);

  const toggleLang = () => {
    setLang((prev) => (prev === "en" ? "fa" : "en"));
  };

  const t = (key) => translations[lang]?.[key] || translations.en[key] || key;

  const getCategoryLabel = (category = "") => {
    const key = CATEGORY_KEY_MAP[category];
    return key ? t(key) : category.replace(/-/g, " ");
  };

  return (
    <LanguageContext.Provider
      value={{ lang, setLang, toggleLang, t, getCategoryLabel }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);