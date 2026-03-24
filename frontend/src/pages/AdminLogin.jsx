
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/api";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await API.post("/api/auth/login", { password });

      localStorage.setItem("token", res.data.token);

      toast.success("Login successful 🎉");
      navigate("/admin");

    } catch (err) {
      toast.error("Invalid password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row overflow-x-hidden">

      {/*  LEFT PANEL (same as LeadForm) */}
      <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-indigo-600 to-blue-500 text-white flex-col justify-center px-12 relative">
        <h1 className="text-4xl font-bold mb-4">
          Welcome Back 👋
        </h1>

        <p className="text-lg opacity-90 max-w-md">
          Access your admin dashboard to manage leads, track performance,
          and streamline your workflow.
        </p>

        <div className="mt-10 space-y-2 text-sm opacity-80">
          <p>✔ Manage Leads</p>
          <p>✔ Track Conversions</p>
          <p>✔ Real-time Updates</p>
        </div>

        <div className="absolute inset-0 bg-black opacity-10"></div>
      </div>

      {/*  RIGHT PANEL */}
      <div className="w-full md:w-1/2 flex items-center justify-center bg-gray-50 px-4 py-10 relative">

        {/*  Back to Lead Form (Desktop) */}
        <div className="hidden md:block absolute top-6 right-6">
          <Link
            to="/"
            className="text-sm font-medium text-gray-700 hover:text-black transition"
          >
            ← Back to Form
          </Link>
        </div>

        {/*  Login Card */}
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 sm:p-8 space-y-5 border border-gray-100"
        >

          {/* Back Link (Mobile) */}
          <div className="flex justify-end md:hidden">
            <Link
              to="/"
              className="text-sm text-indigo-600 font-medium"
            >
              ← Back
            </Link>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
              Admin Login
            </h2>
            <p className="text-sm text-gray-500">
              Enter your password to continue
            </p>
          </div>

          {/*  Password Input */}
          <div>
            <label className="text-sm text-gray-600">Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1 border p-2.5 rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
              required
            />
          </div>

          {/*  Button */}
          <button
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-2.5 rounded-lg font-semibold hover:bg-indigo-700 transition disabled:bg-gray-400"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="text-xs text-gray-400 text-center">
            Authorized access only
          </p>
        </form>
      </div>
    </div>
  );
}