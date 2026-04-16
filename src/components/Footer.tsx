import { Mail, Phone, MapPin, Share2, Send, Globe, School, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-slate-50 border-t border-slate-100 pt-20 pb-10">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-8 py-16 max-w-7xl mx-auto w-full">
      <div className="space-y-6">
        <div className="text-lg font-black text-slate-900">EDU Global</div>
        <p className="text-slate-500 text-sm leading-relaxed mb-6">
          Empowering students to achieve their global academic dreams through personalized guidance and expert consultancy.
        </p>
        <div className="flex gap-4">
          <Globe className="text-primary" size={20} />
          <School className="text-primary" size={20} />
          <ShieldCheck className="text-primary" size={20} />
        </div>
      </div>
      <div className="space-y-6">
        <h4 className="font-bold text-slate-900 mb-6">Quick Links</h4>
        <ul className="space-y-4">
          <li><Link className="text-slate-500 hover:text-primary transition-colors text-sm" to="/services">Study Abroad</Link></li>
          <li><Link className="text-slate-500 hover:text-primary transition-colors text-sm" to="/services">Visa Guidance</Link></li>
          <li><Link className="text-slate-500 hover:text-primary transition-colors text-sm" to="/gallery">Gallery Archive</Link></li>
          <li><Link className="text-slate-500 hover:text-primary transition-colors text-sm" to="/blog">Blog</Link></li>
          <li><Link className="text-slate-500 hover:text-primary transition-colors text-sm" to="/faqs">FAQs</Link></li>
        </ul>
      </div>
      <div className="space-y-6">
        <h4 className="font-bold text-slate-900 mb-6">Contact Info</h4>
        <ul className="space-y-4 text-sm text-slate-500">
          <li className="flex gap-2 items-center"><MapPin size={16} className="text-primary" /> Itahari, Nepal</li>
          <li className="flex gap-2 items-center"><Phone size={16} className="text-primary" /> +977 25 580000</li>
          <li className="flex gap-2 items-center"><Mail size={16} className="text-primary" /> info@eduglobal.com</li>
        </ul>
      </div>
      <div className="space-y-6">
        <h4 className="font-bold text-slate-900 mb-6">Newsletter</h4>
        <p className="text-slate-500 text-sm mb-4">Stay updated with latest visa rules and intakes.</p>
        <div className="flex gap-2">
          <input 
            className="bg-white border border-slate-200 rounded-lg px-4 py-2 w-full text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" 
            placeholder="Your email" 
            type="email"
          />
          <button className="bg-primary text-on-primary p-2 rounded-lg hover:bg-primary-container transition-colors">
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
    <div className="border-t border-slate-200 mt-12 pt-8 text-center">
      <p className="text-slate-500 text-xs">© 2024 EDU Global Consultancy. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
