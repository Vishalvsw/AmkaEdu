import React, { useEffect, useState } from 'react';

const DashboardSimple: React.FC = () => {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('access_token');
        console.log('Token:', token ? 'YES' : 'NO');
        
        const response = await fetch('http://localhost:8000/api/dashboard/stats', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        
        const data = await response.json();
        console.log('Dashboard data:', data);
        setStats(data);
      } catch (err) {
        console.error('Error:', err);
        setError('Failed to load');
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  if (loading) return <div className="p-8 text-center">Loading dashboard...</div>;
  if (error) return <div className="p-8 text-center text-red-500">{error}</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Dashboard (Working!)</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow border">
          <div className="text-gray-500 text-sm">Total Students</div>
          <div className="text-3xl font-bold mt-2">{stats?.total_students || 0}</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow border">
          <div className="text-gray-500 text-sm">Pending Admissions</div>
          <div className="text-3xl font-bold mt-2">{stats?.pending_admissions || 0}</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow border">
          <div className="text-gray-500 text-sm">Active Agents</div>
          <div className="text-3xl font-bold mt-2">{stats?.total_agents || 0}</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow border">
          <div className="text-gray-500 text-sm">Total Revenue</div>
          <div className="text-3xl font-bold mt-2">₹{(stats?.total_revenue || 0).toLocaleString()}</div>
        </div>
      </div>
      
      <div className="bg-gray-100 p-4 rounded">
        <p className="font-mono text-sm">Raw API Data:</p>
        <pre className="mt-2 text-xs">{JSON.stringify(stats, null, 2)}</pre>
      </div>
    </div>
  );
};

export default DashboardSimple;
