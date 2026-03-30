import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { studentService } from '../../services/student.service';

const ApplicationForm: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', course: '', qualification: '', passingYear: '', percentage: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await studentService.create({ ...formData, passing_year: parseInt(formData.passingYear), percentage: parseFloat(formData.percentage) });
      alert('Application submitted!');
      navigate('/student/dashboard');
    } catch (err) { alert('Failed to submit'); }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">New Application</h1>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow space-y-4">
        <input type="text" placeholder="Full Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required className="w-full border rounded p-2" />
        <input type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required className="w-full border rounded p-2" />
        <input type="tel" placeholder="Phone" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full border rounded p-2" />
        <input type="text" placeholder="Course" value={formData.course} onChange={(e) => setFormData({...formData, course: e.target.value})} required className="w-full border rounded p-2" />
        <input type="text" placeholder="Qualification" value={formData.qualification} onChange={(e) => setFormData({...formData, qualification: e.target.value})} className="w-full border rounded p-2" />
        <input type="number" placeholder="Passing Year" value={formData.passingYear} onChange={(e) => setFormData({...formData, passingYear: e.target.value})} className="w-full border rounded p-2" />
        <input type="number" placeholder="Percentage" step="0.01" value={formData.percentage} onChange={(e) => setFormData({...formData, percentage: e.target.value})} className="w-full border rounded p-2" />
        <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded-lg">Submit Application</button>
      </form>
    </div>
  );
};

export default ApplicationForm;
