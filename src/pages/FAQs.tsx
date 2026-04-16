import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  GraduationCap, 
  FileText, 
  Globe, 
  Settings, 
  ChevronDown, 
  Users, 
  CheckCircle, 
  Building2,
  Send
} from "lucide-react";

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-surface-container-lowest rounded-xl overflow-hidden transition-all duration-300 hover:shadow-md border border-outline-variant/10">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-8 py-6 text-left flex justify-between items-center gap-4 focus:outline-none"
      >
        <span className="text-xl font-bold text-on-surface">{question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronDown className="text-primary" size={24} />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-8 pb-6 text-secondary leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQs = () => {
  const [activeCategory, setActiveCategory] = useState("Study Abroad");

  const categories = [
    { name: "Study Abroad", icon: GraduationCap },
    { name: "Visa Process", icon: FileText },
    { name: "Language Tests", icon: Globe },
    { name: "Our Services", icon: Settings },
  ];

  const faqData = [
    {
      question: "How do I start my application process?",
      answer: "The process begins with a personal counseling session where we assess your academic background and goals. Once a destination and university are selected, we assist with documentation, application submission, and interview preparation.",
      category: "Study Abroad"
    },
    {
      question: "What documents are required for a student visa?",
      answer: "Generally, you need a valid passport, proof of acceptance (CAS/COE/I-20), financial evidence, academic transcripts, and English proficiency test scores. Specific requirements vary by country.",
      category: "Visa Process"
    },
    {
      question: "Does EDU Global help with scholarship applications?",
      answer: "Yes, our consultants are experts in identifying scholarship opportunities. We help you tailor your SOPs and resumes to meet scholarship criteria for various universities worldwide.",
      category: "Our Services"
    },
    {
      question: "Which English proficiency test should I take?",
      answer: "The choice between IELTS, TOEFL, PTE, or Duolingo depends on your destination country and university preference. We offer mock tests to help you decide which format suits you best.",
      category: "Language Tests"
    },
    {
      question: "How long does the visa processing take?",
      answer: "Processing times vary by country. On average, it takes 3-8 weeks. We recommend starting your application at least 3-4 months before your intended course start date.",
      category: "Visa Process"
    }
  ];

  return (
    <div className="pt-20">
      <main className="pt-12 pb-20 px-6 max-w-5xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-bold tracking-widest text-xs uppercase mb-4 block">Information Center</span>
            <h1 className="text-5xl md:text-6xl font-extrabold text-on-surface tracking-tighter mb-6">Frequently Asked Questions</h1>
            <p className="text-secondary text-lg max-w-2xl mx-auto leading-relaxed">
              Everything you need to know about embarking on your international education journey with EDU Global.
            </p>
          </motion.div>
        </div>

        {/* FAQ Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          {/* Sidebar Navigation */}
          <div className="md:col-span-4 flex flex-col gap-2">
            <div className="p-6 bg-surface-container-low rounded-xl sticky top-28">
              <h3 className="text-lg font-bold mb-4 px-4 text-on-surface">Categories</h3>
              <nav className="flex flex-col space-y-1">
                {categories.map((cat) => (
                  <button
                    key={cat.name}
                    onClick={() => setActiveCategory(cat.name)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      activeCategory === cat.name
                        ? "bg-primary text-on-primary font-semibold"
                        : "text-secondary hover:bg-surface-container"
                    }`}
                  >
                    <cat.icon size={20} />
                    {cat.name}
                  </button>
                ))}
              </nav>
              <div className="mt-8 p-4 bg-primary-container/10 rounded-xl">
                <p className="text-sm font-semibold text-primary mb-2">Still have questions?</p>
                <p className="text-xs text-secondary mb-4">Our experts are here to help you 24/7.</p>
                <button className="w-full py-2 bg-primary text-on-primary rounded-lg text-sm font-bold hover:bg-primary-container transition-colors">
                  Talk to Expert
                </button>
              </div>
            </div>
          </div>

          {/* Accordion List */}
          <div className="md:col-span-8 flex flex-col gap-4">
            {faqData
              .filter(item => item.category === activeCategory || activeCategory === "All")
              .map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <FAQItem question={item.question} answer={item.answer} />
                </motion.div>
              ))}
            {faqData.filter(item => item.category === activeCategory).length === 0 && (
              <div className="text-center py-12 text-secondary italic">
                No questions found in this category yet.
              </div>
            )}
          </div>
        </div>

        {/* Featured Support Card */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-inverse-surface text-white rounded-2xl p-12 overflow-hidden"
        >
          <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-extrabold mb-4 tracking-tight">Need a Personalized Plan?</h2>
              <p className="text-slate-300 mb-8 leading-relaxed">
                Every student is unique. Connect with our senior consultants for a tailored roadmap to your dream university.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-primary text-on-primary px-8 py-4 rounded-xl font-bold hover:bg-primary-container transition-colors">Book Free Session</button>
                <button className="bg-white/10 backdrop-blur-sm text-white border border-white/20 px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-colors">Download Guide</button>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="grid grid-cols-2 gap-4">
                <div className="h-40 bg-white/5 rounded-xl flex flex-col items-center justify-center p-4">
                  <Globe className="text-primary mb-2" size={32} />
                  <span className="text-sm font-bold">15+ Countries</span>
                </div>
                <div className="h-40 bg-white/5 rounded-xl flex flex-col items-center justify-center p-4">
                  <Users className="text-primary mb-2" size={32} />
                  <span className="text-sm font-bold">5k+ Students</span>
                </div>
                <div className="h-40 bg-white/5 rounded-xl flex flex-col items-center justify-center p-4">
                  <CheckCircle className="text-primary mb-2" size={32} />
                  <span className="text-sm font-bold">98% Success</span>
                </div>
                <div className="h-40 bg-white/5 rounded-xl flex flex-col items-center justify-center p-4">
                  <Building2 className="text-primary mb-2" size={32} />
                  <span className="text-sm font-bold">500+ Unis</span>
                </div>
              </div>
            </div>
          </div>
          {/* Decorative abstract background */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/20 rounded-full blur-[100px]"></div>
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-secondary/10 rounded-full blur-[80px]"></div>
        </motion.div>
      </main>
    </div>
  );
};

export default FAQs;
