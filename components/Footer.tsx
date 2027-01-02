import React from 'react';
import { Link } from 'react-router-dom';
import { Twitter, Linkedin, Github } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-oscorp-navy text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-6">
              <div className="bg-white p-1 rounded-lg shadow-sm">
                <img
                  src="/logo.png"
                  alt="Oscorp Technology logo"
                  className="w-8 h-8 object-contain"
                />
              </div>
              <span className="text-2xl font-bold tracking-tight">OSCORP</span>
            </Link>
            <p className="text-gray-400 max-w-sm mb-6">
              The best HVAC &amp; technical training institute in Jamshedpur, Jharkhand — empowering students with hands-on skills for top Gulf and Indian careers.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-oscorp-accent transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-oscorp-accent transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-oscorp-accent transition-colors"><Github size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Core Courses</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link to="/courses#operating" className="hover:text-oscorp-accent cursor-pointer transition-colors">Operating Courses</Link></li>
              <li><Link to="/courses#safety" className="hover:text-oscorp-accent cursor-pointer transition-colors">Safety Officer Courses</Link></li>
              <li><Link to="/courses#job" className="hover:text-oscorp-accent cursor-pointer transition-colors">Job Oriented Courses</Link></li>
              <li><Link to="/courses#qc" className="hover:text-oscorp-accent cursor-pointer transition-colors">Quality Controller</Link></li>
              <li><Link to="/courses#welding" className="hover:text-oscorp-accent cursor-pointer transition-colors">Welding</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Company</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link to="/" className="hover:text-oscorp-accent cursor-pointer transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-oscorp-accent cursor-pointer transition-colors">About</Link></li>
              <li><Link to="/courses" className="hover:text-oscorp-accent cursor-pointer transition-colors">Courses</Link></li>
              <li><Link to="/stories" className="hover:text-oscorp-accent cursor-pointer transition-colors">Stories</Link></li>
              <li><Link to="/contact" className="hover:text-oscorp-accent cursor-pointer transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 gap-4">
          <div className="text-center md:text-left">
            <p>&copy; {new Date().getFullYear()} Oscorp Technology. All rights reserved.</p>
            <p className="text-xs text-gray-500 mt-1">
              Developed by{' '}
              <a
                href="https://wa.me/919470322792"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-oscorp-accent transition-colors underline underline-offset-2"
              >
                Arsalan
              </a>
            </p>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};