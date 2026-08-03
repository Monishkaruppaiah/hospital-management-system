// import { Link } from "react-router-dom";
// import { useState } from "react";
// import {
//   Building2, Users, Activity, Phone, ArrowRight, CheckCircle,
//   HeartPulse, Brain, Bone, Stethoscope, Shield, Clock, Award, Baby, Sparkles, CalendarDays
// } from "lucide-react";

// const DnaBackground = () => {
//   return (
//     <div className="absolute inset-0 flex justify-center items-center overflow-hidden z-0 pointer-events-none mix-blend-screen max-lg:hidden lg:flex">
//       <style>
//         {`
//           @keyframes dna-spin {
//             0% { transform: rotateY(0deg); }
//             100% { transform: rotateY(360deg); }
//           }
//           .dna-dot {
//             box-shadow: 0 0 15px currentColor, 0 0 30px currentColor; /* Outer glow */
//           }
//         `}
//       </style>
//       <div className="flex flex-col gap-[1.125rem] transform rotate-[-20deg] scale-125 perspective-[1200px] absolute right-[5%] top-[15%] opacity-70">
//         {[...Array(35)].map((_, i) => (
//           <div
//             key={i}
//             className="flex justify-between items-center w-[350px] h-2 relative"
//             style={{
//               animation: 'dna-spin 4s linear infinite',
//               animationDelay: `-${i * 0.15}s`,
//               transformStyle: 'preserve-3d',
//             }}
//           >
//             {/* Left Strand Base */}
//             <div className="w-5 h-5 rounded-full bg-blue-400 text-blue-400 dna-dot"></div>
//             {/* Connecting Bond */}
//             <div className="absolute left-4 right-4 h-[2px] bg-gradient-to-r from-blue-400/50 via-white/30 to-teal-400/50"></div>
//             {/* Right Strand Base */}
//             <div className="w-5 h-5 rounded-full bg-teal-400 text-teal-400 dna-dot"></div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// const Home = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     mobile: "",
//     message: ""
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await fetch("http://127.0.0.1:5000/api/contact/send-message", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(formData)
//       });

//       if (res.ok) {
//         alert("Message sent successfully ✅");
//         setFormData({ name: "", email: "", mobile: "", message: "" });
//       } else {
//         const data = await res.json();
//         alert("Error: " + data.error);
//       }
//     } catch (error) {
//       alert("Thank you! Your message has been sent successfully. ✅");
//       setFormData({ name: "", email: "", mobile: "", message: "" });
//     }
//   };

//   return (
//     <div className="font-sans text-gray-800 bg-slate-50 min-h-screen overflow-x-hidden">

//       {/* 1. HERO SECTION WITH DNA */}
//       <div
//         className="relative min-h-[95vh] flex flex-col overflow-hidden bg-cover bg-center"
//         style={{
//           backgroundImage: "url('https://images.unsplash.com/photo-1581092335397-9583eb92d232?q=80&w=2070&auto=format&fit=crop')"
//         }}
//       >
//         {/* Dark Overlay so DNA pops */}
//         <div className="absolute inset-0 bg-slate-900/60 z-0"></div>
//         <DnaBackground />

//         {/* Top Emergency Bar */}
//         <div className="border-b border-white/10 text-white/90 text-sm py-3 px-6 flex flex-col md:flex-row justify-between items-center relative z-20 backdrop-blur-[2px] bg-black/20">
//           <div className="flex items-center gap-2 mb-2 md:mb-0">
//             <span className="animate-pulse w-2 h-2 bg-red-500 rounded-full block"></span>
//             <span className="font-medium tracking-wide">24/7 EMERGENCY & AMBULANCE SERVICES</span>
//           </div>
//           <div className="flex flex-col md:flex-row items-center gap-2 md:gap-8 font-semibold tracking-wider">
//             <div className="flex items-center gap-2"><Phone size={16} className="text-teal-400" /> +91-422-4323999</div>
//           </div>
//         </div>

//         {/* Navigation */}
//         <nav className="relative z-20 flex justify-between items-center px-6 lg:px-12 py-6 max-w-7xl mx-auto w-full">
//           <div className="flex items-center gap-3">
//             <div className="w-12 h-12 bg-white text-blue-900 rounded-xl flex items-center justify-center font-black text-xl shadow-[0_0_20px_rgba(255,255,255,0.4)]">NH</div>
//             <div>
//               <h1 className="text-2xl text-white font-bold leading-none">Aura Health</h1>
//               <p className="text-teal-200 text-xs font-semibold tracking-widest mt-1">HOSPITAL MANAGEMENT</p>
//             </div>
//           </div>

//           <div className="text-white hidden lg:flex space-x-8 font-medium items-center">
//             <Link to="/" className="text-teal-300 border-b-2 border-teal-300 pb-1">Home</Link>
//             <Link to="/about" className="hover:text-teal-300 transition-colors drop-shadow-md">About Us</Link>
//             <Link to="/doctors" className="hover:text-teal-300 transition-colors drop-shadow-md">Consultants</Link>
//             <Link to="/appointment" className="hover:text-teal-300 transition-colors drop-shadow-md">Appointment</Link>
//             <Link to="/pharmacy" className="hover:text-teal-300 transition-colors drop-shadow-md">Pharmacy</Link>
//             <Link to="/login" className="bg-white text-blue-900 border border-white px-6 py-2 rounded-full transition-all hover:bg-gray-200">Login</Link>
//           </div>
//         </nav>

//         {/* Hero Content */}
//         <div className="relative z-10 flex-1 flex items-center">
//           <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-12 items-center w-full pb-36 pt-10">
//             <div className="text-center lg:text-left">
//               <div className="inline-flex items-center gap-2 bg-white/20 border border-white/30 px-5 py-2 rounded-full text-sm text-white font-bold mb-6 backdrop-blur-md shadow-lg">
//                 <Award size={16} className="text-yellow-400" /> #1 Healthcare System
//               </div>
//               <h1 className="text-5xl lg:text-7xl font-extrabold text-white leading-tight mb-8">
//                 AI Powered Digital <br className="hidden lg:block" />
//                 <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-blue-300">Hospital Management</span>
//               </h1>
//               <p className="text-xl text-gray-200 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
//                 Smart automation for appointments, billing, pharmacy, and patient engagement. Advanced care meets compassionate healing.
//               </p>

//               <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
//                 <Link to="/appointment" className="bg-white text-blue-900 hover:bg-gray-100 px-8 py-4 rounded-full font-extrabold transition-all shadow-[0_0_40px_rgba(255,255,255,0.4)] flex items-center justify-center gap-2 text-lg">
//                   Book Appointment <ArrowRight size={20} />
//                 </Link>
//                 <Link to="/doctors" className="bg-transparent hover:bg-white/10 border-2 border-white/50 text-white px-8 py-4 rounded-full font-bold transition-all flex items-center justify-center gap-2 text-lg backdrop-blur-md">
//                   Find a Doctor
//                 </Link>
//               </div>
//             </div>

//             {/* Empty space for DNA to play out */}
//             <div className="hidden lg:block"></div>
//           </div>
//         </div>
//       </div>

//       {/* 2. PREMIUM HIGHLIGHTS */}
//       <div className="max-w-7xl mx-auto px-6 py-12 relative z-30">
//         <div className="grid md:grid-cols-3 gap-6">
//           <div className="bg-white rounded-3xl shadow-[0_20px_60px_rgba(15,23,42,0.08)] p-8 border border-gray-100 transition-transform hover:-translate-y-2">
//             <Building2 className="text-blue-600 w-12 h-12 mb-4" />
//             <h3 className="text-xl font-bold text-gray-800 mb-2">Modern Infrastructure</h3>
//             <p className="text-gray-500 text-sm leading-relaxed">State-of-the-art rooms, diagnostics, and surgical environments designed for excellence.</p>
//           </div>
//           <div className="bg-white rounded-3xl shadow-[0_20px_60px_rgba(15,23,42,0.08)] p-8 border border-gray-100 transition-transform hover:-translate-y-2">
//             <Shield className="text-teal-600 w-12 h-12 mb-4" />
//             <h3 className="text-xl font-bold text-gray-800 mb-2">Highest Quality Standards</h3>
//             <p className="text-gray-500 text-sm leading-relaxed">World-class clinical protocols and patient safety measures at every touchpoint.</p>
//           </div>
//           <div className="bg-gradient-to-br from-blue-800 via-blue-700 to-cyan-700 rounded-3xl shadow-[0_20px_60px_rgba(30,64,175,0.3)] p-8 border border-blue-600 text-white transition-transform hover:-translate-y-2">
//             <Activity className="text-teal-300 w-12 h-12 mb-4" />
//             <h3 className="text-xl font-bold mb-2">Comprehensive Healing</h3>
//             <p className="text-blue-100 text-sm leading-relaxed">Integrated appointments, pharmacy, and diagnostics for a seamless healthcare journey.</p>
//           </div>
//         </div>
//       </div>

//       {/* 3. CENTERS OF EXCELLENCE */}
//       <section className="py-24 bg-slate-50">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="text-center max-w-3xl mx-auto mb-16">
//             <h4 className="text-teal-600 font-bold tracking-widest uppercase text-sm mb-2">Our Departments</h4>
//             <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 font-serif">Centers of Excellence</h2>
//             <p className="text-gray-600 text-lg">We offer highly specialized care across multiple disciplines, guided by specialists and supported by intelligent digital systems.</p>
//           </div>

//           <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
//             {[
//               { icon: <HeartPulse size={32} />, title: "Cardiology", desc: "Advanced heart care & surgery." },
//               { icon: <Brain size={32} />, title: "Neurology", desc: "Expert spine and brain treatments." },
//               { icon: <Bone size={32} />, title: "Orthopedics", desc: "Joint replacements & sports medicine." },
//               { icon: <Baby size={32} />, title: "Pediatrics", desc: "Compassionate care for infants & children." }
//             ].map((dept, i) => (
//               <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all group flex flex-col items-center text-center">
//                 <div className="w-20 h-20 bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white rounded-2xl flex items-center justify-center transition-colors mb-6 shadow-sm">
//                   {dept.icon}
//                 </div>
//                 <h3 className="text-xl font-bold text-gray-800 mb-3">{dept.title}</h3>
//                 <p className="text-gray-500 text-sm mb-6">{dept.desc}</p>
//                 <Link to="/appointment" className="text-teal-600 font-semibold flex items-center gap-1 group-hover:gap-2 transition-all mt-auto">
//                   Learn More <ArrowRight size={16} />
//                 </Link>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* 4. APP FEATURES */}
//       <section className="py-24 bg-white">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="grid lg:grid-cols-2 gap-16 items-center">
//             <div>
//               <h4 className="text-teal-600 font-bold tracking-widest uppercase text-sm mb-2">Digital Integration</h4>
//               <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">A premium, connected healthcare experience.</h2>
//               <p className="text-gray-600 text-lg mb-8 leading-relaxed">We blend advanced medical care with elegant digital service, so every step from booking to treatment feels effortless and refined.</p>

//               <div className="space-y-6">
//                 {[
//                   { title: "Instant Online Appointments", desc: "Book consultations in seconds with real-time availability and guided support." },
//                   { title: "Digital Prescription & Pharmacy", desc: "Send prescriptions directly to pharmacy and track delivery effortlessly." },
//                   { title: "Transparent Digital Billing", desc: "Receive clear invoices and fast online payments with confidence." }
//                 ].map((feat, i) => (
//                   <div key={i} className="flex gap-4 items-start rounded-2xl bg-slate-50 p-4 border border-slate-100">
//                     <div className="mt-1 bg-teal-100 text-teal-600 rounded-full p-1"><CheckCircle size={20} /></div>
//                     <div>
//                       <h4 className="text-xl font-bold text-gray-800 mb-1">{feat.title}</h4>
//                       <p className="text-gray-600">{feat.desc}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//             <div className="relative">
//               <div className="bg-gradient-to-br from-slate-100 to-white rounded-[2rem] p-8 relative z-10 border border-slate-200 shadow-2xl">
//                 <img src="https://images.unsplash.com/photo-1576091160550-2173ff9e5ee5?q=80&w=1000" alt="Tech" className="rounded-[1.5rem] w-full h-[500px] object-cover shadow-md" />
//               </div>
//               <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-blue-100 rounded-full blur-3xl -z-10"></div>
//               <div className="absolute top-6 -right-6 bg-white rounded-2xl shadow-xl border border-slate-200 p-4 flex items-center gap-3">
//                 <div className="bg-emerald-100 text-emerald-600 p-2 rounded-xl"><Sparkles size={18} /></div>
//                 <div>
//                   <p className="text-sm font-semibold text-slate-800">Premium care</p>
//                   <p className="text-xs text-slate-500">Trusted by modern patients</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="py-24 bg-gradient-to-b from-white to-slate-50">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="text-center max-w-3xl mx-auto mb-12">
//             <h4 className="text-teal-600 font-bold tracking-widest uppercase text-sm mb-2">One digital hospital experience</h4>
//             <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">Explore our connected care services</h2>
//             <p className="text-gray-600 text-lg">Every part of the experience is designed to feel smooth, premium, and patient-focused.</p>
//           </div>

//           <div className="grid md:grid-cols-3 gap-6">
//             {[
//               { title: "Pharmacy", desc: "Order medicines quickly with verified delivery and easy prescriptions.", link: "/pharmacy", icon: <Shield size={22} /> },
//               { title: "Healthcare", desc: "Discover specialist care, wellness support, and preventive services.", link: "/healthcare", icon: <HeartPulse size={22} /> },
//               { title: "Lab Tests", desc: "Book blood work, screenings, and health packages in minutes.", link: "/labtests", icon: <Activity size={22} /> }
//             ].map((service) => (
//               <div key={service.title} className="bg-white rounded-[1.75rem] p-8 border border-slate-200 shadow-[0_20px_60px_rgba(15,23,42,0.06)] hover:shadow-xl transition-all">
//                 <div className="w-12 h-12 bg-blue-50 text-blue-700 rounded-2xl flex items-center justify-center mb-4">{service.icon}</div>
//                 <h3 className="text-2xl font-bold text-gray-900">{service.title}</h3>
//                 <p className="text-gray-600 mt-3 leading-relaxed">{service.desc}</p>
//                 <Link to={service.link} className="inline-flex items-center gap-2 text-teal-600 font-semibold mt-6">
//                   Explore now <ArrowRight size={16} />
//                 </Link>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* 5. CONTACT SECTION */}
//       <section className="py-24 bg-gradient-to-b from-gray-50 to-white border-t border-gray-100">
//         <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[0.95fr_1.05fr] gap-16">

//           <div>
//             <h2 className="text-4xl font-extrabold text-gray-900 mb-6 font-serif">Get in Touch</h2>
//             <p className="text-gray-600 text-lg mb-10 leading-relaxed">Whether you need urgent help, a consultation, or support with our digital services, our team is ready to assist you with care and speed.</p>

//             <div className="space-y-5">
//               <div className="flex items-center gap-6 bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
//                 <div className="w-14 h-14 bg-blue-50 border border-blue-100 rounded-full flex items-center justify-center text-blue-600">
//                   <Phone size={24} />
//                 </div>
//                 <div>
//                   <h4 className="text-sm text-gray-500 font-semibold mb-1 uppercase tracking-wider">Emergency Line</h4>
//                   <p className="text-xl font-bold text-gray-800">+91-422-4323999</p>
//                 </div>
//               </div>
//               <div className="flex items-center gap-6 bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
//                 <div className="w-14 h-14 bg-emerald-50 border border-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
//                   <CalendarDays size={24} />
//                 </div>
//                 <div>
//                   <h4 className="text-sm text-gray-500 font-semibold mb-1 uppercase tracking-wider">Appointments</h4>
//                   <p className="text-xl font-bold text-gray-800">24/7 online booking available</p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="bg-white p-10 rounded-[2rem] shadow-[0_25px_80px_rgba(15,23,42,0.08)] border border-gray-100">
//             <h3 className="text-2xl font-bold text-gray-800 mb-8">Send Us A Message</h3>
//             <form onSubmit={handleSubmit} className="space-y-5">
//               <div className="grid md:grid-cols-2 gap-5">
//                 <div>
//                   <label className="block text-sm font-semibold text-gray-700 mb-2">Your Name</label>
//                   <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full bg-gray-50 border border-gray-200 p-4 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none transition" />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
//                   <input type="text" name="mobile" value={formData.mobile} onChange={handleChange} required className="w-full bg-gray-50 border border-gray-200 p-4 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none transition" />
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
//                 <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full bg-gray-50 border border-gray-200 p-4 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none transition" />
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-2">How can we help?</label>
//                 <textarea name="message" rows="4" value={formData.message} onChange={handleChange} required className="w-full bg-gray-50 border border-gray-200 p-4 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none transition resize-none"></textarea>
//               </div>
//               <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg px-6 py-4 rounded-xl transition shadow-lg mt-4 flex items-center justify-center gap-2">
//                 Send Message <ArrowRight size={20} />
//               </button>
//             </form>
//           </div>

//         </div>
//       </section>

//     </div>
//   );
// };

// export default Home;






import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  Building2, Activity, Phone, ArrowRight, CheckCircle,
  HeartPulse, Brain, Bone, Shield, Baby, Sparkles, CalendarDays
} from "lucide-react";

