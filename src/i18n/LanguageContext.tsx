import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";

type Language = "en" | "ar";
type Dictionary = Record<string, string>;

const dictionaries: Record<Language, Dictionary> = {
  en: {
    properties: "Properties",
    agents: "Agents",
    about: "About",
    contact: "Contact",
    mapSearch: "Map Search",
    scheduleVisit: "Schedule a Visit",
    favorites: "Favorites",
    admin: "Admin",
    login: "Login",
    signOut: "Sign out",
    listings: "Listings",
    inquiries: "Inquiries",
    footerText: "Curated homes, expert advisors, and calm guidance from first viewing to final signature.",
    language: "العربية",
    languageLabel: "Switch language",
    forSale: "For sale",
    forRent: "For rent",
    viewDetails: "View details",
    perMonth: " / mo",
    sqft: "sqft",
    searchPlaceholder: "Search by neighborhood, city, or address",
    saleOrRent: "Sale or rent",
    allTypes: "All property types",
    anyBedrooms: "Any bedrooms",
    oneBedrooms: "1+ bedrooms",
    twoBedrooms: "2+ bedrooms",
    threeBedrooms: "3+ bedrooms",
    fourBedrooms: "4+ bedrooms",
    maxPrice: "Max price",
    allStatuses: "Sale or rent",
    listingsEyebrow: "Properties",
    listingsTitle: "Search Meridian listings",
    listingsText: "Filter by lifestyle, price, and location across sale and rental opportunities.",
    resultAvailable: "available",
    listingSingular: "listing",
    listingPlural: "listings",
    heroEyebrow: "Meridian Real Estate",
    heroTitle: "Exceptional homes, guided with quiet precision.",
    heroText: "Browse curated residences for sale and rent, meet experienced advisors, and send inquiries directly from each listing.",
    exploreListings: "Explore listings",
    meetAgents: "Meet agents",
    featuredPortfolio: "Featured portfolio",
    featuredTitle: "Homes selected for space, finish, and location.",
    seeEveryListing: "See every listing",
    trustedAdvisors: "Trusted advisors",
    trustedTitle: "Specialists for purchase, lease, and investment.",
    mapEyebrow: "Map search",
    mapTitle: "Explore listings by neighborhood.",
    mapText: "Use the visual map panel to compare Meridian properties by location, price, and lifestyle fit.",
    mapHint: "Interactive preview",
    selectedListing: "Selected listing",
    openDetails: "Open details",
    scheduleEyebrow: "Schedule a visit",
    scheduleTitle: "Book a private property tour.",
    scheduleText: "Choose a property, preferred time, and contact details. A Meridian advisor will confirm availability.",
    chooseProperty: "Choose a property",
    preferredDate: "Preferred date",
    preferredTime: "Preferred time",
    fullName: "Full name",
    emailAddress: "Email address",
    phoneNumber: "Phone number",
    notes: "Notes or requirements",
    requestVisit: "Request visit",
    visitSuccessTitle: "Visit request received.",
    visitSuccessText: "A Meridian advisor will confirm the appointment shortly.",
    tourDetails: "Tour details",
    privateTours: "Private guided tours",
    privateToursText: "Appointments can be arranged for buyers, renters, investors, and relocating families.",
  },
  ar: {
    properties: "العقارات",
    agents: "الوكلاء",
    about: "من نحن",
    contact: "اتصل بنا",
    mapSearch: "البحث بالخريطة",
    scheduleVisit: "حجز زيارة",
    favorites: "المفضلة",
    admin: "الإدارة",
    login: "تسجيل الدخول",
    signOut: "تسجيل الخروج",
    listings: "القوائم",
    inquiries: "الاستفسارات",
    footerText: "منازل مختارة، ومستشارون خبراء، وإرشاد هادئ من أول مشاهدة حتى التوقيع النهائي.",
    language: "English",
    languageLabel: "تغيير اللغة",
    forSale: "للبيع",
    forRent: "للإيجار",
    viewDetails: "عرض التفاصيل",
    perMonth: " / شهريا",
    sqft: "قدم مربع",
    searchPlaceholder: "ابحث بالحي أو المدينة أو العنوان",
    saleOrRent: "بيع أو إيجار",
    allTypes: "كل أنواع العقارات",
    anyBedrooms: "أي عدد غرف",
    oneBedrooms: "غرفة فأكثر",
    twoBedrooms: "غرفتان فأكثر",
    threeBedrooms: "ثلاث غرف فأكثر",
    fourBedrooms: "أربع غرف فأكثر",
    maxPrice: "أعلى سعر",
    allStatuses: "بيع أو إيجار",
    listingsEyebrow: "العقارات",
    listingsTitle: "ابحث في عقارات ميريديان",
    listingsText: "صف العقارات حسب نمط الحياة والسعر والموقع بين فرص البيع والإيجار.",
    resultAvailable: "متاحة",
    listingSingular: "قائمة",
    listingPlural: "قوائم",
    heroEyebrow: "ميريديان العقارية",
    heroTitle: "منازل استثنائية بإرشاد دقيق وهادئ.",
    heroText: "تصفح مساكن مختارة للبيع والإيجار، وتعرف على المستشارين، وأرسل الاستفسارات مباشرة من كل عقار.",
    exploreListings: "استكشف العقارات",
    meetAgents: "تعرف على الوكلاء",
    featuredPortfolio: "مختارات مميزة",
    featuredTitle: "منازل مختارة للمساحة والتشطيبات والموقع.",
    seeEveryListing: "عرض كل العقارات",
    trustedAdvisors: "مستشارون موثوقون",
    trustedTitle: "خبراء للشراء والإيجار والاستثمار.",
    mapEyebrow: "البحث بالخريطة",
    mapTitle: "استكشف العقارات حسب المنطقة.",
    mapText: "استخدم لوحة الخريطة المرئية لمقارنة عقارات ميريديان حسب الموقع والسعر وملاءمة نمط الحياة.",
    mapHint: "معاينة تفاعلية",
    selectedListing: "العقار المحدد",
    openDetails: "فتح التفاصيل",
    scheduleEyebrow: "حجز زيارة",
    scheduleTitle: "احجز جولة خاصة للعقار.",
    scheduleText: "اختر العقار والوقت المفضل وبيانات التواصل. سيؤكد مستشار ميريديان التوفر.",
    chooseProperty: "اختر العقار",
    preferredDate: "التاريخ المفضل",
    preferredTime: "الوقت المفضل",
    fullName: "الاسم الكامل",
    emailAddress: "البريد الإلكتروني",
    phoneNumber: "رقم الهاتف",
    notes: "ملاحظات أو متطلبات",
    requestVisit: "طلب الزيارة",
    visitSuccessTitle: "تم استلام طلب الزيارة.",
    visitSuccessText: "سيؤكد مستشار ميريديان الموعد قريبا.",
    tourDetails: "تفاصيل الجولة",
    privateTours: "جولات خاصة بإرشاد شخصي",
    privateToursText: "يمكن ترتيب المواعيد للمشترين والمستأجرين والمستثمرين والعائلات المنتقلة.",
  },
};

interface LanguageContextValue {
  language: Language;
  direction: "ltr" | "rtl";
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const stored = localStorage.getItem("meridian:language");
    return stored === "ar" ? "ar" : "en";
  });
  const direction = language === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    localStorage.setItem("meridian:language", language);
    document.documentElement.lang = language;
    document.documentElement.dir = direction;
  }, [direction, language]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      direction,
      setLanguage,
      toggleLanguage: () => setLanguage((current) => (current === "en" ? "ar" : "en")),
      t: (key) => dictionaries[language][key] ?? dictionaries.en[key] ?? key,
    }),
    [direction, language],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return context;
};
