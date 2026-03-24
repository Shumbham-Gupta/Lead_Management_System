import { useState } from "react";
import toast from "react-hot-toast";
import API from "../api/api";
import { Link } from "react-router-dom";
import Select from "react-select";

export default function LeadForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    college: "",
    year: ""
  });

  const [loading, setLoading] = useState(false);

  // React Select Options
  const courseOptions = [
    { value: "MERN", label: "MERN" },
    { value: "Java", label: "Java" },
    { value: "Python", label: "Python" },
    { value: "AI", label: "AI" },
    { value: "Data Science", label: "Data Science" },
    { value: "Cloud Computing", label: "Cloud Computing" },
    { value: "Cybersecurity", label: "Cybersecurity" },
  ];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await API.post("/api/leads", form);
      toast.success("Enrollment successful 🎉");

      setForm({
        name: "",
        email: "",
        phone: "",
        course: "",
        college: "",
        year: ""
      });

    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row overflow-x-hidden">

      {/* 🔵 LEFT PANEL */}
      <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-indigo-600 to-blue-500 text-white flex-col justify-center px-12 relative">
        <h1 className="text-4xl font-bold mb-4">
          Grow Your Career 🚀
        </h1>

        <p className="text-lg opacity-90 max-w-md">
          Join our professional courses and take your skills to the next level.
        </p>

        <div className="mt-10 space-y-2 text-sm opacity-80">
          <p>✔ MERN Stack Development</p>
          <p>✔ Java Backend</p>
          <p>✔ Python + AI</p>
        </div>

        <div className="absolute inset-0 bg-black opacity-10"></div>
      </div>

      {/*  RIGHT PANEL */}
      <div className="w-full md:w-1/2 flex items-center justify-center bg-gray-50 px-4 py-10 relative">

        {/* Admin Login (Desktop) */}
        <div className="hidden md:block absolute top-6 right-6">
          <Link
            to="/login"
            className="text-sm font-medium text-gray-700 hover:text-black transition"
          >
            Admin Login →
          </Link>
        </div>

        {/*  FORM */}
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 sm:p-8 space-y-5 border border-gray-100"
        >

          {/*  Mobile Login */}
          <div className="flex justify-end md:hidden">
            <Link
              to="/login"
              className="text-sm text-indigo-600 font-medium"
            >
              Admin Login →
            </Link>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
              Enroll Now
            </h2>
            <p className="text-sm text-gray-500">
              Fill your details to get started
            </p>
          </div>

          {/* Inputs */}
          <div className="space-y-4">

            <Input label="Full Name" name="name" value={form.name} onChange={handleChange} />
            <Input label="Email" name="email" value={form.email} onChange={handleChange} />
            <Input label="Phone" name="phone" value={form.phone} onChange={handleChange} />

            {/*  React Select Dropdown */}
            <div>
              <label className="text-sm text-gray-600">Course</label>

              <Select
                options={courseOptions}
                value={courseOptions.find(opt => opt.value === form.course)}
                onChange={(selected) =>
                  setForm({ ...form, course: selected.value })
                }
                placeholder="Select course"
                className="mt-1 text-sm"
                menuPortalTarget={document.body}
                styles={{
                  menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                  control: (base) => ({
                    ...base,
                    borderRadius: "8px",
                    borderColor: "#d1d5db",
                    padding: "2px",
                    boxShadow: "none",
                    "&:hover": { borderColor: "#6366f1" },
                  }),
                }}
              />
            </div>

            <Input label="College" name="college" value={form.college} onChange={handleChange} />
            <Input label="Year" name="year" value={form.year} onChange={handleChange} />

          </div>

          {/* Button */}
          <button
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-2.5 rounded-lg font-semibold hover:bg-indigo-700 transition disabled:bg-gray-400"
          >
            {loading ? "Submitting..." : "Submit Application"}
          </button>

          <p className="text-xs text-gray-400 text-center">
            We’ll contact you within 24 hours
          </p>
        </form>
      </div>
    </div>
  );
}

/* Input Component */
function Input({ label, ...props }) {
  return (
    <div>
      <label className="text-sm text-gray-600">{label}</label>
      <input
        {...props}
        className="w-full mt-1 border p-2.5 rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
        required
      />
    </div>
  );
}