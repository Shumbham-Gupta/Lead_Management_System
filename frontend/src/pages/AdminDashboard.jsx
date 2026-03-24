import { useEffect, useState } from "react";
import API from "../api/api";
import toast from "react-hot-toast";
import Select from "react-select";

export default function AdminDashboard() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [course, setCourse] = useState(null);

  const total = leads.length;
  const newLeads = leads.filter(l => l.status === "new").length;
  const contacted = leads.filter(l => l.status === "contacted").length;

  const courseOptions = [
    { value: "", label: "All Courses" },
    { value: "MERN", label: "MERN" },
    { value: "Java", label: "Java" },
    { value: "Python", label: "Python" },
  ];

  const fetchLeads = async () => {
    try {
      setLoading(true);

      let query = `/api/leads?`;
      if (search) query += `search=${search}&`;
      if (course?.value) query += `course=${course.value}`;

      const res = await API.get(query);
      setLeads(res.data);

    } catch {
      toast.error("Failed to fetch leads");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delay = setTimeout(fetchLeads, 400);
    return () => clearTimeout(delay);
  }, [search, course]);

  const updateStatus = async (id) => {
    try {
      await API.put(`/api/leads/${id}`, { status: "contacted" });
      toast.success("Marked as contacted");
      fetchLeads();
    } catch {
      toast.error("Update failed");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen flex bg-gray-100">

      {/* Sidebar */}
      <div className="hidden md:flex w-64 bg-linear-to-b from-indigo-600 to-blue-500 text-white flex-col p-6">
        <h2 className="text-2xl font-bold mb-8">CRM Panel</h2>

        <nav className="space-y-3 text-sm">
          <p className="opacity-80">Dashboard</p>
          <p className="opacity-50">Analytics (Coming Soon)</p>
        </nav>
      </div>

      {/* Main */}
      <div className="flex-1 p-4 sm:p-6 lg:p-8">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
            Leads Dashboard
          </h1>

          {/* Global Logout Button */}
          <button
            onClick={logout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm sm:text-base font-medium hover:bg-red-600 transition shadow-sm"
          >
            Logout
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
          <StatCard title="Total Leads" value={total} />
          <StatCard title="New Leads" value={newLeads} />
          <StatCard title="Contacted" value={contacted} />
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <input
            type="text"
            placeholder="Search leads..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border px-4 py-3 rounded-lg text-sm focus:ring-2 focus:ring-indigo-400"
          />

          <div className="w-full sm:w-60">
            <Select
              options={courseOptions}
              value={course}
              onChange={setCourse}
              placeholder="Filter course"
            />
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">

          {loading ? (
            <Skeleton />
          ) : leads.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-base">

                <thead className="bg-gray-100 text-gray-700">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold">Name</th>
                    <th className="px-6 py-4 text-left font-semibold">Email</th>
                    <th className="px-6 py-4 text-left font-semibold">Course</th>
                    <th className="px-6 py-4 text-left font-semibold">Status</th>
                    <th className="px-6 py-4 text-left font-semibold">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y">
                  {leads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-gray-50 transition">

                      <td className="px-6 py-4 font-medium text-gray-800">
                        {lead.name}
                      </td>

                      <td className="px-6 py-4 text-gray-600 truncate max-w-[220px]">
                        {lead.email}
                      </td>

                      <td className="px-6 py-4">
                        <span className="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-sm font-medium">
                          {lead.course}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 text-sm rounded-full font-medium ${
                            lead.status === "new"
                              ? "bg-red-100 text-red-600"
                              : "bg-green-100 text-green-600"
                          }`}
                        >
                          {lead.status}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        {lead.status === "new" ? (
                          <button
                            onClick={() => updateStatus(lead.id)}
                            className="bg-indigo-600 text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-indigo-700 transition"
                          >
                            Mark Contacted
                          </button>
                        ) : (
                          <span className="text-green-600 text-sm font-medium">
                            ✓ Done
                          </span>
                        )}
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* Stat Card */
function StatCard({ title, value }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">
      <p className="text-sm text-gray-500">{title}</p>
      <h3 className="text-3xl font-bold text-indigo-600 mt-2">
        {value}
      </h3>
    </div>
  );
}

/* Skeleton */
function Skeleton() {
  return (
    <div className="p-6 space-y-4 animate-pulse">
      <div className="h-5 bg-gray-300 rounded w-1/2"></div>
      <div className="h-5 bg-gray-300 rounded w-2/3"></div>
      <div className="h-5 bg-gray-300 rounded w-full"></div>
    </div>
  );
}

/* Empty */
function EmptyState() {
  return (
    <div className="p-10 text-center text-gray-500 text-lg">
      No leads found 🚫
    </div>
  );
}