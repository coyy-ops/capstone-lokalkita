export default function BadgeStatus({ status }) {
  const petaWarna = {
    "Ready Stock": "bg-[#115e38] text-white",
    "Limited Stock": "bg-[#d97706] text-white",
    "Pre-order": "bg-[#1d4ed8] text-white",
    "Out of Stock": "bg-[#e2e8f0] text-[#64748b]",
    Aktif: "bg-[#115e38] text-white",
    Nonaktif: "bg-[#e2e8f0] text-[#475569]",
  };

  const gaya = petaWarna[status] || "bg-[#e2e8f0] text-[#475569]";

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold leading-4 whitespace-nowrap ${gaya}`}
    >
      {status}
    </span>
  );
}
