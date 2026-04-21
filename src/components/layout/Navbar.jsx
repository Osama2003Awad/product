import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const handleLogout = () => {
    navigate("/");
  };

  return ( 
    <nav className="bg-slate-900 border-b border-white/10 px-6 py-4 flex items-center justify-between text-white">

      <div className="text-xl font-bold tracking-wide">
        products
      </div>

      <div className="flex items-center gap-6 text-sm">
        <Link to="/landing" className="hover:text-indigo-400 transition">
          Home
        </Link>


        <Link to="/about" className="hover:text-indigo-400 transition">
          About
        </Link>

        <Link to="/contact" className="hover:text-indigo-400 transition">
          Contact
        </Link>

        <button onClick={handleLogout}
          className="bg-indigo-600 hover:bg-indigo-700 px-3 py-1 rounded-md transition">
          Logout
        </button>
      </div>
    </nav>
  );
}