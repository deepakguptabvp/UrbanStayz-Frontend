import {
  MapPinIcon,
  SearchIcon,
  Sparkles,
  ShieldCheck,
  Building2,
  IndianRupee,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import CustomSelect from "./ui/CustomSelect";

const STAY_TYPE_OPTIONS = [
  { value: "", label: "Any Stay" },
  { value: "Female Only", label: "Female Only" },
  { value: "Male Only", label: "Male Only" },
  { value: "Co-living", label: "Co-living" },
];

const BUDGET_OPTIONS = [
  { value: "40000", label: "Any Budget" },
  { value: "10000", label: "Under ₹10,000" },
  { value: "15000", label: "Under ₹15,000" },
  { value: "20000", label: "Under ₹20,000" },
  { value: "25000", label: "Under ₹25,000" },
];

const HeroSection = ({ onSearch }) => {
  const [inputValue, setInputValue] = useState("");
  const [stayType, setStayType] = useState("");
  const [maxPrice, setMaxPrice] = useState("40000");
  const navigate = useNavigate();

  const handleSearchClick = () => {
    const params = new URLSearchParams();
    if (inputValue.trim()) params.set("search", inputValue.trim());
    if (stayType) params.set("type", stayType);
    if (maxPrice && maxPrice !== "40000") params.set("maxPrice", maxPrice);

    const query = params.toString();
    if (query) {
      navigate(`/alllistings?${query}`);
      window.scrollTo(0, 0);
      return;
    }

    if (onSearch) {
      onSearch("");
    }
    navigate("/alllistings");
    window.scrollTo(0, 0);
  };

  return (
    <section className="relative bg-[#0f1d44] text-white">
      {/* Subtle Ambient Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f1d44] via-[#132350] to-[#1d3168]" />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-5">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 text-amber-300 text-xs font-semibold backdrop-blur-md border border-white/15">
            <Sparkles className="w-3.5 h-3.5" /> India&apos;s Trusted PG &amp;
            Co-Living Network
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            Find Your Ideal{" "}
            <span className="text-amber-400">Fully Furnished</span> PG
          </h1>
          <p className="text-gray-300 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Curated, verified stays across Bangalore, Gurgaon, Noida, Mumbai,
            Pune, Hyderabad, Delhi &amp; Ahmedabad — with zero brokerage.
          </p>
        </div>

        {/* Slim Airbnb/Zolo-style Search Pill */}
        <div className="mt-10 sm:mt-12 max-w-4xl mx-auto bg-white rounded-3xl md:rounded-full shadow-2xl shadow-black/25 p-2.5 md:p-2 border border-white/20">
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2 md:gap-0">
            {/* Location Input */}
            <div className="flex items-center flex-1 min-w-0 px-4 py-2.5 md:py-2">
              <MapPinIcon className="h-5 w-5 text-rose-500 flex-shrink-0" />
              <input
                type="text"
                placeholder="Search city or area (e.g., Gurgaon, Powai)..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearchClick()}
                className="ml-2.5 w-full focus:outline-none bg-transparent text-gray-900 text-sm font-medium placeholder:text-gray-400"
              />
            </div>

            <div className="hidden md:block w-px h-8 bg-gray-200 mx-1 shrink-0" />

            {/* Stay Type Dropdown */}
            <div className="md:w-44 px-2 md:px-1">
              <CustomSelect
                variant="inline"
                options={STAY_TYPE_OPTIONS}
                value={stayType}
                onChange={setStayType}
                className="w-full"
              />
            </div>

            <div className="hidden md:block w-px h-8 bg-gray-200 mx-1 shrink-0" />

            {/* Budget Dropdown */}
            <div className="md:w-44 px-2 md:px-1">
              <CustomSelect
                variant="inline"
                align="right"
                options={BUDGET_OPTIONS}
                value={maxPrice}
                onChange={setMaxPrice}
                className="w-full"
              />
            </div>

            {/* Search Button */}
            <button
              type="button"
              onClick={handleSearchClick}
              className="md:ml-2 bg-amber-400 hover:bg-amber-500 text-blue-950 font-bold rounded-2xl md:rounded-full px-7 py-3 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-lg text-sm whitespace-nowrap shrink-0"
            >
              <SearchIcon className="h-4 w-4 stroke-[2.5]" />
              <span>Search Stays</span>
            </button>
          </div>
        </div>

        {/* Clean Trust Indicators */}
        <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs sm:text-sm text-gray-300 font-medium">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>25+ Verified Stays</span>
          </div>
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-amber-400" />
            <span>8 Major Tech Cities</span>
          </div>
          <div className="flex items-center gap-2">
            <IndianRupee className="w-4 h-4 text-sky-400" />
            <span>Zero Brokerage Guaranteed</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
