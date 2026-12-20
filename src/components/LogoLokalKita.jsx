// Logo Lokal Kita dengan ikon pin lokasi bergaya atap Rumah Gadang menggantikan huruf "i"
export default function LogoLokalKita({ dark = false, size = "md" }) {
  const textSize = size === "sm" ? "text-[22px]" : "text-[27px]";
  const pinClass = size === "sm" ? "h-[26px] w-[19px]" : "h-[31px] w-[22px]";
  const warnaLokal = dark ? "text-white" : "text-[#1d2430]";
  const warnaKita = dark ? "text-white" : "text-[#115e38]";

  return (
    <span
      className={`font-display inline-flex items-baseline font-bold leading-none tracking-[-0.02em] select-none ${textSize}`}
      aria-label="Lokal Kita"
    >
      <span className={warnaLokal}>Lokal</span>
      <span className={`ml-[6px] ${warnaKita}`}>K</span>
      <span className="inline-flex items-end -mx-[1px] translate-y-[2px]">
        <svg
          className={pinClass}
          viewBox="0 0 24 35"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Atap gonjong Rumah Gadang sebagai ciri khas Kota Padang */}
          <path
            d="M3 10.5C6 9.5 8.8 6.8 12 2C15.2 6.8 18 9.5 21 10.5C18.5 11.4 15.8 11.8 12 11.8C8.2 11.8 5.5 11.4 3 10.5Z"
            fill={dark ? "#17b857" : "#115e38"}
          />
          <path
            d="M12 12.2C6.8 12.2 3.4 16 3.4 20.5C3.4 26.2 10.4 32.1 12 33.6C13.6 32.1 20.6 26.2 20.6 20.5C20.6 16 17.2 12.2 12 12.2Z"
            fill="#17b857"
          />
          <circle cx="12" cy="20.2" r="3.4" fill="white" />
        </svg>
      </span>
      <span className={warnaKita}>ta</span>
    </span>
  );
}
