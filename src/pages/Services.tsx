import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { 
  GraduationCap, 
  BookOpen, 
  ShieldCheck, 
  FileText, 
  Plane, 
  ArrowDown, 
  ArrowRight, 
  CheckCircle,
  Award,
  Clock,
  Globe
} from "lucide-react";

const ServicesHero = () => (
  <section className="relative px-8 py-20 max-w-7xl mx-auto overflow-hidden">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="z-10"
      >
        <span className="text-primary font-bold tracking-widest text-xs uppercase mb-4 block">Our Expertise</span>
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tighter text-on-surface mb-6 leading-[1.1]">
          Empowering Your <span className="text-primary">Global Education</span> Journey.
        </h1>
        <p className="text-lg text-secondary max-w-xl mb-8 leading-relaxed">
          Navigate the complexities of international admissions with our editorial-grade consultancy services. We provide bespoke roadmaps for aspiring global scholars.
        </p>
        <div className="flex flex-wrap gap-4">
          <button className="bg-primary text-on-primary px-8 py-4 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-primary/20 hover:translate-y-[-2px] transition-all">
            Explore Services
            <ArrowDown size={20} />
          </button>
          <button className="bg-surface-container-high text-on-surface px-8 py-4 rounded-xl font-bold transition-all hover:bg-surface-dim">
            View Success Stories
          </button>
        </div>
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative"
      >
        <div className="aspect-square rounded-full bg-primary-fixed absolute -top-10 -right-10 w-64 h-64 blur-3xl opacity-30"></div>
        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
          <img 
            className="w-full h-[500px] object-cover" 
            alt="Modern university library" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBiH8dP9TMJ-bQv7SJmc5yV071j_OUW4haLC7ms0qkWR5xClhILXvmVXxxE4D-VEfFhCCqwqSFqKK8a3RsaPRzYqzTO8lLpukpv7CcbdrPjmeRYJyf1PP0pOqxe5didiBLR938NOPycMRZcVUfNjmA5YigZW6w0rmKwCWBp-54LiVTKmUVZXXnAJw8ZtQ8Yqmbh6Cl7QPybRJSTuiPDjPI_6MLpAjqUN0lk_Taltb1BmwPBtONXDzp4YuR9ssK-yYCG_juTf5Q7Cg"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
        </div>
      </motion.div>
    </div>
  </section>
);

