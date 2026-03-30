import React, { useEffect, useState } from 'react';
import { agentService } from '../../services/agent.service';
import { studentService } from '../../services/student.service';

const AgentDashboard: React.FC = () => {
  const [stats, setStats] = useState<any>(null);
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const [statsData, studentsData] = await Promise.all([agentService.getStats(), studentService.getAll()]);
      setStats(statsData);
      setStudents(studentsData);
    } catch (err) { console.error(err); } finally { setLoading(false); }
  };

  if (loading) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Agent Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow"><p className="text-gray-500">Total Leads</p><p className="text-2xl font-bold">{stats?.total_leads || 0}</p></div>
        <div className="bg-white p-6 rounded-lg shadow"><p className="text-gray-500">Conversions</p><p className="text-2xl font-bold">{stats?.conversions || 0}</p></div>
        <div className="bg-white p-6 rounded-lg shadow"><p className="text-gray-500">Pending Commissions</p><p className="text-2xl font-bold">₹{(stats?.pending_commissions || 0).toLocaleString()}</p></div>
        <div className="bg-white p-6 rounded-lg shadow"><p className="text-gray-500">Total Earnings</p><p className="text-2xl font-bold">₹{(stats?.total_earnings || 0).toLocaleString()}</p></div>
      </div>
      <div className="bg-white rounded-lg shadow"><h2 className="text-lg font-semibold p-4 border-b">My Students</h2><table className="w-full"><thead className="bg-gray-50"><tr><th className="px-6 py-3 text-left">Name</th><th className="px-6 py-3 text-left">Course</th><th className="px-6 py-3 text-left">Status</th><th className="px-6 py-3 text-left">Date</th></tr></thead><tbody>{students.map(s => (<tr key={s.id}><td className="px-6 py-4">{s.name}</td><td className="px-6 py-4">{s.course}</td><td className="px-6 py-4">{s.status}</td><td className="px-6 py-4">{new Date(s.application_date).toLocaleDateString()}</td></tr>))}</tbody></table></div>
    </div>
  );
};

export default AgentDashboard;
