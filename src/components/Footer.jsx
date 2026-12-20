import { Link } from "react-router";
import LogoLokalKita from "./LogoLokalKita.jsx";

export default function Footer() {
  return (
    <footer className="mt-16 bg-[#1d2430] text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <Link to="/" aria-label="Lokal Kita">
          <LogoLokalKita dark size="sm" />
        </Link>
        <p className="text-center text-sm text-slate-400">
          Discover Nearby, Support Local
        </p>
      </div>
    </footer>
  );
}
