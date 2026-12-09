
import { useEffect, useState } from "react";
import { Search, RefreshCw, Users, UserRound } from "lucide-react";
import API from "../../api/axios";

export default function AdminCustomers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/admin/users");

      setCustomers(
        Array.isArray(response.data)
          ? response.data
          : response.data.users || []
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Customers load nahi ho paye."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const filteredCustomers = customers.filter((customer) => {
    const query = search.toLowerCase();

    return (
      customer.name?.toLowerCase().includes(query) ||
      customer.email?.toLowerCase().includes(query)
    );
  });

  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString("en-IN");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Customers Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            View and manage registered customers.
          </p>
        </div>

        <button
          onClick={fetchCustomers}
          className="flex items-center justify-center gap-2 rounded-xl border bg-white px-5 py-3 hover:bg-gray-50"
        >
          <RefreshCw size={18} />
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-orange-50 p-3 text-orange-500">
              <Users size={22} />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Customers</p>
              <h2 className="text-2xl font-bold">{customers.length}</h2>
            </div>
          </div>
        </div>

        <div className="rounded-xl border bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-50 p-3 text-blue-500">
              <UserRound size={22} />
            </div>
            <div>
              <p className="text-sm text-gray-500">Filtered Results</p>
              <h2 className="text-2xl font-bold">
                {filteredCustomers.length}
              </h2>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-xl border bg-white p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-3 text-gray-400"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or email..."
            className="w-full rounded-lg border py-2.5 pl-10 pr-3 outline-none focus:border-orange-500"
          />
        </div>
      </div>

      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      <div className="overflow-hidden rounded-xl border bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="p-4">Customer</th>
                <th className="p-4">Email</th>
                <th className="p-4">Role</th>
                <th className="p-4">Joined Date</th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.map((customer) => (
                <tr key={customer._id} className="border-t">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-50 font-semibold text-orange-600">
                        {customer.name?.charAt(0)?.toUpperCase() || "U"}
                      </div>
                      <span className="font-semibold text-gray-800">
                        {customer.name || "Unknown"}
                      </span>
                    </div>
                  </td>

                  <td className="p-4 text-gray-600">
                    {customer.email || "-"}
                  </td>

                  <td className="p-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      customer.role === "admin"
                        ? "bg-purple-100 text-purple-700"
                        : "bg-green-100 text-green-700"
                    }`}>
                      {customer.role || "user"}
                    </span>
                  </td>

                  <td className="p-4 text-gray-600">
                    {formatDate(customer.createdAt)}
                  </td>
                </tr>
              ))}

              {!loading && filteredCustomers.length === 0 && (
                <tr>
                  <td colSpan="4" className="p-12 text-center text-gray-400">
                    No customers found.
                  </td>
                </tr>
              )}

              {loading && (
                <tr>
                  <td colSpan="4" className="p-12 text-center text-gray-400">
                    Loading customers...
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}