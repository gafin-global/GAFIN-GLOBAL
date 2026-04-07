import React from 'react';
import { motion } from 'motion/react';
import { 
  Calendar, Clock, CheckCircle, Award, 
  BookOpen, Users, MapPin, Zap, Globe, ArrowRight,
  Star, Crown, GraduationCap
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';
import FAQ from '../components/FAQ';

export default function Programs() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-20 px-6 bg-maroon-900 text-white">
        <div className="max-w-7xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-black mb-6"
          >
            Our Accelerator Program
          </motion.h1>
          <p className="text-xl text-maroon-100 max-w-2xl">
            A 2-month intensive journey designed to transform early-stage ideas into market-ready solutions.
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            { icon: Calendar, title: "Duration", desc: "2 Months Intensive Cohort", color: "bg-maroon-50" },
            { icon: Users, title: "Mentorship", desc: "1-on-1 Expert Matching", color: "bg-gold-50" },
            { icon: Zap, title: "Format", desc: "Hybrid (Online + Field Work)", color: "bg-blue-50" }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ 
                y: -10,
                rotate: i % 2 === 0 ? 1 : -1,
                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)"
              }}
              viewport={{ once: true }}
              className={cn(item.color, "p-8 rounded-3xl transition-all duration-300 border border-transparent hover:border-maroon-200")}
            >
              <item.icon className="text-maroon-800 mb-4" size={32} />
              <h3 className="text-xl font-bold text-maroon-900 mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Curriculum Breakdown */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-maroon-900 mb-16 text-center">Curriculum Breakdown</h2>
          
          <div className="space-y-12">
            {/* Month 1 */}
            <div className="relative">
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-maroon-200 -translate-x-1/2 hidden md:block" />
              
              <div className="mb-12 text-center relative z-10">
                <span className="bg-maroon-800 text-white px-6 py-2 rounded-full font-bold">Month 1: Foundation & Validation</span>
              </div>

              <div className="grid md:grid-cols-2 gap-12">
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 md:text-right">
                  <h4 className="text-xl font-bold text-maroon-900 mb-4">Week 1-2: Ideation & Business Modeling</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>Problem-Solution Fit</li>
                    <li>Value Proposition Canvas</li>
                    <li>Business Model Canvas</li>
                    <li>Market Research Techniques</li>
                  </ul>
                </div>
                <div className="md:mt-24 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                  <h4 className="text-xl font-bold text-maroon-900 mb-4">Week 3-4: Product & Prototyping</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>MVP Development</li>
                    <li>User Experience Design</li>
                    <li>Rapid Prototyping</li>
                    <li>Customer Feedback Loops</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Month 2 */}
            <div className="relative pt-12">
              <div className="mb-12 text-center relative z-10">
                <span className="bg-maroon-800 text-white px-6 py-2 rounded-full font-bold">Month 2: Growth & Scaling</span>
              </div>

              <div className="grid md:grid-cols-2 gap-12">
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 md:text-right">
                  <h4 className="text-xl font-bold text-maroon-900 mb-4">Week 5-6: Marketing & Sales</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>Go-to-Market Strategy</li>
                    <li>Digital Marketing & Branding</li>
                    <li>Sales Funnel Optimization</li>
                    <li>Partnership Building</li>
                  </ul>
                </div>
                <div className="md:mt-24 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                  <h4 className="text-xl font-bold text-maroon-900 mb-4">Week 7-8: Operations & Pitching</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>Financial Management</li>
                    <li>Legal & Compliance</li>
                    <li>Impact Measurement</li>
                    <li>Investor Readiness & Pitching</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Selection Process */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-maroon-900 mb-12 text-center">Selection Process</h2>
          <div className="space-y-6">
            {[
              { title: "Online Application", desc: "Submit your innovation through our portal." },
              { title: "Initial Screening", desc: "Our team reviews for scalability and impact potential." },
              { title: "Interview Phase", desc: "Shortlisted candidates meet with our selection committee." },
              { title: "Final Selection", desc: "Top innovators are invited to join the cohort." }
            ].map((step, i) => (
              <div key={i} className="flex gap-6 p-6 rounded-2xl border border-gray-100 hover:bg-maroon-50 transition-colors">
                <div className="w-10 h-10 bg-maroon-800 text-white rounded-full flex items-center justify-center font-bold shrink-0">
                  {i + 1}
                </div>
                <div>
                  <h4 className="font-bold text-maroon-900 mb-1">{step.title}</h4>
                  <p className="text-gray-600 text-sm">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnerships Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2">
            <h2 className="text-4xl font-bold text-maroon-900 mb-6">Built on Partnerships</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our programs are powered by a global network of ecosystem leaders, academic institutions, and corporate partners who share our vision for youth-led innovation.
            </p>
            <Link 
              to="/programs/partners" 
              className="inline-flex items-center gap-2 bg-maroon-800 text-white px-8 py-4 rounded-2xl font-bold hover:bg-maroon-700 transition-all shadow-lg group"
            >
              Explore Our Partners
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="md:w-1/2 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <motion.div 
                whileHover={{ scale: 1.05, rotate: -3 }}
                className="bg-maroon-50 p-8 rounded-3xl text-center cursor-default"
              >
                <Globe className="text-maroon-800 mx-auto mb-4" size={32} />
                <p className="text-sm font-bold text-maroon-900">Global Reach</p>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05, rotate: 3 }}
                className="bg-gold-50 p-8 rounded-3xl text-center cursor-default"
              >
                <Users className="text-maroon-800 mx-auto mb-4" size={32} />
                <p className="text-sm font-bold text-maroon-900">Expert Mentors</p>
              </motion.div>
            </div>
            <div className="space-y-4 pt-12">
              <motion.div 
                whileHover={{ scale: 1.05, rotate: 3 }}
                className="bg-gray-50 p-8 rounded-3xl text-center cursor-default"
              >
                <Zap className="text-maroon-800 mx-auto mb-4" size={32} />
                <p className="text-sm font-bold text-maroon-900">Rapid Scaling</p>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05, rotate: -3 }}
                className="bg-maroon-900 p-8 rounded-3xl text-center text-white cursor-default"
              >
                <Award className="text-gold-500 mx-auto mb-4" size={32} />
                <p className="text-sm font-bold">Industry Recognized</p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Special Programs & Strategic Talent Pipeline */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-maroon-900 mb-6">Special Programs & Strategic Talent Pipeline</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              GAFIN collaborates with and draws participants from high-potential youth platforms and programs, creating a robust pipeline of talent for our global accelerator.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Girl Champion Awards Nominees */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-maroon-50 p-8 rounded-[2.5rem] shadow-sm border border-maroon-100 hover:shadow-2xl transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-maroon-200/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:bg-maroon-200/40 transition-colors" />
              <div className="w-14 h-14 bg-maroon-100 rounded-2xl flex items-center justify-center text-maroon-800 mb-6 group-hover:scale-110 transition-transform shadow-sm">
                <Star size={28} />
              </div>
              <h3 className="text-xl font-bold text-maroon-900 mb-4">Girl Champion Awards Nominees</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4 relative z-10">
                High-potential young women leaders and innovators who have demonstrated exceptional leadership, social impact, and a commitment to empowerment.
              </p>
              <p className="text-maroon-800 text-xs font-bold uppercase tracking-wider bg-white/50 inline-block px-3 py-1 rounded-full">
                GAFIN Support: Scaling ideas into sustainable ventures
              </p>
            </motion.div>

            {/* Miss Tourism Buganda Pageant Queen */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-gold-50 p-8 rounded-[2.5rem] shadow-sm border border-gold-100 hover:shadow-2xl transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-200/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:bg-gold-200/40 transition-colors" />
              <div className="w-14 h-14 bg-gold-100 rounded-2xl flex items-center justify-center text-gold-600 mb-6 group-hover:scale-110 transition-transform shadow-sm">
                <Crown size={28} />
              </div>
              <h3 className="text-xl font-bold text-maroon-900 mb-4">Miss Tourism Buganda Pageant Queens</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4 relative z-10">
                Cultural ambassadors with significant influence and visibility, promoting tourism, culture, and community development across the region.
              </p>
              <p className="text-maroon-800 text-xs font-bold uppercase tracking-wider bg-white/50 inline-block px-3 py-1 rounded-full">
                GAFIN Support: Developing innovative projects in tourism & social impact
              </p>
            </motion.div>

            {/* Makerere Students on Government Loan Scheme (HESFB) */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-blue-50 p-8 rounded-[2.5rem] shadow-sm border border-blue-100 hover:shadow-2xl transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-200/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:bg-blue-200/40 transition-colors" />
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform shadow-sm">
                <GraduationCap size={28} />
              </div>
              <h3 className="text-xl font-bold text-maroon-900 mb-4">Makerere Students (HESFB)</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4 relative z-10">
                Talented university students supported through Uganda’s Higher Education Students Financing Board, recognized for academic excellence and potential.
              </p>
              <p className="text-maroon-800 text-xs font-bold uppercase tracking-wider bg-white/50 inline-block px-3 py-1 rounded-full">
                GAFIN Support: Translating academic knowledge into practical startups
              </p>
            </motion.div>
          </div>

          <div className="bg-maroon-900 rounded-[3rem] p-12 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
            <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4">Why these groups matter</h3>
                <p className="text-maroon-100 leading-relaxed">
                  These groups represent the pinnacle of youth talent and leadership. By integrating them into our ecosystem, we strengthen the innovation landscape and ensure that high-potential individuals have a clear pathway from recognition to real-world implementation.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="border-l-2 border-gold-500 pl-6">
                  <h4 className="text-3xl font-black text-gold-500 mb-1">Talent</h4>
                  <p className="text-sm text-maroon-200">Strategic pipeline of vetted innovators</p>
                </div>
                <div className="border-l-2 border-gold-500 pl-6">
                  <h4 className="text-3xl font-black text-gold-500 mb-1">Impact</h4>
                  <p className="text-sm text-maroon-200">Strengthening the innovation ecosystem</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQ />
    </div>
  );
}
