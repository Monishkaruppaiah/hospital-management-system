import { ArrowRight, Baby, Brain, Bone, HeartPulse, ShieldCheck, Sparkles, Stethoscope } from "lucide-react";
import { Link } from "react-router-dom";

const healthcare = [
  { name: "Women’s Health", icon: <HeartPulse className="w-6 h-6" />, offer: "Priority care", link: "/appointment" },
  { name: "Pediatric Care", icon: <Baby className="w-6 h-6" />, offer: "Gentle treatment", link: "/appointment" },
  { name: "Neurology", icon: <Brain className="w-6 h-6" />, offer: "Advanced diagnosis", link: "/appointment" },
  { name: "Orthopedics", icon: <Bone className="w-6 h-6" />, offer: "Joint support", link: "/appointment" },
  { name: "Cardiology", icon: <HeartPulse className="w-6 h-6" />, offer: "Heart wellness", link: "/appointment" },
  { name: "General Medicine", icon: <Stethoscope className="w-6 h-6" />, offer: "Full checkups", link: "/appointment" }
];

const Healthcare = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <section className="bg-gradient-to-br from-sky-950 via-blue-800 to-cyan-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
          <div className="grid lg:grid-cols-[1fr_0.9fr] gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold mb-5">
                <Sparkles className="w-4 h-4" /> Specialized healthcare services
              </div>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                Care that is accessible, preventive, and personalized.
              </h1>
              <p className="mt-5 text-lg text-sky-100 max-w-2xl">
                Explore trusted wellness and specialist support through Aura Hospital’s connected care network.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/appointment" className="bg-white text-blue-800 px-6 py-3 rounded-full font-semibold hover:bg-slate-100 transition">
                  Book an appointment
                </Link>
                <Link to="/labtests" className="border border-white/60 px-6 py-3 rounded-full font-semibold hover:bg-white/10 transition">
                  Explore lab tests
                </Link>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-white/20 p-3 rounded-2xl"><ShieldCheck className="w-6 h-6" /></div>
                <div>
                  <p className="text-sm text-sky-100">Why patients choose us</p>
                  <h2 className="font-semibold text-lg">Compassionate professionals and modern facilities</h2>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  "Same-day doctor guidance",
                  "Preventive health packages",
                  "Integrated pharmacy and diagnostics"
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 bg-white/10 rounded-2xl p-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-cyan-300"></div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-600 font-semibold">Care categories</p>
            <h2 className="text-3xl font-bold text-slate-900">Browse our healthcare specialties</h2>
          </div>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {healthcare.map((item, index) => (
            <div key={index} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-lg transition">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-cyan-50 text-cyan-700 rounded-2xl flex items-center justify-center">{item.icon}</div>
                <span className="text-sm font-semibold text-emerald-600">{item.offer}</span>
              </div>
              <h3 className="text-xl font-semibold">{item.name}</h3>
              <p className="text-slate-600 mt-3">Expert support designed to make everyday care easier and more proactive.</p>
              <Link to={item.link} className="mt-5 inline-flex items-center gap-2 text-blue-700 font-semibold hover:text-blue-900 transition">
                Learn more <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 md:p-10">
          <div className="grid lg:grid-cols-[1fr_0.95fr] gap-8 items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-emerald-600 font-semibold">Integrated care</p>
              <h3 className="text-3xl font-bold mt-2">One hospital experience for consultation, diagnostics, and recovery.</h3>
              <p className="text-slate-600 mt-4">From preventive screenings to specialist treatment, patients can move between services without losing momentum or clarity.</p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-blue-100 text-blue-700 p-2 rounded-xl"><Stethoscope className="w-5 h-5" /></div>
                <div>
                  <p className="font-semibold">Connected support</p>
                  <p className="text-sm text-slate-600">Care plans follow you from booking to follow-up.</p>
                </div>
              </div>
              <Link to="/pharmacy" className="inline-flex items-center gap-2 text-blue-700 font-semibold">
                Visit pharmacy <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Healthcare;