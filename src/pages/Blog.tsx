import { motion } from "motion/react";
import { 
  ArrowRight, 
  ChevronRight, 
  ChevronLeft, 
  Send, 
  Verified, 
  Globe,
  Clock
} from "lucide-react";

const BlogHero = () => (
  <section className="mb-20">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="lg:col-span-8"
      >
        <span className="text-primary font-bold tracking-widest uppercase text-xs mb-4 block">Academic Editorial</span>
        <h1 className="text-6xl md:text-7xl font-extrabold tracking-tighter text-on-background leading-[1.1]">
          Global Education <br/> <span className="text-primary">Intelligence.</span>
        </h1>
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="lg:col-span-4 pb-2"
      >
        <p className="text-secondary text-lg leading-relaxed">
          Expert insights, policy updates, and strategic advice for your international academic journey. Curated by leading educational consultants.
        </p>
      </motion.div>
    </div>
  </section>
);

const FeaturedArticle = () => (
  <section className="mb-24">
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="relative group cursor-pointer overflow-hidden rounded-xl bg-surface-container-low flex flex-col md:flex-row border border-outline-variant/10 shadow-sm"
    >
      <div className="md:w-3/5 h-[400px] md:h-[500px] overflow-hidden">
        <img 
          alt="Featured Education Update" 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCP_3V1XDwmwtsjpeIfaa3CqJ1t-o5KPteRy93e-0An8mnMCrTDT9nG9yXFe_INUdD4r_Us1IaKm6bEaQ0Hv3FP191yr6-LsaVY7nSKNslKEz2l8OvJlNrweHn04o9qADSYEXf16N_xjeSy9iK9VWUtWI4ioj44C6uDKgvm81eVH3d3cisPhwj4nnnCJyPeA7V-GLT_HjPsUAyXxrYZ4LM4bVS8IWqNLoo4LbI_5Q4W-lV8tV65kcNlRSmT7ffi8OMpMOH5y6Ddag"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="md:w-2/5 p-8 md:p-12 flex flex-col justify-center">
        <div className="flex items-center space-x-3 mb-6">
          <span className="bg-primary-fixed text-on-primary-fixed-variant px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider">Visa Updates</span>
          <span className="text-secondary text-[10px] font-medium uppercase tracking-widest">March 24, 2024</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6 leading-tight group-hover:text-primary transition-colors">
          Post-Study Work Rights: Major Updates for 2024 Intakes
        </h2>
        <p className="text-secondary mb-8 leading-relaxed">
          Navigate the recent changes in international student visas and how they impact your career path in the UK, Australia, and Canada.
        </p>
        <div className="flex items-center text-primary font-bold group/link">
          <span className="mr-2">Read Investigation</span>
          <ArrowRight className="group-hover/link:translate-x-1 transition-transform" size={20} />
        </div>
      </div>
    </motion.div>
  </section>
);