const ServicesGrid = () => (
  <section className="px-8 py-20 bg-surface-container-low">
    <div className="max-w-7xl mx-auto">
      <div className="mb-16 text-center max-w-3xl mx-auto">
        <h2 className="text-4xl font-extrabold text-on-surface mb-4">Comprehensive Academic Solutions</h2>
        <p className="text-secondary">From initial curiosity to arriving at your dream campus, we offer end-to-end support tailored to your unique profile.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Service Card 1 */}
        <motion.div 
          whileHover={{ y: -8 }}
          className="bg-surface-container-lowest p-8 rounded-xl transition-all duration-300 hover:shadow-xl group"
        >
          <div className="w-14 h-14 bg-primary-fixed rounded-xl flex items-center justify-center mb-6 transition-colors group-hover:bg-primary">
            <GraduationCap className="text-primary group-hover:text-on-primary transition-colors" size={32} />
          </div>
          <h3 className="text-xl font-bold mb-3 text-on-surface">Educational Counseling</h3>
          <p className="text-secondary text-sm leading-relaxed mb-6">
            Personalized guidance sessions to identify the right course and university that aligns with your long-term career goals and academic background.
          </p>
          <ul className="space-y-3 mb-8">
            <li className="flex items-center gap-2 text-xs font-medium text-on-surface-variant">
              <CheckCircle className="text-primary" size={16} />
              Profile Evaluation
            </li>
            <li className="flex items-center gap-2 text-xs font-medium text-on-surface-variant">
              <CheckCircle className="text-primary" size={16} />
              Career Roadmap Planning
            </li>
          </ul>
          <a className="text-primary font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all" href="#">
            Learn More <ArrowRight size={16} />
          </a>
        </motion.div>

        {/* Service Card 2 */}
        <motion.div 
          whileHover={{ y: -8 }}
          className="bg-surface-container-lowest p-8 rounded-xl transition-all duration-300 hover:shadow-xl group"
        >
          <div className="w-14 h-14 bg-primary-fixed rounded-xl flex items-center justify-center mb-6 transition-colors group-hover:bg-primary">
            <BookOpen className="text-primary group-hover:text-on-primary transition-colors" size={32} />
          </div>
          <h3 className="text-xl font-bold mb-3 text-on-surface">IELTS/TOEFL Preparation</h3>
          <p className="text-secondary text-sm leading-relaxed mb-6">
            Rigorous training programs designed by linguistic experts to ensure you achieve high scores in international English proficiency tests.
          </p>
          <div className="flex items-center justify-between mt-auto pt-4 border-t border-surface-container">
            <span className="text-xs font-bold text-primary px-3 py-1 bg-primary-fixed rounded-full">Intensive Batches</span>
            <span className="text-xs text-secondary font-medium">98% Success Rate</span>
          </div>
        </motion.div>

        {/* Service Card 3 */}
        <motion.div 
          whileHover={{ y: -8 }}
          className="bg-surface-container-lowest p-8 rounded-xl transition-all duration-300 hover:shadow-xl group"
        >
          <div className="w-14 h-14 bg-primary-fixed rounded-xl flex items-center justify-center mb-6 transition-colors group-hover:bg-primary">
            <ShieldCheck className="text-primary group-hover:text-on-primary transition-colors" size={32} />
          </div>
          <h3 className="text-xl font-bold mb-3 text-on-surface">Visa Assistance</h3>
          <p className="text-secondary text-sm leading-relaxed mb-6">
            Expert handling of visa applications, including mock interviews and financial documentation review to maximize approval chances.
          </p>
          <div className="h-1 w-20 bg-primary-container mb-6"></div>
          <a className="text-primary font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all" href="#">
            Check Compliance <ArrowRight size={16} />
          </a>
        </motion.div>

        {/* Service Card 4 */}
        <motion.div 
          whileHover={{ y: -8 }}
          className="bg-surface-container-lowest p-8 rounded-xl transition-all duration-300 hover:shadow-xl group"
        >
          <div className="w-14 h-14 bg-primary-fixed rounded-xl flex items-center justify-center mb-6 transition-colors group-hover:bg-primary">
            <FileText className="text-primary group-hover:text-on-primary transition-colors" size={32} />
          </div>
          <h3 className="text-xl font-bold mb-3 text-on-surface">Documentation</h3>
          <p className="text-secondary text-sm leading-relaxed mb-6">
            Professional assistance in drafting Statements of Purpose (SOP), Letters of Recommendation (LOR), and Resume polishing.
          </p>
          <div className="grid grid-cols-2 gap-2">
            <div className="p-3 bg-surface rounded-lg text-[10px] font-bold text-secondary text-center">SOP REVIEW</div>
            <div className="p-3 bg-surface rounded-lg text-[10px] font-bold text-secondary text-center">LOR EDITING</div>
          </div>
        </motion.div>

        {/* Service Card 5 */}
        <motion.div 
          whileHover={{ y: -8 }}
          className="bg-surface-container-lowest p-8 rounded-xl transition-all duration-300 hover:shadow-xl group"
        >
          <div className="w-14 h-14 bg-primary-fixed rounded-xl flex items-center justify-center mb-6 transition-colors group-hover:bg-primary">
            <Plane className="text-primary group-hover:text-on-primary transition-colors" size={32} />
          </div>
          <h3 className="text-xl font-bold mb-3 text-on-surface">Pre-departure Briefing</h3>
          <p className="text-secondary text-sm leading-relaxed mb-6">
            Comprehensive orientations about life abroad, local laws, health insurance, and cultural integration for a smooth transition.
          </p>
          <button className="w-full py-3 border border-outline-variant text-on-surface-variant rounded-lg text-sm font-semibold hover:bg-surface transition-colors">
            View Session Calendar
          </button>
        </motion.div>

        {/* CTA Card */}
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-primary p-8 rounded-xl flex flex-col justify-center items-center text-center text-on-primary shadow-xl shadow-primary/30"
        >
          <h3 className="text-2xl font-black mb-4 tracking-tight">Ready to Start?</h3>
          <p className="text-on-primary/80 text-sm mb-8">Join over 5,000+ students who achieved their dreams with us.</p>
          <Link 
            to="/contact"
            className="bg-surface-container-lowest text-primary px-8 py-3 rounded-xl font-extrabold hover:scale-105 transition-transform text-center"
          >
            Book Free Session
          </Link>
        </motion.div>
      </div>
    </div>
  </section>
);

