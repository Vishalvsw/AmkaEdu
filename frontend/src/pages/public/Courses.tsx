import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Users, IndianRupee, ArrowRight } from 'lucide-react';

const Courses: React.FC = () => {
  const courses = [
    { id: 1, title: 'B.Sc. Nursing', college: 'City Medical Institute', duration: '4 Years', seats: 60, fees: 500000, code: 'NUR-101' },
    { id: 2, title: 'MBA', college: 'Global School of Business', duration: '2 Years', seats: 120, fees: 800000, code: 'MBA-201' },
    { id: 3, title: 'Computer Science', college: 'Tech Valley University', duration: '4 Years', seats: 90, fees: 600000, code: 'CSE-301' },
  ];

  return (
    <div className="bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-12">Explore Our Courses</h1>
        <div className="grid md:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div key={course.id} className="bg-white rounded-xl shadow-sm border overflow-hidden hover:shadow-md transition">
              <div className="p-6">
                <p className="text-sm text-indigo-600 font-medium">{course.college}</p>
                <h3 className="text-xl font-bold mt-1">{course.title}</h3>
                <p className="text-xs text-gray-500 mt-1">{course.code}</p>
                <div className="flex items-center gap-4 mt-4 text-gray-500 text-sm">
                  <div className="flex items-center"><Clock className="h-4 w-4 mr-1" />{course.duration}</div>
                  <div className="flex items-center"><Users className="h-4 w-4 mr-1" />{course.seats} Seats</div>
                </div>
                <div className="mt-6 pt-4 border-t flex justify-between items-center">
                  <div><p className="text-xs text-gray-500">Total Fees</p><p className="text-lg font-bold">₹{(course.fees / 100000).toFixed(1)} Lakhs</p></div>
                  <Link to="/login" className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Apply <ArrowRight className="ml-1 h-4 w-4" /></Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Courses;
