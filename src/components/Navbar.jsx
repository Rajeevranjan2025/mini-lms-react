import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center shadow">
      <Link to="/" className="text-xl font-bold">
        MiniLMS
      </Link>
      <span className="text-sm opacity-90">
        Learn. Track. Improve.
      </span>
    </nav>
  );
}
