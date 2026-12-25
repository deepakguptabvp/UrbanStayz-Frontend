import { useState } from "react";
import {
  SlidersHorizontal,
  X,
  Search,
  Check,
  RotateCcw,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import CustomSelect from "./ui/CustomSelect";

const SORT_OPTIONS = [
  { value: "", label: "Recommended" },
  { value: "price_low_high", label: "Price: Low to High" },
  { value: "price_high_low", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
  { value: "popular", label: "Most Popular" },
];

const CITIES = [
  "All",
  "Bangalore",
  "Pune",
  "Delhi",
  "Mumbai",
  "Hyderabad",
  "Noida",
  "Gurgaon",
  "Ahmedabad",
];
const STAY_TYPES = ["All", "Female Only", "Male Only", "Co-living"];
const BUDGET_PRESETS = [
  { label: "Under ₹10k", value: 10000 },
  { label: "Under ₹15k", value: 15000 },
  { label: "Under ₹25k", value: 25000 },
];
const POPULAR_AMENITIES = [
  "Wifi",
  "AC Rooms",
  "Included Food",
  "Gym",
  "Near Metro",
  "Near IT Park",
  "Power Backup",
  "Attached Bathroom",
  "Laundry",
  "Parking",
  "Fully Furnished",
];

const getActiveFiltersCount = (filters) => {
  const selectedAmenities = filters.amenities
    ? filters.amenities.split(",").filter(Boolean)
    : [];
  return (
    (filters.city ? 1 : 0) +
    (filters.type ? 1 : 0) +
    (filters.maxPrice && filters.maxPrice < 40000 ? 1 : 0) +
    selectedAmenities.length +
    (filters.search ? 1 : 0)
  );
};

const FilterSection = ({ title, defaultOpen = true, children }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-gray-100 last:border-b-0 py-4 px-5">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between text-left cursor-pointer group"
      >
        <span className="text-xs font-extrabold uppercase tracking-wider text-gray-900 group-hover:text-[#132350] transition">
          {title}
        </span>
        {open ? (
          <ChevronUp className="w-4 h-4 text-gray-400" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-400" />
        )}
      </button>
      {open && <div className="mt-3">{children}</div>}
    </div>
  );
};

const SidebarContent = ({ filters, onFilterChange, onReset }) => {
  const [showAllAmenities, setShowAllAmenities] = useState(false);

  const selectedAmenities = filters.amenities
    ? filters.amenities.split(",").filter(Boolean)
    : [];
  const activeCount = getActiveFiltersCount(filters);

  const handleAmenityToggle = (amenity) => {
    const updated = selectedAmenities.includes(amenity)
      ? selectedAmenities.filter((a) => a !== amenity)
      : [...selectedAmenities, amenity];
    onFilterChange({ amenities: updated.join(",") });
  };

  const visibleAmenities = showAllAmenities
    ? POPULAR_AMENITIES
    : POPULAR_AMENITIES.slice(0, 6);

  return (
    <>
      {/* Sidebar Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 bg-gray-50/70">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-[#132350]" />
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-gray-900">
            Filters
          </h2>
          {activeCount > 0 && (
            <span className="min-w-5 h-5 px-1.5 rounded-full bg-[#132350] text-white text-[10px] font-bold flex items-center justify-center">
              {activeCount}
            </span>
          )}
        </div>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="text-xs font-bold uppercase tracking-wide text-rose-600 hover:text-rose-700 flex items-center gap-1 cursor-pointer transition"
          >
            <RotateCcw className="w-3 h-3" />
            Clear All
          </button>
        )}
      </div>

      {/* Stay Type (Radio Style) */}
      <FilterSection title="Stay Type">
        <div className="space-y-2">
          {STAY_TYPES.map((type) => {
            const isSelected =
              (type === "All" && !filters.type) || filters.type === type;
            return (
              <label
                key={type}
                onClick={() => onFilterChange({ type: type === "All" ? "" : type })}
                className="flex items-center gap-3 cursor-pointer group py-0.5"
              >
                <span
                  className={`w-4 h-4 rounded-full border flex items-center justify-center transition ${
                    isSelected
                      ? "border-[#132350] bg-white"
                      : "border-gray-300 group-hover:border-[#132350]"
                  }`}
                >
                  {isSelected && (
                    <span className="w-2.5 h-2.5 rounded-full bg-[#132350]" />
                  )}
                </span>
                <span
                  className={`text-sm transition ${
                    isSelected
                      ? "font-bold text-[#132350]"
                      : "text-gray-700 group-hover:text-gray-900"
                  }`}
                >
                  {type}
                </span>
              </label>
            );
          })}
        </div>
      </FilterSection>

      {/* Cities (Radio Style) */}
      <FilterSection title="Cities">
        <div className="space-y-2">
          {CITIES.map((city) => {
            const isSelected =
              (city === "All" && !filters.city) || filters.city === city;
            return (
              <label
                key={city}
                onClick={() => onFilterChange({ city: city === "All" ? "" : city })}
                className="flex items-center gap-3 cursor-pointer group py-0.5"
              >
                <span
                  className={`w-4 h-4 rounded-full border flex items-center justify-center transition ${
                    isSelected
                      ? "border-[#132350] bg-white"
                      : "border-gray-300 group-hover:border-[#132350]"
                  }`}
                >
                  {isSelected && (
                    <span className="w-2.5 h-2.5 rounded-full bg-[#132350]" />
                  )}
                </span>
                <span
                  className={`text-sm transition ${
                    isSelected
                      ? "font-bold text-[#132350]"
                      : "text-gray-700 group-hover:text-gray-900"
                  }`}
                >
                  {city}
                </span>
              </label>
            );
          })}
        </div>
      </FilterSection>

      {/* Monthly Budget */}
      <FilterSection title="Monthly Budget">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gray-500 font-medium">Up to</span>
          <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#132350] text-xs font-extrabold border border-blue-100">
            ₹{filters.maxPrice ? Number(filters.maxPrice).toLocaleString() : "40,000"}
            {(!filters.maxPrice || filters.maxPrice >= 40000) && "+"}
          </span>
        </div>
        <input
          type="range"
          min={5000}
          max={40000}
          step={1000}
          value={filters.maxPrice || 40000}
          onChange={(e) => onFilterChange({ maxPrice: Number(e.target.value) })}
          className="w-full accent-[#132350] h-1.5 bg-gray-200 rounded-lg cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-gray-400 mt-1.5">
          <span>₹5,000</span>
          <span>₹25,000</span>
          <span>₹40,000+</span>
        </div>

        {/* Quick Budget Chips */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {BUDGET_PRESETS.map((preset) => {
            const isSelected = filters.maxPrice === preset.value;
            return (
              <button
                key={preset.value}
                type="button"
                onClick={() =>
                  onFilterChange({
                    maxPrice: isSelected ? 40000 : preset.value,
                  })
                }
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition cursor-pointer ${
                  isSelected
                    ? "bg-[#132350] text-white shadow-xs"
                    : "bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-[#132350]"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </FilterSection>

      {/* Amenities (Checkbox Style) */}
      <FilterSection title="Amenities">
        <div className="space-y-2.5">
          {visibleAmenities.map((amenity) => {
            const isSelected = selectedAmenities.includes(amenity);
            return (
              <label
                key={amenity}
                onClick={() => handleAmenityToggle(amenity)}
                className="flex items-center gap-3 cursor-pointer group py-0.5"
              >
                <span
                  className={`w-4 h-4 rounded-sm border flex items-center justify-center transition ${
                    isSelected
                      ? "bg-[#132350] border-[#132350] text-white"
                      : "border-gray-300 bg-white group-hover:border-[#132350]"
                  }`}
                >
                  {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                </span>
                <span
                  className={`text-sm transition ${
                    isSelected
                      ? "font-semibold text-gray-900"
                      : "text-gray-700 group-hover:text-gray-900"
                  }`}
                >
                  {amenity}
                </span>
              </label>
            );
          })}
        </div>
        {POPULAR_AMENITIES.length > 6 && (
          <button
            type="button"
            onClick={() => setShowAllAmenities((prev) => !prev)}
            className="mt-3 text-xs font-bold text-[#132350] hover:underline cursor-pointer"
          >
            {showAllAmenities
              ? "Show less"
              : `+ ${POPULAR_AMENITIES.length - 6} more`}
          </button>
        )}
      </FilterSection>
    </>
  );
};

export const FilterToolbar = ({
  filters,
  onFilterChange,
  onReset,
  totalCount = 0,
  onOpenMobileFilters,
}) => {
  const selectedAmenities = filters.amenities
    ? filters.amenities.split(",").filter(Boolean)
    : [];
  const activeCount = getActiveFiltersCount(filters);

  const removeAmenity = (amenity) => {
    const updated = selectedAmenities.filter((a) => a !== amenity);
    onFilterChange({ amenities: updated.join(",") });
  };

  const hasChips =
    filters.city ||
    filters.type ||
    (filters.maxPrice && filters.maxPrice < 40000) ||
    selectedAmenities.length > 0;

  return (
    <div className="mb-5 space-y-3">
      {/* Main Toolbar Row */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-xs px-4 py-3 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by area, PG name, or landmark..."
            value={filters.search || ""}
            onChange={(e) => onFilterChange({ search: e.target.value })}
            className="w-full pl-10 pr-8 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#132350]/20 focus:border-[#132350] focus:outline-none transition"
          />
          {filters.search && (
            <button
              type="button"
              onClick={() => onFilterChange({ search: "" })}
              className="absolute right-2.5 top-2.5 text-gray-400 hover:text-gray-600 cursor-pointer"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Right Controls: Count, Sort & Mobile Filter Button */}
        <div className="flex items-center justify-between sm:justify-end gap-3">
          <span className="hidden xl:inline text-xs text-gray-500 whitespace-nowrap">
            Showing <strong className="text-gray-900">{totalCount}</strong> stays
          </span>

          <CustomSelect
            variant="inline"
            align="right"
            prefixLabel="Sort by:"
            options={SORT_OPTIONS}
            value={filters.sort || ""}
            onChange={(val) => onFilterChange({ sort: val })}
          />

          <button
            type="button"
            onClick={onOpenMobileFilters}
            className="lg:hidden flex items-center gap-1.5 px-3.5 py-2 bg-[#132350] hover:bg-[#202e54] text-white rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer shadow-xs"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters</span>
            {activeCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-amber-400 text-blue-950 font-bold text-[11px] flex items-center justify-center">
                {activeCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Active Filter Chips */}
      {hasChips && (
        <div className="flex flex-wrap items-center gap-2 px-1">
          {filters.type && (
            <button
              type="button"
              onClick={() => onFilterChange({ type: "" })}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-gray-300 hover:border-[#132350] text-xs font-semibold text-gray-800 transition cursor-pointer"
            >
              {filters.type}
              <X className="w-3.5 h-3.5 text-gray-400" />
            </button>
          )}
          {filters.city && (
            <button
              type="button"
              onClick={() => onFilterChange({ city: "" })}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-gray-300 hover:border-[#132350] text-xs font-semibold text-gray-800 transition cursor-pointer"
            >
              {filters.city}
              <X className="w-3.5 h-3.5 text-gray-400" />
            </button>
          )}
          {filters.maxPrice && filters.maxPrice < 40000 && (
            <button
              type="button"
              onClick={() => onFilterChange({ maxPrice: 40000 })}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-gray-300 hover:border-[#132350] text-xs font-semibold text-gray-800 transition cursor-pointer"
            >
              Under ₹{Number(filters.maxPrice).toLocaleString()}
              <X className="w-3.5 h-3.5 text-gray-400" />
            </button>
          )}
          {selectedAmenities.map((amenity) => (
            <button
              key={amenity}
              type="button"
              onClick={() => removeAmenity(amenity)}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 hover:border-[#132350] text-xs font-semibold text-[#132350] transition cursor-pointer"
            >
              {amenity}
              <X className="w-3.5 h-3.5 text-blue-400" />
            </button>
          ))}
          <button
            type="button"
            onClick={onReset}
            className="text-xs font-bold text-rose-600 hover:text-rose-700 hover:underline px-2 cursor-pointer"
          >
            Clear All
          </button>
        </div>
      )}
    </div>
  );
};

const FilterBar = ({
  filters,
  onFilterChange,
  onReset,
  totalCount = 0,
  mobileOpen = false,
  onCloseMobile,
}) => {
  return (
    <>
      {/* Desktop Sticky Left Sidebar */}
      <aside className="hidden lg:block w-72 shrink-0 sticky top-24 self-start bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden max-h-[calc(100vh-7rem)] overflow-y-auto">
        <SidebarContent
          filters={filters}
          onFilterChange={onFilterChange}
          onReset={onReset}
        />
      </aside>

      {/* Mobile Slide-Over Filter Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 w-80 max-w-[85vw] bg-white h-full shadow-2xl flex flex-col">
            <div className="flex-1 overflow-y-auto">
              <SidebarContent
                filters={filters}
                onFilterChange={onFilterChange}
                onReset={onReset}
              />
            </div>
            <div className="p-4 border-t border-gray-200 bg-white flex gap-2">
              <button
                type="button"
                onClick={onCloseMobile}
                className="flex-1 py-2.5 rounded-xl bg-[#132350] hover:bg-[#202e54] text-white text-sm font-bold transition cursor-pointer shadow-sm"
              >
                Show {totalCount} Stays
              </button>
              <button
                type="button"
                onClick={onCloseMobile}
                className="p-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 cursor-pointer"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default FilterBar;