const StatsSection = () => (
  <section className="px-8 py-20 bg-surface">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
      {[
        { value: "950+", label: "Partner Universities" },
        { value: "12k+", label: "Visa Approvals" },
        { value: "15+", label: "Study Destinations" },
        { value: "98%", label: "Student Satisfaction" }
      ].map((stat, i) => (
        <div key={i} className="text-center md:text-left">
          <span className="text-4xl lg:text-5xl font-extrabold text-on-surface block mb-2">{stat.value}</span>
          <div className="h-[3px] w-12 bg-primary-container mx-auto md:mx-0 mb-3"></div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-secondary">{stat.label}</span>
        </div>
      ))}
    </div>
  </section>
);

const WhyChooseUs = () => (
  <section className="px-8 py-20">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-6 h-auto md:h-[600px]">
        <div className="md:col-span-2 md:row-span-2 bg-surface-container rounded-3xl p-10 flex flex-col justify-end relative overflow-hidden group">
          <img 
            className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:scale-110 transition-transform duration-700" 
            alt="International students" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaWdU380KS5xJW_2CmHvsrx7q02V97SzbmmK3RmIAIIhbE7nmO5ytNpu24UDN0wtwgO5NvEvk77PZeZ3IB021WaDe1c60cYp0IQDadp_eWqhlIUSmMAU6Vqq7EYv2kl7W5_wZcI7BLnmlomn1Abb7U9EPZb1UHdze1xuEhU0fp--rIM6Wb4sKsHxhQubO0a7IwWziTfrA1af7vDCEQeKz53wA-Lkm0CHtW71msOa-iOCZP3gcztopqekmOM4RWeMqpQcIcsTSF9w"
            referrerPolicy="no-referrer"
          />
          <div className="relative z-10">
            <h3 className="text-3xl font-extrabold mb-4">Our Integrity & Ethics</h3>
            <p className="text-secondary leading-relaxed max-w-sm">We maintain absolute transparency in the application process, ensuring every student has a fair and honest path to their international education.</p>
          </div>
        </div>
        <div className="md:col-span-2 bg-primary-fixed rounded-3xl p-10 flex flex-col justify-center">
          <Award className="text-primary mb-4" size={48} />
          <h3 className="text-2xl font-bold mb-2">Certified Counselors</h3>
          <p className="text-on-surface-variant text-sm">Our team consists of British Council and QEAC certified experts with years of global domain experience.</p>
        </div>
        <div className="bg-surface-container-high rounded-3xl p-8 flex flex-col items-center justify-center text-center">
          <Clock className="text-primary mb-2" size={32} />
          <span className="text-xl font-bold">24/7</span>
          <span className="text-xs font-medium text-secondary">Student Support</span>
        </div>
        <div className="bg-surface-container-high rounded-3xl p-8 flex flex-col items-center justify-center text-center">
          <Globe className="text-primary mb-2" size={32} />
          <span className="text-xl font-bold">Global</span>
          <span className="text-xs font-medium text-secondary">Alumni Network</span>
        </div>
      </div>
    </div>
  </section>
);

const Services = () => {
  return (
    <div className="pt-20">
      <ServicesHero />
      <ServicesGrid />
      <StatsSection />
      <WhyChooseUs />
    </div>
  );
};

export default Services;
