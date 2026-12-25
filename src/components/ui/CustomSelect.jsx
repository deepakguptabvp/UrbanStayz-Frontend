import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";

const CustomSelect = ({
  options = [],
  value,
  onChange,
  placeholder = "Select an option",
  prefixLabel,
  icon: Icon,
  variant = "field", // "inline" | "field"
  align = "left", // "left" | "right"
  className = "",
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleSelect = (optionValue) => {
    onChange(optionValue);
    setOpen(false);
  };

  const triggerClasses =
    variant === "inline"
      ? `flex items-center justify-between gap-2 bg-gray-50 hover:bg-white border rounded-xl px-3.5 py-2 transition-all duration-200 cursor-pointer ${
          open
            ? "border-[#132350] bg-white ring-2 ring-[#132350]/15 shadow-xs"
            : "border-gray-200 hover:border-gray-300"
        }`
      : `w-full flex items-center justify-between gap-2 bg-white border rounded-xl py-2.5 pr-3.5 transition-all duration-200 cursor-pointer text-sm ${
          Icon ? "pl-10" : "pl-3.5"
        } ${
          open
            ? "border-[#132350] ring-2 ring-[#132350]/15"
            : "border-gray-300 hover:border-gray-400"
        }`;

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {Icon && (
        <Icon className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none z-10" />
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={triggerClasses}
      >
        <span className="flex items-center gap-1.5 min-w-0 truncate">
          {prefixLabel && (
            <span className="text-xs text-gray-500 font-medium whitespace-nowrap">
              {prefixLabel}
            </span>
          )}
          <span
            className={`truncate ${
              variant === "inline"
                ? "text-xs sm:text-sm font-bold text-[#132350]"
                : selectedOption
                ? "text-gray-900 font-medium"
                : "text-gray-400"
            }`}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </span>
        <ChevronDown
          className={`w-4 h-4 text-gray-400 shrink-0 transition-transform duration-200 ${
            open ? "rotate-180 text-[#132350]" : ""
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className={`absolute top-full mt-2 min-w-full w-max max-w-xs bg-white rounded-2xl border border-gray-200 shadow-xl shadow-slate-900/10 py-1.5 z-50 overflow-hidden ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <li
                key={opt.value}
                role="option"
                aria-selected={isSelected}
                onClick={() => handleSelect(opt.value)}
                className={`px-3.5 py-2.5 text-sm flex items-center justify-between gap-4 cursor-pointer transition-colors ${
                  isSelected
                    ? "bg-blue-50 text-[#132350] font-bold"
                    : "text-gray-700 hover:bg-gray-50 hover:text-[#132350]"
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {isSelected && (
                  <Check className="w-4 h-4 text-[#132350] shrink-0" />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default CustomSelect;
