import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { 
  ArrowRight, 
  GraduationCap, 
  FileText, 
  Globe, 
  History, 
  Star
} from "lucide-react";

const Hero = () => (
  <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-surface">
    <div className="max-w-7xl mx-auto px-6 md:px-8 grid lg:grid-cols-2 gap-12 items-center relative z-10">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-8"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-sm font-semibold tracking-wide uppercase">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          Admissions Open 2024
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold text-on-surface leading-[1.1] tracking-tighter">
          Your Gateway to <br/> <span className="text-primary">Global Education</span>
        </h1>
        <p className="text-lg text-secondary leading-relaxed max-w-xl">
          Expert guidance for your academic journey abroad. We transform your international study dreams into reality with personalized counseling and end-to-end visa support.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link 
            to="/contact"
            className="bg-primary text-on-primary px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-primary/20 hover:translate-y-[-2px] transition-all text-center"
          >
            Free Consultation
          </Link>
          <Link 
            to="/services"
            className="bg-surface-container-high text-on-surface px-8 py-4 rounded-xl font-bold text-lg hover:bg-surface-container transition-all text-center"
          >
            Our Services
          </Link>
        </div>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative"
      >
        <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl relative group">
          <img 
            alt="Student on Campus" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAl5RiMtrh_3DRC9Sd1-E3AoBG0Dgxsob7dIi1jd0teF2SgpR0Xi_viVfOEGMnyp-NYXkRR4lMVpXbLSLH51j-aYrGTrGMmolmmqch1_rdAv9nDJ7-LNgzAqLGKLEXkJKKczhwtq7LZJQ_x3v3fZg5aknNVlyCtWWj837ZLLKK8Jl7X_eNmfG01svHxhRN28Xgc0MoIXbcQYOEzUSHBljdkN9bxBQv93UmWHgXzBIaXt2t7hIJbfeYKLx_DCf2twUjQdVB0gXMn-w"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="absolute -bottom-6 -left-6 md:-bottom-10 md:-left-10 bg-white p-6 md:p-8 rounded-2xl shadow-2xl border border-outline-variant/15"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary-fixed rounded-full flex items-center justify-center">
              <Star className="text-primary fill-primary" size={24} />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-on-surface tracking-tight">98%</div>
              <div className="text-sm text-secondary font-medium uppercase tracking-wider">Success Rate</div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
    
    <div className="absolute top-1/4 right-0 w-64 h-64 bg-primary/5 blur-[100px] rounded-full"></div>
    <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-primary/5 blur-[120px] rounded-full"></div>
  </section>
);

