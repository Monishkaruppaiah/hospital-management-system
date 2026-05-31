import { Shield, Users, Activity, Award, CheckCircle, HeartPulse } from "lucide-react";
import { Link } from "react-router-dom";

function About() {
  const stats = [
    { id: 1, title: "Expert Doctors", value: "150+", icon: <Users size={32} className="text-teal-400" /> },
    { id: 2, title: "Happy Patients", value: "50k+", icon: <HeartPulse size={32} className="text-red-400" /> },
    { id: 3, title: "Years Experience", value: "25+", icon: <Award size={32} className="text-yellow-400" /> },
    { id: 4, title: "Awards Won", value: "40+", icon: <Shield size={32} className="text-blue-400" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20">
      {/* HEADER & HERO */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-teal-800 pb-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-teal-300 opacity-10 rounded-full blur-3xl"></div>
        </div>

        {/* Navigation */}
        <nav className="relative z-20 flex justify-between items-center px-12 py-6 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white text-blue-900 rounded-xl flex items-center justify-center font-black text-xl shadow-lg">NH</div>
            <div>
              <h1 className="text-2xl text-white font-bold leading-none">Namakkal Hospital</h1>
              <p className="text-teal-200 text-xs font-semibold tracking-widest mt-1">PREMIUM CARE</p>
            </div>
          </div>

          <div className="text-white hidden md:flex space-x-8 font-medium items-center">
            <Link to="/" className="hover:text-teal-300 transition-colors">Home</Link>
            <Link to="/about" className="text-teal-300 border-b-2 border-teal-300 pb-1">About Us</Link>
            <Link to="/doctors" className="hover:text-teal-300 transition-colors">Consultants</Link>
            <Link to="/departments" className="hover:text-teal-300 transition-colors">Departments</Link>
            <Link to="/login" className="bg-white/10 hover:bg-white/20 border border-white/20 px-5 py-2 rounded-full transition-all">Login</Link>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 text-center mt-12 px-6 max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">Our Story & Mission</h2>
          <p className="text-blue-100 text-lg md:text-xl leading-relaxed">
            Leading the way in medical excellence. Discover who we are and why thousands trust us with their health every day.
          </p>
        </div>
      </div>

      {/* STATS OVERLAP SECTION */}
      <div className="max-w-6xl mx-auto -mt-16 relative z-20 px-6">
        <div className="bg-white rounded-3xl shadow-xl shadow-blue-900/5 p-8 border border-gray-100">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat) => (
              <div key={stat.id} className="flex flex-col items-center">
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-4 shadow-sm border border-gray-100">
                  {stat.icon}
                </div>
                <h3 className="text-3xl font-extrabold text-blue-900 mb-1">{stat.value}</h3>
                <p className="text-gray-500 font-medium">{stat.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ABOUT CONTENT */}
      <div className="max-w-6xl mx-auto px-6 mt-20">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
            <h3 className="text-3xl font-bold text-gray-800 mb-6">Committed to Outstanding Patient Care</h3>
            <p>
              Founded over two decades ago, Namakkal Hospital has remained steadfast in its mission to provide world-class medical facilities. We believe that top-tier healthcare is a fundamental right, and our commitment to making that a reality drives everything we do.
            </p>
            <p>
              We integrate continuous technological advancement, clinical expertise, and compassion. Today, our multidisciplinary team handles thousands of cases, specializing in everything from preventative care to highly complex, specialized surgeries.
            </p>
            
            <div className="pt-6 grid sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="text-teal-500 w-6 h-6" />
                <span className="font-semibold text-gray-700">24/7 Emergency</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="text-teal-500 w-6 h-6" />
                <span className="font-semibold text-gray-700">Advanced Technology</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="text-teal-500 w-6 h-6" />
                <span className="font-semibold text-gray-700">Specialized Surgery</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="text-teal-500 w-6 h-6" />
                <span className="font-semibold text-gray-700">Global Standards</span>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Hospital Facility" 
              className="rounded-3xl shadow-2xl object-cover h-[500px] w-full"
            />
            <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-2xl shadow-xl flex items-center gap-6 max-w-sm border border-gray-100 hidden sm:flex">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                <Activity className="text-blue-600 w-8 h-8" />
              </div>
              <div>
                <h4 className="font-bold text-gray-800 text-lg">Health & Wellness</h4>
                <p className="text-sm text-gray-500">Your life, our priority.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default About;
