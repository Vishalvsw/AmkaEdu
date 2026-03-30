import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getLead, createLead, updateLead } from '../services/leads';
import { getUsers } from '../services/users';
const LeadForm: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;
  const [formData, setFormData] = useState({ name: '', phone: '', course_interest: '', budget: '', source: '', status: 'New', assigned_to: '' });
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => { fetchUsers(); if (isEditing) fetchLead(); }, []);
  const fetchUsers = async () => { try { const data = await getUsers(); setUsers(data); } catch (err) { console.error(err); } };
  const fetchLead = async () => { try { const data = await getLead(parseInt(id!)); setFormData({ name: data.name, phone: data.phone, course_interest: data.course_interest || '', budget: data.budget?.toString() || '', source: data.source || '', status: data.status, assigned_to: data.assigned_to?.toString() || '' }); } catch (err) { console.error(err); } };
  const handleChange = (e: any) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true);
    try {
      const payload = { ...formData, budget: formData.budget ? parseFloat(formData.budget) : undefined, assigned_to: formData.assigned_to ? parseInt(formData.assigned_to) : undefined };
      if (isEditing) await updateLead(parseInt(id!), payload);
      else await createLead(payload);
      navigate('/leads');
    } catch (err) { console.error(err); } finally { setLoading(false); }
  };
  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">{isEditing ? 'Edit Lead' : 'Add Lead'}</h1>
      <form onSubmit={handleSubmit} className="bg-white shadow rounded p-6">
        <div className="mb-4"><label className="block text-gray-700 mb-2">Name *</label><input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full border border-gray-300 rounded px-3 py-2" /></div>
        <div className="mb-4"><label className="block text-gray-700 mb-2">Phone *</label><input type="text" name="phone" value={formData.phone} onChange={handleChange} required className="w-full border border-gray-300 rounded px-3 py-2" /></div>
        <div className="mb-4"><label className="block text-gray-700 mb-2">Course Interest</label><input type="text" name="course_interest" value={formData.course_interest} onChange={handleChange} className="w-full border border-gray-300 rounded px-3 py-2" /></div>
        <div className="mb-4"><label className="block text-gray-700 mb-2">Budget (₹)</label><input type="number" name="budget" value={formData.budget} onChange={handleChange} className="w-full border border-gray-300 rounded px-3 py-2" /></div>
        <div className="mb-4"><label className="block text-gray-700 mb-2">Source</label><input type="text" name="source" value={formData.source} onChange={handleChange} className="w-full border border-gray-300 rounded px-3 py-2" /></div>
        <div className="mb-4"><label className="block text-gray-700 mb-2">Status</label><select name="status" value={formData.status} onChange={handleChange} className="w-full border border-gray-300 rounded px-3 py-2"><option value="New">New</option><option value="Contacted">Contacted</option><option value="Interested">Interested</option><option value="Visit Scheduled">Visit Scheduled</option><option value="Admitted">Admitted</option><option value="Rejected">Rejected</option></select></div>
        <div className="mb-4"><label className="block text-gray-700 mb-2">Assign to Counselor</label><select name="assigned_to" value={formData.assigned_to} onChange={handleChange} className="w-full border border-gray-300 rounded px-3 py-2"><option value="">-- Select --</option>{users.map((u) => (<option key={u.id} value={u.id}>{u.name}</option>))}</select></div>
        <div className="flex justify-end"><button type="submit" disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50">{loading ? 'Saving...' : 'Save'}</button></div>
      </form>
    </div>
  );
};
export default LeadForm;