const BlogGrid = () => {
  const articles = [
    {
      category: "Study Tips",
      title: "Top 10 Scholarships for International Students in Germany",
      excerpt: "Germany offers tuition-free education, but living costs can be high. Discover the most prestigious funding options available this year.",
      readTime: "5 min read",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDRGePWKMOQt9kauQLnFF8tg739tgvP57HjzIoOb7xIkFRVVtA2v2cc9ilfhwK2phntxB3IFmLpkFKhtBgb-2uPAXVJ-I2xZlxXW655TDiLMJfTanwsCFsBA0ih0yf_29Idp3UgfY620EIFyWZZRe0ZbEGzpxiNxBQQLOgzXAPlc8TGOSdwQnfJ2AuGaq7GkOoO7sf71i1LZDLVZ2RNCfbcTMA9fX7U0vMYMtlcz0Aglhvq4aPWe6gxkXF6WTqxV22gwNeUIV5gjA"
    },
    {
      category: "Destination Guides",
      title: "Living in London vs. Manchester: A Cost Comparison",
      excerpt: "Is the capital worth the premium? We break down accommodation, transport, and social life costs for the modern student.",
      readTime: "8 min read",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCrZ03FiWFpzrb5l56KM-1KY-CfgKn__JkZ_v_iS6HqFquqkxMkU0rfc5vK499MmKz2C1VaRzgtpHRAfsk7MiqOQfkCgWYdSFdLYw2xYo9H9tviAKMokGLCx388C0SULGVe4iREv1oEpxVSbsuhoTyr30lLoGRgCd6M5Sjr8tjrmIzozcWTI7VkE5VVIa6pqoj34FsV_aTr6G-xqiSlf09itHxHaNoP225qCIzs7lXqa7Itc-m5nYaRtxw_DZlx3HEzsN04hXmqwA"
    },
    {
      category: "Visa Policy",
      title: "New Canadian Study Permit Regulations Explained",
      excerpt: "The IRCC has introduced new caps on international students. What does this mean for your application for the 2024-2025 cycle?",
      readTime: "6 min read",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBCwsMVaYtsIy-xxkrJnWOh4qBeuwGUdLK8KKF_SJaov4NIcqXz1mdJJ57LF8K5SdPC6241_6YEIAWpfks12dxL9CGRS05iDmTgOqVCwsIzZ0M9YOYYyczfojoWdV2PedN9hOJX7iFcz0Os7L7Xn9XcOt_yXIHPWFWSRTDicxJBCTouBavMU74TVho7tzMeMiFTFpy03RLB4JlqlioPlxWQYqmDpBd-E_wgblCUlbV61ZRaUp3szunaCA_0vICO661WrXqanqzZyw"
    },
    {
      category: "Study Tips",
      title: "Navigating Cultural Shock: A Guide for First-Time Travelers",
      excerpt: "Adjusting to a new country is as much about mental health as it is about academics. Expert tips from our student alumni.",
      readTime: "10 min read",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB9K5urPkOeQd2wGAxasMMxltAiGPJiOy9BN2hi6DS417hC1aS8A_vzS8EdRrN_Qt6PY1gcddjXr-pTCkiTQSY4gIVc46WqsWlVozswvoQVuCC1CKprcgISZ0RLuZg2g-ewpQg6HyFugtP08_yid_vrrDExbe5ZCiDGx4I0NFNPu6PQbP5cIxcnSD_3uDlgqaDHcnrHHpoJ68Z1BS5e7wdrGN3qLLNAJYSx9zwppiCPb0bx2ingg1h1FkKCl-iQG_9E8XcPQYP8aQ"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {/* Special Success Story Article (Spans 2 rows) */}
      <motion.article 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col lg:row-span-2 border border-outline-variant/10"
      >
        <div className="h-80 overflow-hidden relative">
          <img 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDnsq7XsApVxgvGZG3_faaErT_9fF132RzQ5N0U2Rv7AvfD9RmzaXnf5AEWg4ZhXiwl_-YI40wyA_wCwpOqC_seeSrp1b285ZsresrmxnM7-7an5lgdLS9jog-ctW30g2vsGZeWhg7a3WdRWdEWN81JCawP-pbNQBS1Bee1gwcpj-lft08NVuhjlx2qlDa1XDEHQqx70-G5zYfyt1exvknFVqM2HF2WpDbGRoOS1HTVmGzCkp_mVzFZgwBAhMfV80ZwFgM8bZuvyw"
            alt="Success Story"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded text-[10px] font-black uppercase text-on-surface">Success Stories</div>
        </div>
        <div className="p-8 flex-grow flex flex-col justify-between">
          <div>
            <h3 className="text-2xl font-bold leading-snug mb-4 hover:text-primary cursor-pointer transition-colors">How EDU Global Helped 500+ Students Reach Australia in 2023</h3>
            <p className="text-secondary text-sm mb-6 leading-relaxed">Our comprehensive guide to the GTE requirements and how to draft a Statement of Purpose that stands out to immigration officers.</p>
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3 bg-surface-container-low p-3 rounded-lg">
                <Verified className="text-primary" size={18} />
                <span className="text-xs font-semibold">98% Visa Success Rate</span>
              </div>
              <div className="flex items-center gap-3 bg-surface-container-low p-3 rounded-lg">
                <Globe className="text-primary" size={18} />
                <span className="text-xs font-semibold">GTE Interview Prep Guides</span>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between pt-6 border-t border-surface-variant">
            <span className="text-xs font-bold text-on-surface-variant uppercase tracking-tighter">12 min read</span>
            <button className="bg-primary text-on-primary px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-primary-container transition-colors">Read Special Report</button>
          </div>
        </div>
      </motion.article>

      {/* Regular Articles */}
      {articles.map((article, i) => (
        <motion.article 
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col border border-outline-variant/10"
        >
          <div className="h-64 overflow-hidden relative">
            <img 
              className="w-full h-full object-cover" 
              src={article.img}
              alt={article.title}
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded text-[10px] font-black uppercase text-on-surface">{article.category}</div>
          </div>
          <div className="p-8 flex-grow">
            <h3 className="text-xl font-bold leading-snug mb-4 hover:text-primary cursor-pointer transition-colors">{article.title}</h3>
            <p className="text-secondary text-sm mb-6 line-clamp-3">{article.excerpt}</p>
            <div className="flex items-center justify-between pt-6 border-t border-surface-variant">
              <span className="text-xs font-bold text-on-surface-variant uppercase tracking-tighter">{article.readTime}</span>
              <button className="text-primary text-sm font-bold flex items-center gap-1 group">
                Full Story 
                <ChevronRight className="group-hover:translate-x-1 transition-transform" size={16} />
              </button>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );
};

const Newsletter = () => (
  <section className="mt-32">
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-inverse-surface rounded-2xl p-12 md:p-20 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container/10 blur-[100px] -mr-32 -mt-32"></div>
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tighter mb-6 leading-tight">Stay ahead of the <br/> <span className="text-primary-fixed">admissions curve.</span></h2>
          <p className="text-slate-400 text-lg">Weekly curated reports on global policy shifts, scholarship deadlines, and exclusive webinar invites delivered to your inbox.</p>
        </div>
        <div className="flex flex-col gap-4">
          <form className="flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
            <input 
              className="flex-grow bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-slate-600" 
              placeholder="Enter your email address" 
              type="email"
            />
            <button className="bg-primary text-on-primary font-bold px-8 py-4 rounded-xl hover:bg-primary-container transition-colors whitespace-nowrap flex items-center justify-center gap-2">
              Subscribe Now
              <Send size={18} />
            </button>
          </form>
          <p className="text-slate-500 text-xs">By subscribing, you agree to our Privacy Policy and Academic Terms of Use.</p>
        </div>
      </div>
    </motion.div>
  </section>
);

const Pagination = () => (
  <div className="flex justify-center mt-20 gap-2">
    <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-surface-container text-secondary hover:bg-surface-variant transition-colors">
      <ChevronLeft size={20} />
    </button>
    <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary text-on-primary font-bold">1</button>
    <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-surface-container-lowest text-secondary font-medium hover:bg-surface-variant transition-colors border border-outline-variant/10">2</button>
    <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-surface-container-lowest text-secondary font-medium hover:bg-surface-variant transition-colors border border-outline-variant/10">3</button>
    <span className="w-10 h-10 flex items-end justify-center text-secondary">...</span>
    <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-surface-container text-secondary hover:bg-surface-variant transition-colors">
      <ChevronRight size={20} />
    </button>
  </div>
);

const Blog = () => {
  return (
    <div className="pt-20">
      <main className="pt-12 pb-20 max-w-7xl mx-auto px-8">
        <BlogHero />
        <FeaturedArticle />
        
        {/* Category Filter Chips */}
        <div className="flex flex-wrap gap-3 mb-12">
          <button className="px-6 py-2 rounded-full bg-primary text-on-primary font-semibold text-sm">All Articles</button>
          {["Visa Policy", "Study Tips", "Destination Guides", "Scholarship News"].map((cat) => (
            <button key={cat} className="px-6 py-2 rounded-full bg-surface-container-high text-on-surface font-medium text-sm hover:bg-surface-variant transition-colors">
              {cat}
            </button>
          ))}
        </div>

        <BlogGrid />
        <Newsletter />
        <Pagination />
      </main>
    </div>
  );
};

export default Blog;
