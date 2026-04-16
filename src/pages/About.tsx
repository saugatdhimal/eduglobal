import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { 
  Target, 
  Eye, 
  ShieldCheck, 
  Users, 
  Lightbulb, 
  Award,
  ArrowRight
} from "lucide-react";

const AboutHero = () => (
  <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-surface">
    <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <span className="text-primary font-bold tracking-widest uppercase text-sm">Our Story</span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-on-surface leading-[1.1] tracking-tighter">
            Empowering <span className="text-primary">Global Ambitions</span> Since 2009
          </h1>
          <p className="text-lg text-secondary leading-relaxed">
            EDU Global was founded with a simple yet powerful vision: to bridge the gap between local talent and global opportunities. Over the last 15 years, we have evolved from a small consultancy into a leading educational editorial, helping thousands of students find their place in the world's most prestigious universities.
          </p>
          <div className="grid grid-cols-2 gap-8 pt-4">
            <div>
              <div className="text-4xl font-black text-primary">15+</div>
              <div className="text-sm text-secondary font-medium uppercase tracking-wider mt-1">Years of Excellence</div>
            </div>
            <div>
              <div className="text-4xl font-black text-primary">5000+</div>
              <div className="text-sm text-secondary font-medium uppercase tracking-wider mt-1">Success Stories</div>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl relative group">
            <img 
              alt="Our Office" 
              className="w-full h-full object-cover" 
              src="https://picsum.photos/seed/education-office/800/800"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent"></div>
          </div>
          <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-primary-container rounded-3xl -z-10 rotate-12"></div>
        </motion.div>
      </div>
    </div>
  </section>
);

const MissionVision = () => (
  <section className="py-32 bg-surface-container-low">
    <div className="max-w-7xl mx-auto px-8">
      <div className="grid md:grid-cols-2 gap-12">
        <motion.div 
          whileHover={{ y: -10 }}
          className="bg-white p-12 rounded-[2.5rem] shadow-sm border border-outline-variant/10 space-y-6"
        >
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
            <Target size={32} />
          </div>
          <h2 className="text-3xl font-bold text-on-surface">Our Mission</h2>
          <p className="text-secondary leading-relaxed text-lg">
            To provide transparent, ethical, and personalized educational consultancy services that empower students to achieve their academic and career goals on a global stage. We strive to simplify the complex journey of international education through expert guidance and unwavering support.
          </p>
        </motion.div>

        <motion.div 
          whileHover={{ y: -10 }}
          className="bg-primary text-on-primary p-12 rounded-[2.5rem] shadow-xl shadow-primary/20 space-y-6"
        >
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-white">
            <Eye size={32} />
          </div>
          <h2 className="text-3xl font-bold">Our Vision</h2>
          <p className="text-on-primary/80 leading-relaxed text-lg">
            To be the most trusted and preferred global education partner, recognized for our commitment to student success and our role in shaping the future leaders of tomorrow. We envision a world where every student has access to the best education, regardless of borders.
          </p>
        </motion.div>
      </div>
    </div>
  </section>
);

const Values = () => (
  <section className="py-32">
    <div className="max-w-7xl mx-auto px-8">
      <div className="text-center mb-20">
        <span className="text-primary font-bold tracking-widest uppercase text-sm">Core Values</span>
        <h2 className="text-4xl md:text-5xl font-extrabold mt-4 text-on-surface">What Drives Us Forward</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            title: "Integrity First",
            desc: "We maintain the highest standards of honesty and transparency in every interaction.",
            icon: ShieldCheck
          },
          {
            title: "Student Centric",
            desc: "Your dreams are our priority. We tailor every solution to your unique needs.",
            icon: Users
          },
          {
            title: "Innovation",
            desc: "We constantly evolve our methods to provide the most effective guidance.",
            icon: Lightbulb
          }
        ].map((value, i) => (
          <div key={i} className="p-10 rounded-3xl bg-surface-container-lowest border border-outline-variant/5 hover:border-primary/20 transition-colors group">
            <div className="w-14 h-14 bg-surface-container rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-on-primary transition-all">
              <value.icon size={28} className="text-primary group-hover:text-on-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
            <p className="text-secondary leading-relaxed">{value.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Team = () => (
  <section className="py-32 bg-surface">
    <div className="max-w-7xl mx-auto px-8">
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
        <div className="max-w-2xl">
          <span className="text-primary font-bold tracking-widest uppercase text-sm">Our Team</span>
          <h2 className="text-4xl md:text-5xl font-extrabold mt-4 text-on-surface">The Minds Behind Your Success</h2>
          <p className="text-secondary mt-6 text-lg">Our team of expert counselors and visa specialists bring decades of collective experience to the table.</p>
        </div>
        <button className="bg-primary text-on-primary px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-primary-container transition-all">
          Join Our Team <ArrowRight size={20} />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { name: "John Doe", role: "Founder & CEO", img: "https://i.pravatar.cc/400?u=1" },
          { name: "Sarah Jenkins", role: "Head of Counseling", img: "https://i.pravatar.cc/400?u=2" },
          { name: "Michael Chen", role: "Visa Specialist", img: "https://i.pravatar.cc/400?u=3" },
          { name: "Emma Wilson", role: "Student Relations", img: "https://i.pravatar.cc/400?u=4" }
        ].map((member, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -10 }}
            className="group"
          >
            <div className="aspect-[3/4] rounded-3xl overflow-hidden mb-6 relative">
              <img 
                src={member.img} 
                alt={member.name} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            <h4 className="text-xl font-bold text-on-surface">{member.name}</h4>
            <p className="text-primary font-medium text-sm uppercase tracking-wider mt-1">{member.role}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const AboutCTA = () => (
  <section className="py-32">
    <div className="max-w-7xl mx-auto px-8">
      <div className="bg-on-surface text-surface rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 blur-[120px] rounded-full -mr-48 -mt-48"></div>
        <div className="relative z-10 max-w-3xl mx-auto space-y-10">
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight">Ready to Write Your Own Success Story?</h2>
          <p className="text-surface/70 text-xl leading-relaxed">
            Don't let borders limit your potential. Take the first step towards your international education today with a free consultation.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link 
              to="/contact"
              className="bg-primary text-on-primary px-10 py-5 rounded-2xl font-black text-xl hover:scale-105 transition-all shadow-2xl shadow-primary/30 text-center"
            >
              Book Free Consultation
            </Link>
            <Link 
              to="/contact"
              className="bg-white/10 text-white backdrop-blur-md px-10 py-5 rounded-2xl font-black text-xl hover:bg-white/20 transition-all border border-white/20 text-center"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const About = () => {
  return (
    <div className="pt-20">
      <AboutHero />
      <MissionVision />
      <Values />
      <Team />
      <AboutCTA />
    </div>
  );
};

export default About;
