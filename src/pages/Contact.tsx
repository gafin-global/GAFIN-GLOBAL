import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Twitter, Linkedin, Facebook, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Contact() {
  return (
    <div className="pt-24">
      <section className="py-20 px-6 bg-maroon-900 text-white">
        <div className="max-w-7xl mx-auto">
          <Link 
            to="/about" 
            className="inline-flex items-center gap-2 text-maroon-200 hover:text-white transition-colors mb-8 font-bold text-sm"
          >
            <ArrowLeft size={16} />
            Back to About
          </Link>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl font-black mb-6">Contact Us</motion.h1>
          <p className="text-xl text-maroon-100 max-w-2xl">Have questions? We're here to help you on your innovation journey.</p>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-bold text-maroon-900 mb-8">Get in Touch</h2>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-maroon-50 rounded-xl flex items-center justify-center text-maroon-800"><Mail size={24} /></div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-gray-400 font-bold">Email</p>
                    <p className="text-lg font-bold text-maroon-900">contact.gafin@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-maroon-50 rounded-xl flex items-center justify-center text-maroon-800"><Phone size={24} /></div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-gray-400 font-bold">Phone</p>
                    <p className="text-lg font-bold text-maroon-900">0779753082</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-maroon-50 rounded-xl flex items-center justify-center text-maroon-800"><MapPin size={24} /></div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-gray-400 font-bold">Location</p>
                    <p className="text-lg font-bold text-maroon-900">Kampala, Uganda</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-maroon-900 mb-6">Follow Our Journey</h3>
              <div className="flex gap-4">
                {[Twitter, Linkedin, Facebook].map((Icon, i) => (
                  <a key={i} href="#" className="w-12 h-12 bg-white border border-gray-200 rounded-xl flex items-center justify-center text-gray-400 hover:text-maroon-800 hover:border-maroon-200 transition-all">
                    <Icon size={24} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white p-10 rounded-3xl shadow-2xl border border-gray-100">
            <h3 className="text-2xl font-bold text-maroon-900 mb-8">Send a Message</h3>
            <form className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Full Name</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-maroon-500 outline-none" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Email Address</label>
                <input type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-maroon-500 outline-none" placeholder="john@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Subject</label>
                <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-maroon-500 outline-none">
                  <option>General Inquiry</option>
                  <option>Program Question</option>
                  <option>Partnership</option>
                  <option>Mentorship</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-maroon-500 outline-none" placeholder="How can we help you?"></textarea>
              </div>
              <button className="w-full bg-maroon-800 text-white py-4 rounded-xl font-bold hover:bg-maroon-700 transition-all">Send Message</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
