import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-12">Contact Us</h1>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-sm text-center">
            <Phone className="h-10 w-10 text-indigo-600 mx-auto mb-4" />
            <h3 className="font-bold mb-2">Phone</h3>
            <p className="text-gray-600">+91 98765 43210</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm text-center">
            <Mail className="h-10 w-10 text-indigo-600 mx-auto mb-4" />
            <h3 className="font-bold mb-2">Email</h3>
            <p className="text-gray-600">support@amkaedulink.com</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm text-center">
            <MapPin className="h-10 w-10 text-indigo-600 mx-auto mb-4" />
            <h3 className="font-bold mb-2">Office</h3>
            <p className="text-gray-600">Mumbai, India</p>
          </div>
        </div>
        <div className="mt-12 bg-white rounded-xl shadow-sm p-8 max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">Send us a message</h2>
          {submitted && <div className="bg-green-100 text-green-700 p-3 rounded-lg mb-4">Thank you! Your message has been sent.</div>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <input type="text" placeholder="Your Name" className="w-full px-4 py-2 border rounded-lg" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
            <input type="email" placeholder="Your Email" className="w-full px-4 py-2 border rounded-lg" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
            <input type="text" placeholder="Subject" className="w-full px-4 py-2 border rounded-lg" value={formData.subject} onChange={(e) => setFormData({...formData, subject: e.target.value})} required />
            <textarea rows={4} placeholder="Message" className="w-full px-4 py-2 border rounded-lg" value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} required />
            <button type="submit" className="flex items-center justify-center w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700"><Send className="h-4 w-4 mr-2" /> Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
