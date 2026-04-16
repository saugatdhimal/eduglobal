import { useEffect } from "react";
import { motion } from "motion/react";
import { useLocation } from "react-router-dom";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send,
  CheckCircle,
  Globe,
  Users,
  Building2
} from "lucide-react";

const ContactHero = () => (
  <div className="mb-20">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <span className="text-primary font-bold tracking-widest text-[0.6875rem] uppercase mb-4 block">Get in Touch</span>
      <h1 className="text-[3.5rem] font-extrabold leading-[1.1] tracking-tighter mb-6 text-on-background">
        Let's Chart Your <br/><span className="text-primary">Global Journey</span> Together.
      </h1>
      <p className="text-lg text-secondary max-w-2xl leading-relaxed">
        Whether you have a specific destination in mind or need expert guidance to find your path, our academic editorial team is here to provide clarity and prestige to your application.
      </p>
    </motion.div>
  </div>
);

const ContactForm = () => (
  <motion.div 
    id="contact-form"
    initial={{ opacity: 0, x: -30 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.6, delay: 0.2 }}
    className="lg:col-span-7 bg-surface-container-lowest p-10 rounded-xl shadow-sm border border-outline-variant/10 scroll-mt-32"
  >
    <h2 className="text-2xl font-bold mb-8 text-on-surface">Send a Message</h2>
    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-[0.6875rem] font-semibold text-on-surface-variant uppercase tracking-wider">Full Name</label>
          <input className="w-full bg-surface-container-low border-none rounded-xl p-4 focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all" placeholder="John Doe" type="text"/>
        </div>
        <div className="space-y-2">
          <label className="text-[0.6875rem] font-semibold text-on-surface-variant uppercase tracking-wider">Email Address</label>
          <input className="w-full bg-surface-container-low border-none rounded-xl p-4 focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all" placeholder="john@example.com" type="email"/>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-[0.6875rem] font-semibold text-on-surface-variant uppercase tracking-wider">Phone Number</label>
          <input className="w-full bg-surface-container-low border-none rounded-xl p-4 focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all" placeholder="+977 980-0000000" type="tel"/>
        </div>
        <div className="space-y-2">
          <label className="text-[0.6875rem] font-semibold text-on-surface-variant uppercase tracking-wider">Intended Destination</label>
          <select className="w-full bg-surface-container-low border-none rounded-xl p-4 focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all appearance-none">
            <option>Australia</option>
            <option>USA</option>
            <option>UK</option>
            <option>Canada</option>
          </select>
        </div>
      </div>
      <div className="space-y-2">
        <label className="text-[0.6875rem] font-semibold text-on-surface-variant uppercase tracking-wider">Your Inquiry</label>
        <textarea className="w-full bg-surface-container-low border-none rounded-xl p-4 focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all" placeholder="How can we help you achieve your academic goals?" rows={5}></textarea>
      </div>
      <button className="w-full md:w-auto bg-primary text-on-primary px-10 py-4 rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-primary/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2" type="submit">
        Send Message
        <Send size={20} />
      </button>
    </form>
  </motion.div>
);

const ContactSidebar = () => (
  <motion.div 
    initial={{ opacity: 0, x: 30 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.6, delay: 0.4 }}
    className="lg:col-span-5 space-y-8"
  >
    {/* Office Card */}
    <div id="itahari" className="bg-surface-container-low p-8 rounded-xl scroll-mt-32">
      <div className="flex items-start gap-4 mb-6">
        <div className="bg-primary-fixed p-3 rounded-xl">
          <MapPin className="text-primary" size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-on-surface">Itahari Office</h3>
          <p className="text-secondary text-sm">Nepal Headquarters</p>
        </div>
      </div>
      <p className="text-on-surface-variant mb-6 leading-relaxed">
        Main Road, Itahari-6, Sunsari<br/>
        (Opposite to Rastriya Banijya Bank)<br/>
        Province 1, Nepal
      </p>
      <div className="space-y-4">
        <div className="flex items-center gap-3 text-on-surface">
          <Phone className="text-primary" size={20} />
          <span className="font-medium">+977 25 580000, 9801234567</span>
        </div>
        <div className="flex items-center gap-3 text-on-surface">
          <Mail className="text-primary" size={20} />
          <span className="font-medium">info@eduglobal.com</span>
        </div>
      </div>
    </div>

    {/* Business Hours */}
    <div className="bg-white p-8 rounded-xl shadow-sm border border-outline-variant/10">
      <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
        <Clock className="text-primary" size={24} />
        Consultation Hours
      </h3>
      <div className="space-y-3">
        <div className="flex justify-between items-center py-2 border-b border-surface-container">
          <span className="text-secondary">Sunday - Friday</span>
          <span className="font-bold text-on-surface">10:00 AM - 6:00 PM</span>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-surface-container">
          <span className="text-secondary">Saturday</span>
          <span className="font-bold text-primary">Closed</span>
        </div>
        <p className="text-xs text-secondary mt-4 italic">
          * Private consultations can be arranged outside these hours by prior appointment.
        </p>
      </div>
    </div>

    {/* Map Component Placeholder */}
    <div className="h-64 rounded-xl overflow-hidden relative shadow-md">
      <img 
        className="w-full h-full object-cover grayscale opacity-50" 
        alt="Map of Itahari" 
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3Rn4t9q1sNdWzqItmL_JnpPLG7eo-eIps9dImmQS0BnIUXdIboGYiKcBP3k0GZytcPGHG03GpUdMlN3_3yb3F6tHf_U1grzUKNoc3njTMjDF_xCtkKLcDBYTK8xuux2wi06DoZ2P1x27B5j9nqpGZNLsuKbdcZmMpoSyIfb61d0I0KWkJVFm2IGg8DVvaQDvYqVa9ltO1ifGFvIngXD6jPn4uG4RS5L0Sf045OEs339gk4D2NhKkdurg8iOOm-rBm28_iRDvufw"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div 
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="bg-white p-4 rounded-full shadow-2xl"
        >
          <MapPin className="text-primary" size={32} fill="currentColor" />
        </motion.div>
      </div>
      <div className="absolute bottom-4 right-4">
        <a className="bg-white/90 backdrop-blur px-4 py-2 rounded-full text-xs font-bold text-primary shadow-sm hover:bg-white transition-all" href="#">Open in Google Maps</a>
      </div>
    </div>
  </motion.div>
);

const ContactStats = () => (
  <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
    {[
      { value: "15k+", label: "Students Guided" },
      { value: "98%", label: "Visa Success" },
      { value: "20+", label: "Global Partners" }
    ].map((stat, i) => (
      <motion.div 
        key={i}
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: i * 0.1 }}
        className="p-8"
      >
        <div className="text-[3rem] font-extrabold text-on-surface leading-tight">{stat.value}</div>
        <div className="w-12 h-1 bg-primary-container mx-auto my-4"></div>
        <div className="text-sm font-bold uppercase tracking-widest text-secondary">{stat.label}</div>
      </motion.div>
    ))}
  </div>
);

const Contact = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace("#", ""));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [hash]);

  return (
    <div className="pt-20">
      <main className="pt-12 pb-20 px-8 max-w-7xl mx-auto">
        <ContactHero />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <ContactForm />
          <ContactSidebar />
        </div>
        <ContactStats />
      </main>
    </div>
  );
};

export default Contact;
