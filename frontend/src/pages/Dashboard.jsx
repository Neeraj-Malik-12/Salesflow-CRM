import { useEffect, useState } from "react";
import { Users, Building2, TrendingUp } from "lucide-react";
import AddLeadModal from "../components/AddLeadModal";
import { getLeads, createLead } from "../services/leadService";

function Dashboard() {
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    loadLeads();
  }, []);

  const loadLeads = async () => {
    try {
      const response = await getLeads();
      setLeads(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleAddLead = async (lead) => {
    try {
      await createLead(lead);

      loadLeads();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Navbar */}
      <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">Mini CRM</h1>

        <div className="font-medium">Neeraj Malik</div>
      </nav>

      <div className="p-8">
        <h2 className="text-3xl font-bold mb-6">Dashboard</h2>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500">Total Leads</p>
                <h3 className="text-3xl font-bold">12</h3>
              </div>
              <Users size={36} />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500">Companies</p>
                <h3 className="text-3xl font-bold">8</h3>
              </div>
              <Building2 size={36} />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500">Conversion Rate</p>
                <h3 className="text-3xl font-bold">32%</h3>
              </div>
              <TrendingUp size={36} />
            </div>
          </div>
        </div>

        <AddLeadModal onAdd={handleAddLead} />

        {/* Leads Table Section */}
        <div className="bg-white mt-8 rounded-xl shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold">Recent Leads</h3>

            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
              Add Lead
            </button>
          </div>

          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3">Name</th>
                <th className="text-left py-3">Email</th>
                <th className="text-left py-3">Company</th>
                <th className="text-left pl-6">Status</th>
              </tr>
            </thead>

            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id} className="border-b">
                  <td className="py-3">{lead.name}</td>

                  <td>{lead.email}</td>

                  <td>{lead.company}</td>

                  <td>
                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded">
                      {lead.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
