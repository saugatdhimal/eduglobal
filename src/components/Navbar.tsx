import { Mail, Phone, MapPin, ChevronDown } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;
  const isSubmenuActive = ["/testimonials", "/faqs", "/gallery", "/blog", "/contact"].some(path => location.pathname === path);

  return (
    <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <nav className="flex justify-between items-center px-6 md:px-8 py-4 max-w-7xl mx-auto w-full">
        <Link to="/" className="text-2xl font-bold tracking-tighter text-slate-900">
          EDU Global
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link 
            className={`${isActive("/") ? "text-primary font-semibold border-b-2 border-primary pb-1" : "text-slate-600 font-medium hover:text-primary transition-colors"}`} 
            to="/"
          >
            Home
          </Link>
          <Link 
            className={`${isActive("/about") ? "text-primary font-semibold border-b-2 border-primary pb-1" : "text-slate-600 font-medium hover:text-primary transition-colors"}`} 
            to="/about"
          >
            About
          </Link>
          <Link 
            className={`${isActive("/services") ? "text-primary font-semibold border-b-2 border-primary pb-1" : "text-slate-600 font-medium hover:text-primary transition-colors"}`} 
            to="/services"
          >
            Services
          </Link>
          <Link 
            className={`${isActive("/countries") ? "text-primary font-semibold border-b-2 border-primary pb-1" : "text-slate-600 font-medium hover:text-primary transition-colors"}`} 
            to="/countries"
          >
            Countries
          </Link>
          
          {/* Submenu Dropdown */}
          <div className="relative group">
            <button 
              className={`flex items-center gap-1 font-medium transition-colors ${
                isSubmenuActive ? "text-primary font-semibold" : "text-slate-600 hover:text-primary"
              }`}
            >
              Explore
              <ChevronDown size={16} className="group-hover:rotate-180 transition-transform duration-300" />
            </button>
            <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 py-2">
              <Link 
                to="/testimonials" 
                className={`block px-4 py-2 text-sm hover:bg-slate-50 transition-colors ${isActive("/testimonials") ? "text-primary font-semibold" : "text-slate-600"}`}
              >
                Testimonials
              </Link>
              <Link 
                to="/faqs" 
                className={`block px-4 py-2 text-sm hover:bg-slate-50 transition-colors ${isActive("/faqs") ? "text-primary font-semibold" : "text-slate-600"}`}
              >
                FAQs
              </Link>
              <Link 
                to="/gallery" 
                className={`block px-4 py-2 text-sm hover:bg-slate-50 transition-colors ${isActive("/gallery") ? "text-primary font-semibold" : "text-slate-600"}`}
              >
                Gallery
              </Link>
              <Link 
                to="/blog" 
                className={`block px-4 py-2 text-sm hover:bg-slate-50 transition-colors ${isActive("/blog") ? "text-primary font-semibold" : "text-slate-600"}`}
              >
                Blog
              </Link>
              <Link 
                to="/contact" 
                className={`block px-4 py-2 text-sm hover:bg-slate-50 transition-colors ${isActive("/contact") ? "text-primary font-semibold" : "text-slate-600"}`}
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex gap-4 text-secondary mr-4">
            <Link to="/contact#itahari" className="hover:text-primary transition-colors">
              <Mail size={20} />
            </Link>
            <Link to="/contact#itahari" className="hover:text-primary transition-colors">
              <Phone size={20} />
            </Link>
            <Link to="/contact#itahari" className="hover:text-primary transition-colors">
              <MapPin size={20} />
            </Link>
          </div>
          <Link 
            to="/contact#contact-form"
            className="bg-primary text-on-primary px-5 md:px-6 py-2.5 rounded-xl font-semibold hover:bg-primary-container transition-all active:scale-95 text-center"
          >
            Free Consultation
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
