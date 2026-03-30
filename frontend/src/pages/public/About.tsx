import React from 'react';

const About: React.FC = () => {
  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">About AMKA EduLink</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">We are bridging the gap between students, agents, and institutions</p>
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-gray-600 mb-6">To digitize student admissions and make education accessible to everyone through technology and transparency.</p>
            <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
            <p className="text-gray-600">To become India's most trusted admission platform connecting 10,000+ students annually with their dream colleges.</p>
          </div>
          <div className="bg-indigo-50 rounded-xl p-8">
            <div className="grid grid-cols-2 gap-6 text-center">
              <div><div className="text-3xl font-bold text-indigo-600">4+</div><div className="text-gray-600">Years</div></div>
              <div><div className="text-3xl font-bold text-indigo-600">50+</div><div className="text-gray-600">Colleges</div></div>
              <div><div className="text-3xl font-bold text-indigo-600">10k+</div><div className="text-gray-600">Students</div></div>
              <div><div className="text-3xl font-bold text-indigo-600">150+</div><div className="text-gray-600">Agents</div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
