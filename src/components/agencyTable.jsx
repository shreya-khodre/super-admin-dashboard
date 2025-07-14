const AgencyTable = ({ agencies }) => {
  return (
    <div className="bg-[#1F2937] rounded overflow-hidden mt-6">
      <table className="w-full text-left text-sm">
        <thead className="bg-[#374151] text-gray-400">
          <tr>
            <th className="p-3">ID</th>
            <th className="p-3">NAME</th>
            <th className="p-3">USERS</th>
            <th className="p-3">COINS</th>
            <th className="p-3">PROFIT</th>
            <th className="p-3">STATUS</th>
            <th className="p-3">ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {agencies.map((agency, idx) => (
            <tr key={idx} className="border-t border-gray-700 hover:bg-[#2C3A4B]">
              <td className="p-3">{agency.id}</td>
              <td className="p-3">{agency.name}</td>
              <td className="p-3">{agency.users}</td>
              <td className="p-3">{agency.coins}</td>
              <td className="p-3">{agency.profit}</td>
              <td className="p-3">
                <span className={`text-sm px-2 py-1 rounded ${agency.status === 'Active' ? 'bg-green-600' : 'bg-red-600'}`}>
                  {agency.status}
                </span>
              </td>
              <td className="p-3">
                <button className="text-blue-400 hover:underline">View</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AgencyTable;
