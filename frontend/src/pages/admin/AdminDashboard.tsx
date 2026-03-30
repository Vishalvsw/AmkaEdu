import React, { useEffect, useState } from 'react';
import { Users, FileText, DollarSign, Clock, Download, RefreshCw, TrendingUp } from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState({
    total_students: 0,
    pending_admissions: 0,
    total_agents: 0,
    total_revenue: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('access_token');
      const response = await fetch('http://localhost:8000/api/dashboard/stats', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (response.ok) {
        const data = await response.json();
        setStats({
          total_students: data.total_students || 0,
          pending_admissions: data.pending_admissions || 0,
          total_agents: data.total_agents || 0,
          total_revenue: data.total_revenue || 0
        });
      } else {
        setError('Failed to load data');
      }
    } catch (err) {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500">Welcome back! Here's what's happening today.</p>
        </div>
        <button onClick={fetchData} className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50">
          <RefreshCw className="h-4 w-4" /> Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl border shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">Total Students</p>
              <p className="text-2xl font-bold mt-1">{stats.total_students}</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg"><Users className="h-6 w-6 text-blue-600" /></div>
          </div>
          <div className="mt-4 text-sm text-green-600">+12% vs last month</div>
        </div>

        <div className="bg-white p-6 rounded-xl border shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">Pending Admissions</p>
              <p className="text-2xl font-bold mt-1">{stats.pending_admissions}</p>
            </div>
            <div className="p-3 bg-yellow-50 rounded-lg"><Clock className="h-6 w-6 text-yellow-600" /></div>
          </div>
          <div className="mt-4 text-sm text-orange-600">Awaiting review</div>
        </div>

        <div className="bg-white p-6 rounded-xl border shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">Active Agents</p>
              <p className="text-2xl font-bold mt-1">{stats.total_agents}</p>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg"><Users className="h-6 w-6 text-purple-600" /></div>
          </div>
          <div className="mt-4 text-sm text-gray-500">Partnered with us</div>
        </div>

        <div className="bg-white p-6 rounded-xl border shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">Total Revenue</p>
              <p className="text-2xl font-bold mt-1">₹{stats.total_revenue.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg"><DollarSign className="h-6 w-6 text-green-600" /></div>
          </div>
          <div className="mt-4 text-sm text-green-600">+15% vs last month</div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
