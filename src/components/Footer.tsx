import React from 'react';
import { Link } from 'react-router-dom';
import { Rocket, Mail, Phone, Globe, Twitter, Linkedin, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img 
              src="https://ais-dev-lx3jsalqival6fgoax3pzx-42156116979.europe-west2.run.app/input_file_0.png" 
              alt="GAFIN Logo" 
              className="h-10 w-auto"
              referrerPolicy="no-referrer"
            />
          </div>
          <p className="text-gray-600 text-sm leading-relaxed">
            Global Accelerator for Young Innovators. Empowering the next generation of leaders to build scalable solutions for a better future.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-gray-400 hover:text-maroon-600 transition-colors"><Twitter size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-maroon-600 transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-maroon-600 transition-colors"><Facebook size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-maroon-600 transition-colors"><Youtube size={20} /></a>
          </div>
        </div>

        <div>
          <h4 className="font-bold text-maroon-900 mb-6 uppercase tracking-wider text-xs">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/about" className="text-gray-600 hover:text-maroon-600">About Us</Link></li>
            <li><Link to="/programs" className="text-gray-600 hover:text-maroon-600">Our Programs</Link></li>
            <li><Link to="/advisors/experts" className="text-gray-600 hover:text-maroon-600">Hire an expert</Link></li>
            <li><Link to="/ideas" className="text-gray-600 hover:text-maroon-600">Innovation Ideas</Link></li>
            <li><Link to="/advisors" className="text-gray-600 hover:text-maroon-600">Become an Advisor</Link></li>
            <li><Link to="/programs/partners" className="text-gray-600 hover:text-maroon-600">Partnerships</Link></li>
            <li><Link to="/about/contact" className="text-gray-600 hover:text-maroon-600">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-maroon-900 mb-6 uppercase tracking-wider text-xs">Resources</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="https://form.jotform.com/260956269527066" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-maroon-600">Apply as Innovator</a></li>
            <li><a href="#" className="text-gray-600 hover:text-maroon-600">Success Stories</a></li>
            <li><a href="#" className="text-gray-600 hover:text-maroon-600">Blog</a></li>
            <li><a href="#" className="text-gray-600 hover:text-maroon-600">FAQ</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-maroon-900 mb-6 uppercase tracking-wider text-xs">Contact Us</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-3 text-gray-600">
              <Mail size={16} className="text-maroon-600" />
              <span>contact.gafin@gmail.com</span>
            </li>
            <li className="flex items-center gap-3 text-gray-600">
              <Phone size={16} className="text-maroon-600" />
              <span>0779753082</span>
            </li>
            <li className="flex items-center gap-3 text-gray-600">
              <Globe size={16} className="text-maroon-600" />
              <span>Kampala, Uganda</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-8 border-t border-gray-200 flex flex-col md:row justify-between items-center gap-4">
        <p className="text-gray-500 text-xs">
          © {new Date().getFullYear()} GAFIN. All rights reserved.
        </p>
        <p className="text-gray-400 text-[10px] italic">
          Accelerating Innovation for a Better Future.
        </p>
      </div>
    </footer>
  );
}