const Stats = () => (
  <section className="py-20 bg-surface-container-low">
    <div className="max-w-7xl mx-auto px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
        {[
          { label: "Students Placed", value: "2000+" },
          { label: "Years Experience", value: "15+" },
          { label: "Success Rate", value: "98%" }
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="space-y-2"
          >
            <h2 className="text-5xl font-extrabold text-on-surface tracking-tighter">{stat.value}</h2>
            <div className="w-12 h-1 bg-primary-container mx-auto rounded-full"></div>
            <p className="text-secondary font-medium pt-2">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Expertise = () => (
  <section className="py-32">
    <div className="max-w-7xl mx-auto px-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
        <div className="max-w-xl">
          <span className="text-primary font-bold tracking-widest uppercase text-sm">Our Expertise</span>
          <h2 className="text-4xl font-extrabold mt-4 text-on-surface">Tailored Solutions for Your Future</h2>
        </div>
        <a className="text-primary font-bold flex items-center gap-2 group" href="#">
          View All Services 
          <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
        </a>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { 
            title: "Educational Counseling", 
            icon: GraduationCap, 
            desc: "Expert academic planning tailored to your career aspirations and academic profile." 
          },
          { 
            title: "IELTS Preparation", 
            icon: History, 
            desc: "Master the English proficiency test with our proven methodology and resources." 
          },
          { 
            title: "Visa Services", 
            icon: FileText, 
            desc: "Seamless visa processing with high success rates for major education hubs worldwide." 
          },
          { 
            title: "Study Abroad", 
            icon: Globe, 
            desc: "Comprehensive support for choosing, applying, and enrolling in international universities." 
          }
        ].map((service, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -5 }}
            className="bg-surface-container-lowest p-8 rounded-xl shadow-sm hover:shadow-xl transition-all group cursor-pointer"
          >
            <div className="w-14 h-14 bg-surface-container rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
              <service.icon className="text-primary group-hover:text-on-primary transition-colors" size={28} />
            </div>
            <h3 className="text-xl font-bold mb-3">{service.title}</h3>
            <p className="text-secondary text-sm leading-relaxed mb-6">{service.desc}</p>
            <div className="h-1 w-0 bg-primary group-hover:w-full transition-all duration-300"></div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Destinations = () => (
  <section className="py-32 bg-surface">
    <div className="max-w-7xl mx-auto px-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-extrabold text-on-surface">Top Destinations</h2>
        <p className="text-secondary mt-4 max-w-2xl mx-auto">Explore top-tier universities across these educational powerhouses.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[600px]">
        <div className="md:col-span-8 relative overflow-hidden rounded-3xl group h-[300px] md:h-full">
          <img 
            alt="Australia" 
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCodN7yCRIyUbs2_NRoco1jd4TnyYZUQLodH6Sb9214TXkPyVSqSha2VUdOqcOXRU92iTPM9h176r59Azl5mQM1MCRjInA9QuOIPAEtRqs7iKVQkdAAO2cCktWcbeUedbQqIjPxArOv4dkbACxJRzzHICHc-c_1T0uQFjToqPzpab6rC9GiIT4AGdV6FD0O6ueW8Wt-oCOmvnhAc9N5Ex_oZjjVDWsynTayQfwyACaThnE9RA4spbNGeBpNLC2iE0GtMHbkZgdf1Q"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 to-transparent"></div>
          <div className="absolute bottom-10 left-10 text-white">
            <h3 className="text-4xl font-black tracking-tight">Australia</h3>
            <p className="opacity-80 mt-2">World-class education and incredible lifestyle.</p>
          </div>
        </div>
        
        <div className="md:col-span-4 grid grid-rows-2 gap-6">
          <div className="relative overflow-hidden rounded-3xl group h-[250px] md:h-auto">
            <img 
              alt="Japan" 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbSE8Z5G5PaafUm2fItJ0rP-oUp_HfdJl3m1mXtBaN3tvYdwQH_mi8KWcGuzEyMKVfVwK4a9BUAyPURn6kX7Q3M-w9YFui0aGZwIiXnsp_h-jaRGgSB5ALt5gQ4b23NlCXWu8U6sWW3JUpkgFpb8umnagGP2bI1MtwKAbnEbz7b8cFNYq8pd9XHAsWuBZlto1Ha9YbTreux2Lh3vZma4WL4Na6wUmnp3eqy4wz_83f-D_Sec1WsTwbe0Do3QrDw1tCMxto5b9G-w"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 to-transparent"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-2xl font-bold">Japan</h3>
              <p className="text-sm opacity-80">Technology and cultural heritage.</p>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-3xl group h-[250px] md:h-auto">
            <img 
              alt="Korea" 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuo5Hv7sggll65HJQkz_86DQI8gKvNFauVErSjnF9OxkEyBVmegZGoiQOyumC28G_OMGnDEHtBx52QWVQ5n5ApBDhHJoeohQQt8_jJAJCyJScqRXf7S4RpW2L7YZCEf8Rr5Y3vIUlu-6J7-e7kinB-Vky07aSzz5z226vjyyVsrs81-xp_KqYV1IeUPR2JOpLXSGita79DYaHvhCAE10zVL8GhO9T9SC9g2FoNuOaQE2fYAGHACx2vh3nykgQSK7t4_t9SVO7_vw"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 to-transparent"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-2xl font-bold">Korea</h3>
              <p className="text-sm opacity-80">Innovation and vibrant student life.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Testimonials = () => (
  <section className="py-32 bg-surface-container-low overflow-hidden">
    <div className="max-w-7xl mx-auto px-8">
      <div className="grid lg:grid-cols-3 gap-16 items-center">
        <div className="lg:col-span-1">
          <span className="text-primary font-bold uppercase tracking-widest text-sm">Success Stories</span>
          <h2 className="text-4xl font-extrabold mt-4 text-on-surface leading-tight">Hear from Our Successful Students</h2>
          <p className="text-secondary mt-6 leading-relaxed">Join thousands of students who have realized their dreams with EDU Global.</p>
        </div>
        <div className="lg:col-span-2 grid md:grid-cols-2 gap-6">
          {[
            {
              name: "Rahul Sharma",
              uni: "University of Melbourne",
              text: "EDU Global helped me navigate the complex visa process for Australia effortlessly. Highly recommended!"
            },
            {
              name: "Priya K.",
              uni: "Waseda University, Japan",
              text: "The IELTS training was exceptional. I achieved an 8.0 band score thanks to their dedicated mentors."
            }
          ].map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-outline-variant/10"
            >
              <div className="flex gap-1 text-primary-container mb-6">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={18} className="fill-primary-container text-primary-container" />
                ))}
              </div>
              <p className="text-on-surface leading-relaxed mb-8 italic text-lg">"{t.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center text-slate-400">
                  <Globe size={20} />
                </div>
                <div>
                  <div className="font-bold">{t.name}</div>
                  <div className="text-xs text-secondary uppercase font-semibold">{t.uni}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const CTA = () => (
  <section className="py-20">
    <div className="max-w-7xl mx-auto px-8">
      <div className="bg-primary-container rounded-[2.5rem] p-12 md:p-20 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent)] pointer-events-none"></div>
        <div className="relative z-10 max-w-3xl mx-auto space-y-8">
          <h2 className="text-4xl md:text-5xl font-extrabold text-on-primary-container tracking-tight">Ready to Start Your Journey?</h2>
          <p className="text-on-primary-container/80 text-lg">Get a free consultation session with our expert counselors today.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link 
              to="/contact"
              className="bg-white text-primary px-10 py-5 rounded-2xl font-black text-xl hover:bg-slate-50 transition-all shadow-xl shadow-black/10 text-center"
            >
              Book Your Free Session
            </Link>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Home = () => {
  return (
    <>
      <Hero />
      <Stats />
      <Expertise />
      <Destinations />
      <Testimonials />
      <CTA />
    </>
  );
};

export default Home;
