import { useState, useEffect } from "react";
import {
  Search,
  ArrowUpDown,
  ChevronUp,
  ChevronDown,
  MapPin,
  Building2,
  Mail,
  RefreshCw,
  AlertTriangle,
  X,
  Filter
} from "lucide-react";

interface User {
  id: number;
  name: string;
  email: string;
  address: {
    city: string;
  };
  company: {
    name: string;
  };
}

function TopProducts() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Filter and Sort states
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedCity, setSelectedCity] = useState<string>("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc" | "none">("none");

  // Fetch users from API
  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/users");
      if (!response.ok) {
        throw new Error(`Failed to fetch: ${response.status} ${response.statusText}`);
      }
      const data = await response.json();
      setUsers(data);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred while fetching users.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const cities = Array.from(new Set(users.map((user) => user.address.city))).sort();

  const handleResetFilters = () => {
    setSearchTerm("");
    setSelectedCity("");
    setSortOrder("none");
  };

  const filteredUsers = users
    .filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCity = selectedCity === "" || user.address.city === selectedCity;

      return matchesSearch && matchesCity;
    })
    .sort((a, b) => {
      if (sortOrder === "none") return 0;
      const nameA = a.name.toLowerCase();
      const nameB = b.name.toLowerCase();

      if (sortOrder === "asc") {
        return nameA.localeCompare(nameB);
      } else {
        return nameB.localeCompare(nameA);
      }
    });

  const handleToggleSort = () => {
    if (sortOrder === "none") {
      setSortOrder("asc");
    } else if (sortOrder === "asc") {
      setSortOrder("desc");
    } else {
      setSortOrder("none");
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 pt-0 shadow-sm border border-gray-100/50 min-h-[400px] max-h-[400px] overflow-auto relative">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-0 mb-6 sticky top-0 bg-white pt-6 pb-4">
        <h2 className="font-bold text-gray-800 text-md">Top Product</h2>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Search Bar */}
          <div className="flex items-center gap-2 bg-gray-50 border border-gray-100 rounded-xl px-3 py-1.5 focus-within:bg-white focus-within:border-indigo-200 transition sm:w-32">
            <Search size={14} className="text-gray-400 shrink-0" />
            <input
              type="text"
              className="text-xs text-gray-700 outline-none bg-transparent w-full placeholder-gray-400"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button onClick={() => setSearchTerm("")} className="text-gray-400 hover:text-gray-600">
                <X size={12} />
              </button>
            )}
          </div>

          {/* City Filter */}
          <div className="flex items-center gap-1.5 bg-gray-50 border border-gray-100 rounded-xl px-3 py-1.5 focus-within:bg-white focus-within:border-indigo-200 transition">
            <Filter size={12} className="text-gray-400 shrink-0" />
            <select
              className="text-xs text-gray-600 outline-none bg-transparent border-none pr-2 cursor-pointer font-medium"
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
            >
              <option value="">All Cities</option>
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 text-gray-400 text-xs font-semibold">
                <th className="pb-3 w-1/4">Name</th>
                <th className="pb-3 w-1/4">Email</th>
                <th className="pb-3 w-1/4">Company</th>
                <th className="pb-3 w-1/4">City</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4].map((i) => (
                <tr key={i} className="border-b border-gray-50 animate-pulse">
                  <td className="py-4 flex items-center gap-3">
                    <div className="w-8 h-8 bg-gray-100 rounded-full shrink-0" />
                    <div className="h-3.5 bg-gray-100 rounded-md w-28" />
                  </td>
                  <td className="py-4">
                    <div className="h-3 bg-gray-100 rounded-md w-36" />
                  </td>
                  <td className="py-4">
                    <div className="h-3 bg-gray-100 rounded-md w-24" />
                  </td>
                  <td className="py-4">
                    <div className="h-3 bg-gray-100 rounded-md w-20" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="bg-red-50/50 border border-red-100 rounded-2xl p-6 text-center my-4 max-w-md mx-auto">
          <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-3">
            <AlertTriangle className="text-red-500" size={20} />
          </div>
          <h3 className="font-bold text-red-800 text-sm">Failed to Load Partners</h3>
          <p className="text-xs text-red-600/80 mt-1 mb-4 leading-relaxed">{error}</p>
          <button
            onClick={fetchUsers}
            className="inline-flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-4 py-2 rounded-full transition shadow-sm shadow-red-100"
          >
            <RefreshCw size={12} className="animate-spin-slow" />
            Try Again
          </button>
        </div>
      )}

      {/* Table Data */}
      {!loading && !error && (
        <div className="overflow-x-auto">
          {filteredUsers.length === 0 ? (
            <div className="text-center py-10">
              <div className="text-gray-300 mb-2">🔍</div>
              <p className="text-sm font-semibold text-gray-500">No matching partners found</p>
              <p className="text-xs text-gray-400 mt-1">Try adjusting your search criteria or filters</p>
              <button
                onClick={handleResetFilters}
                className="mt-3 text-xs bg-indigo-50 text-indigo-600 hover:bg-indigo-100 font-semibold px-3 py-1.5 rounded-full transition"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-gray-100 text-gray-400 text-[11px] uppercase tracking-wider font-semibold">
                  <th className="pb-3 cursor-pointer select-none hover:text-gray-700 transition" onClick={handleToggleSort}>
                    <div className="flex items-center gap-1">
                      <span>Name</span>
                      {sortOrder === "asc" && <ChevronUp size={12} className="text-indigo-500" />}
                      {sortOrder === "desc" && <ChevronDown size={12} className="text-indigo-500" />}
                      {sortOrder === "none" && <ArrowUpDown size={10} className="text-gray-300" />}
                    </div>
                  </th>
                  <th className="pb-3">Email</th>
                  <th className="pb-3">Company Name</th>
                  <th className="pb-3">City</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-gray-50/50 transition-colors group"
                  >
                    <td className="py-3.5 pr-4 flex items-center gap-3">
                      <div>
                        <span className="font-semibold text-xs text-gray-800 leading-tight group-hover:text-indigo-600 transition-colors block">
                          {user.name}
                        </span>
                        <span className="text-[10px] text-gray-400 font-medium">Partner #{100 + user.id}</span>
                      </div>
                    </td>

                    {/* Email */}
                    <td className="py-3.5 pr-4 text-xs text-gray-600 font-medium">
                      <div className="flex items-center gap-1.5">
                        <Mail size={12} className="text-gray-300" />
                        <span>{user.email}</span>
                      </div>
                    </td>

                    {/* Company */}
                    <td className="py-3.5 pr-4 text-xs text-gray-700 font-semibold">
                      <div className="flex items-center gap-1.5">
                        <Building2 size={12} className="text-gray-400" />
                        <span className="bg-gray-100 text-gray-600 text-[10px] font-bold px-2 py-0.5 rounded-full inline-block">
                          {user.company.name}
                        </span>
                      </div>
                    </td>

                    {/* City */}
                    <td className="py-3.5 text-xs text-gray-600 font-medium">
                      <div className="flex items-center gap-1.5">
                        <MapPin size={12} className="text-orange-400" />
                        <span>{user.address.city}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}

export default TopProducts;