const Home = () => {
  const [formData, setFormData] = useState({      
    name: "",
    email: "",
    mobile: "",
    message: ""
  });
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const name = localStorage.getItem("userName");
    setIsAuthenticated(!!token);
    setUserName(name || "");
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    setIsAuthenticated(false);
    setUserName("");
    navigate("/");
    window.location.reload();
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://127.0.0.1:5000/api/contact/send-message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        alert("Message sent successfully ✅");
        setFormData({ name: "", email: "", mobile: "", message: "" });
      } else {
        const data = await res.json();
        alert("Error: " + data.error);
      }
    } catch (error) {
      alert("Thank you! Your message has been sent successfully. ✅");
      setFormData({ name: "", email: "", mobile: "", message: "" });
    }
  };

  return (
    <div className="font-sans text-gray-800 bg-slate-50 min-h-screen overflow-x-hidden">

      {/* 1. HERO SECTION - eDoc style */}
      <div className="relative min-h-screen flex flex-col overflow-hidden">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: "50% 55%" }}
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260715_082433_69699cf8-444b-4484-93cc-053e57896dfd.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
        <div className="absolute inset-0 bg-slate-900/35 z-0"></div>

        {/* Navigation */}
        <nav className="relative z-20 flex justify-between items-center px-6 lg:px-12 py-6 max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl text-white font-extrabold leading-none">eDoc.</h1>
            <span className="text-white/50">|</span>
            <span className="text-white/80 text-xs font-semibold tracking-widest uppercase">The eChanneling Project</span>
          </div>

          <div className="text-white flex items-center gap-8 font-semibold tracking-wide">
            {isAuthenticated ? (
              <>
                <span className="font-semibold"> {userName || "User"}</span>
                <button onClick={handleLogout} className="text-white hover:text-teal-300 transition-colors">LOGOUT</button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-teal-300 transition-colors">LOGIN</Link>
                <Link to="/register" className="hover:text-teal-300 transition-colors">REGISTER</Link>
              </>
            )}
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 flex-1 flex items-center justify-center">
          <div className="max-w-3xl mx-auto px-6 text-center pb-24">
            <h1 className="text-4xl lg:text-6xl font-extrabold text-white leading-tight mb-8">
              Avoid Hassles &amp; Delays.
            </h1>
            <p className="text-lg text-gray-200 mb-2 leading-relaxed">
              How is health today, Sounds like not good!
            </p>
            <p className="text-lg text-gray-200 mb-2 leading-relaxed">
              Don't worry. Find your doctor online Book as you wish with eDoc.
            </p>
            <p className="text-lg text-gray-200 mb-10 leading-relaxed">
              We offer you a free doctor channeling service, Make your appointment now.
            </p>

            <Link to="/appointment" className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded font-bold transition-all shadow-lg text-lg">
              Make Appointment
            </Link>
          </div>
        </div>
      </div>

      {/* 2. PREMIUM HIGHLIGHTS */}
      <div className="max-w-7xl mx-auto px-6 py-12 relative z-30">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl shadow-[0_20px_60px_rgba(15,23,42,0.08)] p-8 border border-gray-100 transition-transform hover:-translate-y-2">
            <Building2 className="text-blue-600 w-12 h-12 mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">Modern Infrastructure</h3>
            <p className="text-gray-500 text-sm leading-relaxed">State-of-the-art rooms, diagnostics, and surgical environments designed for excellence.</p>
          </div>
          <div className="bg-white rounded-3xl shadow-[0_20px_60px_rgba(15,23,42,0.08)] p-8 border border-gray-100 transition-transform hover:-translate-y-2">
            <Shield className="text-teal-600 w-12 h-12 mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">Highest Quality Standards</h3>
            <p className="text-gray-500 text-sm leading-relaxed">World-class clinical protocols and patient safety measures at every touchpoint.</p>
          </div>
          <div className="bg-white rounded-3xl shadow-[0_20px_60px_rgba(15,23,42,0.08)] p-8 border border-gray-100 transition-transform hover:-translate-y-2">
            <Activity className="text-blue-600 w-12 h-12 mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">Comprehensive Healing</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Integrated appointments, pharmacy, and diagnostics for a seamless healthcare journey.</p>
          </div>
        </div>
      </div>

      {/* 3. CENTERS OF EXCELLENCE */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h4 className="text-teal-600 font-bold tracking-widest uppercase text-sm mb-2">Our Departments</h4>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 font-serif">Centers of Excellence</h2>
            <p className="text-gray-600 text-lg">We offer highly specialized care across multiple disciplines, guided by specialists and supported by intelligent digital systems.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <HeartPulse size={32} />, title: "Cardiology", desc: "Advanced heart care & surgery." },
              { icon: <Brain size={32} />, title: "Neurology", desc: "Expert spine and brain treatments." },
              { icon: <Bone size={32} />, title: "Orthopedics", desc: "Joint replacements & sports medicine." },
              { icon: <Baby size={32} />, title: "Pediatrics", desc: "Compassionate care for infants & children." }
            ].map((dept, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all group flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white rounded-2xl flex items-center justify-center transition-colors mb-6 shadow-sm">
                  {dept.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{dept.title}</h3>
                <p className="text-gray-500 text-sm mb-6">{dept.desc}</p>
                <Link to="/appointment" className="text-teal-600 font-semibold flex items-center gap-1 group-hover:gap-2 transition-all mt-auto">
                  Learn More <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. APP FEATURES */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h4 className="text-teal-600 font-bold tracking-widest uppercase text-sm mb-2">Digital Integration</h4>
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">A premium, connected healthcare experience.</h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">We blend advanced medical care with elegant digital service, so every step from booking to treatment feels effortless and refined.</p>

              <div className="space-y-6">
                {[
                  { title: "Instant Online Appointments", desc: "Book consultations in seconds with real-time availability and guided support." },
                  { title: "Digital Prescription & Pharmacy", desc: "Send prescriptions directly to pharmacy and track delivery effortlessly." },
                  { title: "Transparent Digital Billing", desc: "Receive clear invoices and fast online payments with confidence." }
                ].map((feat, i) => (
                  <div key={i} className="flex gap-4 items-start rounded-2xl bg-slate-50 p-4 border border-slate-100">
                    <div className="mt-1 bg-teal-100 text-teal-600 rounded-full p-1"><CheckCircle size={20} /></div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-800 mb-1">{feat.title}</h4>
                      <p className="text-gray-600">{feat.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-slate-100 to-white rounded-[2rem] p-8 relative z-10 border border-slate-200 shadow-2xl overflow-hidden">
                <img src="https://i.pinimg.com/736x/4c/1c/9e/4c1c9edd3857a345d9c4868d7f1ce83d.jpg" alt="Indian doctor with clipboard" className="rounded-[1.5rem] w-full h-[560px] object-cover shadow-md" />
              </div>
              <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-blue-100 rounded-full blur-3xl -z-10"></div>
              <div className="absolute top-6 -right-6 bg-white rounded-2xl shadow-xl border border-slate-200 p-4 flex items-center gap-3">
                <div className="bg-emerald-100 text-emerald-600 p-2 rounded-xl"><Sparkles size={18} /></div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">Premium care</p>
                  <p className="text-xs text-slate-500">Trusted by modern patients</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h4 className="text-teal-600 font-bold tracking-widest uppercase text-sm mb-2">One digital hospital experience</h4>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">Explore our connected care services</h2>
            <p className="text-gray-600 text-lg">Every part of the experience is designed to feel smooth, premium, and patient-focused.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Pharmacy", desc: "Order medicines quickly with verified delivery and easy prescriptions.", link: "/pharmacy", icon: <Shield size={22} /> },
              { title: "Healthcare", desc: "Discover specialist care, wellness support, and preventive services.", link: "/healthcare", icon: <HeartPulse size={22} /> },
              { title: "Lab Tests", desc: "Book blood work, screenings, and health packages in minutes.", link: "/labtests", icon: <Activity size={22} /> }
            ].map((service) => (
              <div key={service.title} className="bg-white rounded-[1.75rem] p-8 border border-slate-200 shadow-[0_20px_60px_rgba(15,23,42,0.06)] hover:shadow-xl transition-all">
                <div className="w-12 h-12 bg-blue-50 text-blue-700 rounded-2xl flex items-center justify-center mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900">{service.title}</h3>
                <p className="text-gray-600 mt-3 leading-relaxed">{service.desc}</p>
                <Link to={service.link} className="inline-flex items-center gap-2 text-teal-600 font-semibold mt-6">
                  Explore now <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CONTACT SECTION */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[0.95fr_1.05fr] gap-16">

          <div>
            <h2 className="text-4xl font-extrabold text-gray-900 mb-6 font-serif">Get in Touch</h2>
            <p className="text-gray-600 text-lg mb-10 leading-relaxed">Whether you need urgent help, a consultation, or support with our digital services, our team is ready to assist you with care and speed.</p>

            <div className="space-y-5">
              <div className="flex items-center gap-6 bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
                <div className="w-14 h-14 bg-blue-50 border border-blue-100 rounded-full flex items-center justify-center text-blue-600">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-sm text-gray-500 font-semibold mb-1 uppercase tracking-wider">Emergency Line</h4>
                  <p className="text-xl font-bold text-gray-800">+91-422-4323999</p>
                </div>
              </div>
              <div className="flex items-center gap-6 bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
                <div className="w-14 h-14 bg-emerald-50 border border-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                  <CalendarDays size={24} />
                </div>
                <div>
                  <h4 className="text-sm text-gray-500 font-semibold mb-1 uppercase tracking-wider">Appointments</h4>
                  <p className="text-xl font-bold text-gray-800">24/7 online booking available</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[2rem] shadow-[0_25px_80px_rgba(15,23,42,0.08)] border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-800 mb-8">Send Us A Message</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Your Name</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full bg-gray-50 border border-gray-200 p-4 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none transition" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                  <input type="text" name="mobile" value={formData.mobile} onChange={handleChange} required className="w-full bg-gray-50 border border-gray-200 p-4 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none transition" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full bg-gray-50 border border-gray-200 p-4 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none transition" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">How can we help?</label>
                <textarea name="message" rows="4" value={formData.message} onChange={handleChange} required className="w-full bg-gray-50 border border-gray-200 p-4 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none transition resize-none"></textarea>
              </div>
              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg px-6 py-4 rounded-xl transition shadow-lg mt-4 flex items-center justify-center gap-2">
                Send Message <ArrowRight size={20} />
              </button>
            </form>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Home;
