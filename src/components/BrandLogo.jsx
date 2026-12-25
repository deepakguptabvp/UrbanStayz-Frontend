const BrandLogo = ({ variant = "light", size = "md", className = "" }) => {
  const isDark = variant === "dark";
  const iconSize =
    size === "sm"
      ? "h-8 w-8"
      : size === "lg"
      ? "h-12 w-12"
      : "h-10 w-10 sm:h-11 sm:w-11";
  const textSize =
    size === "sm"
      ? "text-xl"
      : size === "lg"
      ? "text-3xl"
      : "text-2xl sm:text-[26px]";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <img
        src="/new-logo/favicon.svg"
        alt="UrbanStayz icon"
        className={`${iconSize} object-contain shrink-0`}
      />
      <span
        className={`${textSize} font-extrabold tracking-tight leading-none`}
      >
        <span className={isDark ? "text-white" : "text-[#132350]"}>Urban</span>
        <span className={isDark ? "text-amber-400" : "text-amber-500"}>
          Stayz
        </span>
      </span>
    </span>
  );
};

export default BrandLogo;
