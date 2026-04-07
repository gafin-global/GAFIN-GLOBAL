import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Award, Zap, Star, ShieldCheck, Clock, PlayCircle } from 'lucide-react';

const courses = [
  {
    category: "Free Courses",
    description: "Essential foundations for every young innovator.",
    items: [
      { title: "Ideation 101", duration: "2 hours", lessons: 5, icon: Zap },
      { title: "Market Research Basics", duration: "3 hours", lessons: 8, icon: BookOpen },
      { title: "Pitching for Beginners", duration: "1.5 hours", lessons: 4, icon: PlayCircle },
    ]
  },
  {
    category: "Premium Courses",
    description: "Advanced masterclasses for scaling and investment readiness.",
    items: [
      { title: "Advanced Business Strategy", duration: "10 hours", lessons: 24, icon: Star },
      { title: "Financial Modeling for Startups", duration: "8 hours", lessons: 18, icon: ShieldCheck },
      { title: "Global Market Entry", duration: "12 hours", lessons: 30, icon: Award },
    ]
  }
];

export default function Academy() {
  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 px-6 bg-maroon-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-block bg-gold-500 text-maroon-900 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest mb-6">
              Coming Soon
            </span>
            <h1 className="text-5xl md:text-6xl font-black mb-6 leading-tight">
              GAFIN <span className="text-gold-400">Academy</span>
            </h1>
            <p className="text-xl text-maroon-100 max-w-2xl leading-relaxed">
              The ultimate learning platform for the next generation of global innovators. Master the skills needed to build, launch, and scale impactful solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Coming Soon Overlay Content */}
      <section className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Course List (Preview) */}
            <div className="space-y-12 opacity-40 pointer-events-none grayscale">
              {courses.map((group, i) => (
                <div key={i}>
                  <h2 className="text-3xl font-bold text-maroon-900 mb-2">{group.category}</h2>
                  <p className="text-gray-600 mb-8">{group.description}</p>
                  <div className="grid gap-4">
                    {group.items.map((course, j) => (
                      <div key={j} className="flex items-center gap-6 p-6 rounded-3xl border border-gray-100 bg-gray-50">
                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-maroon-800 shadow-sm">
                          <course.icon size={24} />
                        </div>
                        <div className="flex-grow">
                          <h4 className="font-bold text-maroon-900">{course.title}</h4>
                          <div className="flex gap-4 mt-1 text-xs text-gray-500">
                            <span className="flex items-center gap-1"><Clock size={12} /> {course.duration}</span>
                            <span className="flex items-center gap-1"><BookOpen size={12} /> {course.lessons} Lessons</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Coming Soon Card */}
            <div className="lg:sticky lg:top-32">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-maroon-800 p-12 rounded-[3rem] text-white shadow-2xl relative overflow-hidden"
              >
                <div className="absolute -top-12 -right-12 w-48 h-48 bg-gold-500/20 rounded-full blur-3xl" />
                <div className="relative z-10">
                  <h3 className="text-3xl font-bold mb-6">Launching Soon!</h3>
                  <p className="text-maroon-100 mb-8 leading-relaxed">
                    We are currently curating the best content from global experts to provide you with a world-class learning experience. 
                  </p>
                  <div className="space-y-4 mb-10">
                    {[
                      "Interactive Video Lessons",
                      "Downloadable Resources & Templates",
                      "Direct Access to Mentors",
                      "Certification upon Completion"
                    ].map((feature, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-5 h-5 bg-gold-500 rounded-full flex items-center justify-center text-maroon-900">
                          <Zap size={12} fill="currentColor" />
                        </div>
                        <span className="text-sm font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="space-y-4">
                    <p className="text-sm font-bold text-gold-400 uppercase tracking-widest">Get Notified</p>
                    <div className="flex gap-2">
                      <input 
                        type="email" 
                        placeholder="your@email.com" 
                        className="flex-grow bg-maroon-700 border border-maroon-600 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-gold-500 transition-all"
                      />
                      <button className="bg-gold-500 text-maroon-900 px-6 py-3 rounded-xl font-bold text-sm hover:bg-gold-400 transition-all active:scale-95">
                        Join Waitlist
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold text-maroon-900 mb-4">Why GAFIN Academy?</h2>
          <p className="text-gray-600">Bridging the gap between theory and real-world impact.</p>
        </div>
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            { title: "Expert Led", desc: "Courses designed by successful entrepreneurs and industry veterans." },
            { title: "Practical Focus", desc: "No fluff. Just actionable strategies to build your innovation." },
            { title: "Global Network", desc: "Connect with fellow learners and potential partners worldwide." }
          ].map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 text-center">
              <h4 className="text-xl font-bold text-maroon-900 mb-3">{item.title}</h4>
              <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
