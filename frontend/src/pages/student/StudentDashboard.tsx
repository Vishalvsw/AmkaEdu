import React, { useEffect, useState } from 'react';
import { studentService } from '../../services/student.service';
import { Link } from 'react-router-dom';

const StudentDashboard: React.FC = () => {
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try { const data = await studentService.getAll(); setApplications(data); } catch (err) { console.error(err); } finally { setLoading(false); }
  };

  if (loading) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">My Dashboard</h1>
        <Link to="/student/apply" className="px-4 py-2 bg-indigo-600 text-white rounded-lg">New Application</Link>
      </div>
      <div className="bg-white rounded-lg shadow">
        <h2 className="text-lg font-semibold p-4 border-b">My Applications</h2>
        {applications.length === 0 ? (<div className="p-8 text-center text-gray-500">No applications found</div>) : (
          <table className="w-full"><thead className="bg-gray-50"><tr><th className="px-6 py-3 text-left">Course</th><th className="px-6 py-3 text-left">Status</th><th className="px-6 py-3 text-left">Date</th></tr></thead>
          <tbody>{applications.map(app => (<tr key={app.id}><td className="px-6 py-4">{app.course}</td><td className="px-6 py-4">{app.status}</td><td className="px-6 py-4">{new Date(app.application_date).toLocaleDateString()}</td></tr>))}</tbody></table>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;
