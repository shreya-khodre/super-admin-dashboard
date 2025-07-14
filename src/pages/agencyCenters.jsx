
import agenciesData from '../data/agencies';
import Header from '../components/header';
import { useEffect, useState } from 'react';

const AgencyCenters = () => {
  const [agencies, setAgencies] = useState([]);
  const [search, setSearch] = useState('');
  const [filterBy, setFilterBy] = useState('name');
  const [stats, setStats] = useState({ all: 0, active: 0, inactive: 0 });

  useEffect(() => {
    setAgencies(agenciesData);
    const active = agenciesData.filter(a => a.status === 'Active').length;
    const inactive = agenciesData.length - active;
    setStats({ all: agenciesData.length, active, inactive });
  }, []);

  const filtered = agencies.filter((a) => {
    const keyword = search.toLowerCase();
    if (filterBy === 'name') return a.name.toLowerCase().includes(keyword);
    if (filterBy === 'email') return a.email.toLowerCase().includes(keyword);
    if (filterBy === 'id') return a.id.toLowerCase().includes(keyword);
    if (filterBy === 'status') return a.status.toLowerCase().includes(keyword);
    return true;
  });

  return (
    <div className="bg-[#0f172a] min-h-screen text-white">

      {/* 🔹 Insert Header at the top */}
      <Header />

      <div className="p-6">
        {/* Header Title and Search Filter */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6 gap-4">
          <div>
            <h1 className="text-xl font-semibold">
              Hello Super <span className="text-blue-500">Admin</span>
            </h1>
            <p className="text-sm text-gray-400">Welcome to your control center</p>
          </div>

        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-[#1F2937] px-4 py-12 shadow-sm border-gray-600">
            <p className="text-sm text-gray-400 mb-1 text-center font-bold">All Agency</p>
            <h2 className="text-2xl font-bold text-white text-center">{stats.all}</h2>
          </div>
          <div className="bg-[#1F2937] px-4 py-12 shadow-sm border-gray-600">
            <p className="text-sm text-gray-400 mb-1 text-center font-bold">Active</p>
            <h2 className="text-2xl font-bold text-white text-center">{stats.active}</h2>
          </div>
          <div className="bg-[#1F2937] px-4 py-12 shadow-sm border-gray-700">
            <p className="text-sm text-gray-400 mb-1 text-center font-bold">Inactive</p>
            <h2 className="text-2xl font-bold text-white text-center">{stats.inactive}</h2>
          </div>
        </div>

        {/* Center Search */}
        <div className=" text-bold">
          <p className="bg-[#1F2937] p-3">
            <input
              type="text"
              placeholder="Search Agency"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded bg-transparent text-white placeholder-gray-500 font-bold"
            />
          </p>
        </div>



        <div className="overflow-x-auto rounded">
          <table className="w-full text-sm text-left border-separate border-spacing-y-3">
            <thead>
              <tr className="text-gray-400 text-xs uppercase tracking-wider">
                <th className="px-4 py-2 rounded-l-lg">ID</th>
                <th className="px-4 py-2">NAME</th>
                <th className="px-4 py-2">USERS</th>
                <th className="px-4 py-2">COINS</th>
                <th className="px-4 py-2">PROFIT</th>
                <th className="px-4 py-2">STATUS</th>
                <th className="px-4 py-2">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((agency, idx) => (

                <tr key={idx} className="border-t bg-[#1C2533] hover:bg-[#1C2533] font-bold text-xs gap-4 text-gray-400  ">

                  <td className="px-4 py-3">{agency.id}</td>
                  <td className="px-4 py-3">{agency.name}</td>
                  <td className="px-4 py-3">{agency.users}</td>
                  <td className="px-4 py-3">{agency.coins}</td>
                  <td className="px-4 py-3">{agency.profit}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-xs px-3 py-1 font-medium ${agency.status === "Active"
                          ? "bg-green-600 text-white"
                          : "bg-red-600 text-white"
                        }`}
                    >
                      {agency.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 rounded-r-lg">
                    <button className="text-blue-400 hover:underline text-sm">
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default AgencyCenters;
