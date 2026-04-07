import React from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, Users, Lightbulb, Globe, TrendingUp, 
  Target, Award, ShieldCheck, Briefcase, GraduationCap,
  CheckCircle2, AlertCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-32 pb-20 px-6 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,_var(--tw-gradient-stops))] from-maroon-50/40 via-transparent to-transparent" />
          <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_70%,_var(--tw-gradient-stops))] from-gold-50/30 via-transparent to-transparent" />
        </div>
        
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-16 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 space-y-12"
          >
            <div className="space-y-6">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-4"
              >
                <span className="h-px w-12 bg-maroon-800" />
                <span className="text-maroon-800 font-bold tracking-[0.3em] uppercase text-[10px] sm:text-xs">
                  Global Innovation Network
                </span>
              </motion.div>
              
              <h1 className="text-5xl md:text-7xl xl:text-8xl font-black text-maroon-900 leading-[0.95] tracking-tight">
                Empowering <br />
                <span className="text-maroon-600">Innovators</span> <br />
                Across Borders
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed max-w-xl border-l-4 border-maroon-100 pl-8 py-2">
                GAFIN is a premier global accelerator dedicated to bridging the gap between visionary ideas and sustainable global impact for young leaders aged 18–32.
              </p>
            </div>

            <div className="flex flex-wrap gap-6 pt-4">
              <a 
                href="https://form.jotform.com/260956269527066" 
                target="_blank"
                rel="noopener noreferrer"
                className="bg-maroon-800 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-maroon-700 transition-all flex items-center gap-3 shadow-2xl shadow-maroon-900/30 active:scale-95 group"
              >
                Apply as Innovator 
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <Link 
                to="/advisors" 
                className="bg-white border-2 border-gray-100 text-maroon-900 px-10 py-5 rounded-2xl font-bold text-lg hover:border-maroon-800 transition-all active:scale-95 shadow-sm"
              >
                Become an Advisor
              </Link>
            </div>

            <div className="pt-12 flex flex-col sm:flex-row sm:items-center gap-8">
              <div className="space-y-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block">Supported by</span>
                <div className="flex flex-wrap items-center gap-8 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-maroon-800 rounded-lg flex items-center justify-center text-white font-bold text-[10px]">MIIC</div>
                    <span className="text-xs font-bold text-maroon-900 leading-tight">Makerere Innovation &<br/>Incubation Centre</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gold-500 rounded-lg flex items-center justify-center text-maroon-900 font-bold text-[10px]">WSA</div>
                    <span className="text-xs font-bold text-maroon-900 leading-tight">World Summit<br/>Awards</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <motion.div 
                  whileHover={{ scale: 1.05, rotate: -2 }}
                  className="rounded-3xl overflow-hidden shadow-2xl aspect-[3/4] cursor-pointer"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=600" 
                    alt="Diverse Students" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
                <motion.div 
                  whileHover={{ y: -10, backgroundColor: "#800000", color: "#ffffff" }}
                  className="bg-gold-500 p-8 rounded-3xl text-maroon-900 shadow-xl transition-colors duration-300"
                >
                  <p className="text-4xl font-black">30+</p>
                  <p className="text-[10px] uppercase font-bold tracking-widest opacity-80">Countries Represented</p>
                </motion.div>
              </div>
              <div className="space-y-4">
                <motion.div 
                  whileHover={{ y: -10, backgroundColor: "#EAB308", color: "#800000" }}
                  className="bg-maroon-800 p-8 rounded-3xl text-white shadow-xl transition-colors duration-300"
                >
                  <p className="text-4xl font-black">100%</p>
                  <p className="text-[10px] uppercase font-bold tracking-widest opacity-80">Impact Driven</p>
                </motion.div>
                <motion.div 
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  className="rounded-3xl overflow-hidden shadow-2xl aspect-[3/4] cursor-pointer"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=600" 
                    alt="Global Collaboration" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </div>
            </div>
            
            {/* Abstract Shapes */}
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-maroon-100/50 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-gold-100/50 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeIn}>
            <h2 className="text-4xl font-bold text-maroon-900 mb-6">The Challenge</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Many young innovators have powerful ideas but lack the essential support systems to bring them to life. The journey from concept to reality is filled with obstacles.
            </p>
            <ul className="space-y-4">
              {[
                "Limited access to experienced mentors",
                "Lack of clear funding pathways",
                "Weak professional networks",
                "Significant skills gaps in business & tech",
                "Difficulty scaling solutions beyond local markets"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <AlertCircle className="text-maroon-600 mt-1 shrink-0" size={20} />
                  <span className="text-gray-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div 
            {...fadeIn}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4 mt-8">
              <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=500" className="rounded-2xl shadow-lg" alt="Team" referrerPolicy="no-referrer" />
              <div className="bg-maroon-800 p-8 rounded-2xl text-white">
                <p className="text-3xl font-bold">119th</p>
                <p className="text-xs uppercase tracking-widest opacity-80">Uganda's Global Innovation Rank (2022)</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-gold-500 p-8 rounded-2xl text-maroon-900">
                <p className="text-3xl font-bold">70%</p>
                <p className="text-xs uppercase tracking-widest opacity-80">Failed innovations due to lack of expertise</p>
              </div>
              <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=500" className="rounded-2xl shadow-lg" alt="Workshop" referrerPolicy="no-referrer" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <motion.h2 {...fadeIn} className="text-4xl font-bold text-maroon-900 mb-4">What We Do</motion.h2>
          <motion.p {...fadeIn} className="text-gray-600 max-w-2xl mx-auto">
            GAFIN bridges the gap between ideas and impact through a comprehensive support ecosystem.
          </motion.p>
        </div>
        
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
            {[
              { icon: Users, title: "Mentorship", desc: "Direct access to industry experts and successful entrepreneurs.", color: "hover:bg-maroon-600" },
              { icon: GraduationCap, title: "Training", desc: "Intensive capacity building and practical skills development.", color: "hover:bg-gold-500" },
              { icon: Globe, title: "Global Networks", desc: "Connecting you with partners and innovators worldwide.", color: "hover:bg-blue-600" },
              { icon: TrendingUp, title: "Scaling Support", desc: "Strategic guidance to grow your solution sustainably.", color: "hover:bg-green-600" }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ 
                  scale: 1.05, 
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)" 
                }}
                viewport={{ once: true }}
                className={cn(
                  "p-6 md:p-8 rounded-3xl bg-white border border-gray-100 shadow-sm transition-all group cursor-default",
                  item.color
                )}
              >
                <div className="w-14 h-14 bg-maroon-50 rounded-2xl flex items-center justify-center text-maroon-800 mb-6 group-hover:bg-white group-hover:text-maroon-900 group-hover:rotate-12 transition-all duration-500">
                  <item.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-maroon-900 mb-3 group-hover:text-white transition-colors">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed group-hover:text-white/90 transition-colors">{item.desc}</p>
              </motion.div>
            ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-6 bg-maroon-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent" />
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-4">Our Accelerator Program</h2>
            <p className="text-maroon-100 max-w-2xl mx-auto">A structured journey designed to take your innovation to the next level.</p>
          </div>
          
          <div className="grid md:grid-cols-5 gap-8">
            {[
              { step: "01", title: "Apply", desc: "Submit your idea and vision." },
              { step: "02", title: "Match", desc: "Get paired with a top mentor." },
              { step: "03", title: "Intensive", desc: "2-month core training cohort." },
              { step: "04", title: "Field Work", desc: "Real-world testing & validation." },
              { step: "05", title: "Demo Day", desc: "Pitch to investors & partners." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.1 }}
                viewport={{ once: true }}
                className="relative group cursor-default"
              >
                <motion.div 
                  animate={{ 
                    scale: [1, 1.1, 1],
                    opacity: [0.1, 0.2, 0.1]
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity,
                    delay: i * 0.5
                  }}
                  className="text-6xl font-black text-white absolute -top-8 -left-4 pointer-events-none"
                >
                  {item.step}
                </motion.div>
                <div className="text-6xl font-black text-white/10 absolute -top-8 -left-4 group-hover:text-gold-500/20 transition-colors">{item.step}</div>
                <div className="relative z-10 pt-4">
                  <h4 className="text-xl font-bold mb-2 text-gold-400 group-hover:text-white transition-colors">{item.title}</h4>
                  <p className="text-maroon-100 text-sm">{item.desc}</p>
                </div>
                {i < 4 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-[2px] bg-white/20" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Details */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
            <div className="max-w-xl">
              <h2 className="text-4xl font-bold text-maroon-900 mb-4">What You’ll Learn</h2>
              <p className="text-gray-600">Our curriculum covers the full spectrum of building a successful innovation-driven enterprise.</p>
            </div>
            <Link to="/programs" className="text-maroon-800 font-bold flex items-center gap-2 hover:gap-3 transition-all">
              View Full Curriculum <ArrowRight size={18} />
            </Link>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Business Model Development", icon: Briefcase },
              { title: "Product Prototyping", icon: Lightbulb },
              { title: "Sales & Marketing", icon: TrendingUp },
              { title: "Financial Management", icon: ShieldCheck },
              { title: "Leadership & Team Building", icon: Users },
              { title: "Impact Measurement", icon: Target }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ 
                  x: 10,
                  backgroundColor: "#f9fafb",
                  borderColor: "#800000"
                }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-2xl border border-gray-100 flex items-center gap-4 hover:shadow-md transition-all cursor-default"
              >
                <div className="w-12 h-12 bg-maroon-50 rounded-xl flex items-center justify-center text-maroon-800 group-hover:scale-110 transition-transform">
                  <item.icon size={24} />
                </div>
                <span className="font-bold text-maroon-900">{item.title}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto bg-maroon-50 rounded-[3rem] p-12 md:p-20 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/3 h-full opacity-10">
            <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover" alt="Students" referrerPolicy="no-referrer" />
          </div>
          
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-4xl font-bold text-maroon-900 mb-12">Who Can Join</h2>
            <div className="grid sm:grid-cols-2 gap-8">
              {[
                { title: "Young Innovators", desc: "Aged 18–32 with a scalable idea." },
                { title: "Entrepreneurs", desc: "Early-stage founders seeking growth." },
                { title: "Advisors & Mentors", desc: "Experts willing to share knowledge." },
                { title: "Partner Orgs", desc: "Ecosystem leaders and supporters." }
              ].map((item, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center gap-2 text-maroon-800">
                    <CheckCircle2 size={20} />
                    <h4 className="font-bold">{item.title}</h4>
                  </div>
                  <p className="text-gray-600 text-sm pl-7">{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-12 p-6 bg-white/50 rounded-2xl border border-maroon-100">
              <p className="text-maroon-900 font-medium italic">
                "We prioritize applications from women and innovators from underrepresented global regions."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-24 px-6 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Impact Goals</h2>
            <p className="text-gray-400">Driving measurable change in the global innovation landscape.</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-12 text-center">
            {[
              { val: "30+", label: "Projects Annually" },
              { val: "Global", label: "Participation" },
              { val: "Annual", label: "Innovation Conference" },
              { val: "Elite", label: "Mentor Network" }
            ].map((item, i) => (
              <motion.div key={i} {...fadeIn}>
                <div className="text-5xl font-black text-gold-500 mb-2">{item.val}</div>
                <div className="text-sm uppercase tracking-widest text-gray-400 font-bold">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-6 bg-maroon-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-maroon-900 mb-4">Stories of Growth and Impact</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Hear from the innovators who have transformed their ideas into reality through GAFIN.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Aisha Kamara",
                role: "Founder, Eco-Build Solutions",
                story: "GAFIN provided the mentorship I needed to scale my sustainable housing startup. The network I built here is invaluable.",
                img: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=200&h=200"
              },
              {
                name: "David Chen",
                role: "CEO, AgriTech Global",
                story: "The 2-month intensive cohort was a game-changer. We refined our business model and secured our first major partnership.",
                img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200"
              },
              {
                name: "Elena Rodriguez",
                role: "Innovator, HealthLink",
                story: "As a young woman in tech, GAFIN's focus on inclusive innovation gave me the confidence and skills to lead my team.",
                img: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=200&h=200"
              }
            ].map((testimonial, i) => (
              <motion.div 
                key={i}
                {...fadeIn}
                className="bg-white p-6 md:p-8 rounded-[2.5rem] shadow-sm border border-maroon-100 relative"
              >
                <div className="absolute -top-6 left-8">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-4 border-white shadow-lg">
                    <img src={testimonial.img} alt={testimonial.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                </div>
                <div className="pt-4">
                  <p className="text-gray-600 italic mb-6 leading-relaxed">"{testimonial.story}"</p>
                  <div>
                    <h4 className="font-bold text-maroon-900">{testimonial.name}</h4>
                    <p className="text-xs text-maroon-600 font-bold uppercase tracking-wider">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-maroon-900 mb-12">Our Partners & Supporters</h2>
          <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
            Supported and mentored by innovation ecosystem leaders including <span className="font-bold text-maroon-800">Makerere Innovation and Incubation Centre (MIIC)</span>.
          </p>
          <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all">
            {/* Placeholder Logos */}
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="h-12 w-32 bg-gray-200 rounded-lg animate-pulse" />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto maroon-gradient rounded-[3rem] p-12 md:p-20 text-center text-white shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
          <motion.div {...fadeIn} className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Join the Movement</h2>
            <p className="text-maroon-100 mb-12 text-lg max-w-xl mx-auto">
              Whether you're an innovator with a dream or an expert looking to give back, there's a place for you at GAFIN.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a 
                href="https://form.jotform.com/260956269527066" 
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-maroon-900 px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-xl"
              >
                Apply Now
              </a>
              <Link to="/advisors" className="bg-maroon-800 text-white border border-maroon-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-maroon-700 transition-all">
                Become a Mentor
              </Link>
              <Link to="/programs/partners" className="bg-transparent text-white border border-white/30 px-10 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all">
                Partner With Us
              </Link>
            </div>
            <p className="mt-12 text-sm font-medium tracking-widest uppercase opacity-60">
              “Accelerating Innovation for a Better Future.”
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
