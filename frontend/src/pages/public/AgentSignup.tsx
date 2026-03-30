import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, User, Phone, Briefcase, Lock, Loader2, ArrowLeft } from 'lucide-react';

const AgentSignup: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', company: '', password: '', confirmPassword: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) { alert('Passwords do not match'); return; }
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8000/api/auth/register-agent', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: formData.name, email: formData.email, phone: formData.phone, company: formData.company, password: formData.password })
      });
      if (response.ok) { alert('Registration successful! Please login.'); navigate('/login'); }
      else { alert('Registration failed'); }
    } catch (error) { alert('Registration failed'); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 py-12 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg">
        <button onClick={() => navigate('/')} className="flex items-center text-sm text-gray-500 hover:text-indigo-600"><ArrowLeft className="h-4 w-4 mr-1" /> Back</button>
        <div className="text-center mt-4 mb-8"><h2 className="text-2xl font-bold">Become an Agent</h2><p className="text-gray-600">Partner with us to help students</p></div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative"><User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" /><input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required className="w-full pl-10 pr-4 py-2 border rounded-lg" /></div>
          <div className="relative"><Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" /><input type="email" name="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required className="w-full pl-10 pr-4 py-2 border rounded-lg" /></div>
          <div className="relative"><Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" /><input type="tel" name="phone" placeholder="Phone" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full pl-10 pr-4 py-2 border rounded-lg" /></div>
          <div className="relative"><Briefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" /><input type="text" name="company" placeholder="Company Name" value={formData.company} onChange={(e) => setFormData({...formData, company: e.target.value})} className="w-full pl-10 pr-4 py-2 border rounded-lg" /></div>
          <div className="relative"><Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" /><input type="password" name="password" placeholder="Password" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} required className="w-full pl-10 pr-4 py-2 border rounded-lg" /></div>
          <div className="relative"><Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" /><input type="password" name="confirmPassword" placeholder="Confirm Password" value={formData.confirmPassword} onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} required className="w-full pl-10 pr-4 py-2 border rounded-lg" /></div>
          <button type="submit" disabled={loading} className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700">{loading ? <Loader2 className="animate-spin mx-auto" /> : 'Register'}</button>
        </form>
        <div className="mt-4 text-center"><Link to="/login" className="text-indigo-600">Already have an account? Login</Link></div>
      </div>
    </div>
  );
};

export default AgentSignup;
