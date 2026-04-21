import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/landing");
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950">

      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 animate-pulse opacity-90"></div>

      <div className="absolute w-[500px] h-[500px] bg-indigo-600/30 rounded-full blur-[120px] top-[-150px] left-[-150px]"></div>
      <div className="absolute w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] bottom-[-150px] right-[-150px]"></div>

      <div className="relative z-10 w-full max-w-md p-8 rounded-3xl backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl text-white">

        <h2 className="text-3xl font-semibold text-center mb-6 tracking-wide">
          Welcome Back
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block text-sm mb-1 text-white/70">
              Email
            </label>
            <input type="email" required
              placeholder="Enter your email"
              className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"/>
          </div>

          <div>
            <label className="block text-sm mb-1 text-white/70">
              Password
            </label>
            <input type="password" required
              placeholder="Enter your password"
              className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"/>
          </div>

          <button type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 py-2 rounded-lg font-semibold transition-all duration-300 hover:scale-105">
            Login
          </button>

        </form>

        <p className="text-center text-sm mt-6 text-white/60">
          Don’t have an account?{" "}
          <Link to="/signup" className="underline hover:text-white">
            Sign Up
          </Link>
        </p>

      </div>
    </div>
  );
}