import { motion } from "motion/react";
import { 
  Star, 
  Play, 
  ShieldCheck, 
  ArrowRight,
  Send,
  Mail,
  Phone,
  MapPin
} from "lucide-react";
import { Link } from "react-router-dom";

const TestimonialsHero = () => (
  <section className="px-8 py-16 md:py-24 max-w-7xl mx-auto">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="text-primary font-bold tracking-widest uppercase text-xs mb-4 block">Voices of Success</span>
        <h1 className="text-5xl md:text-7xl font-extrabold text-on-surface leading-[1.1] tracking-tighter mb-6">
          Real stories from our <span className="text-primary">global students.</span>
        </h1>
        <p className="text-lg text-secondary leading-relaxed mb-8 max-w-lg">
          We take pride in our alumni who are now pursuing their dreams in world-class universities. Hear directly from them about their EDU Global journey.
        </p>
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-surface-container-low rounded-full">
            <span className="text-2xl font-bold text-on-surface">4.9/5</span>
            <div className="flex text-primary">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} fill="currentColor" />
              ))}
            </div>
            <span className="text-sm text-secondary ml-2">Google Reviews</span>
          </div>
        </div>
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, rotate: 3 }}
        animate={{ opacity: 1, scale: 1, rotate: 3 }}
        transition={{ duration: 0.8 }}
        className="relative"
      >
        <div className="aspect-square rounded-[2rem] overflow-hidden shadow-2xl">
          <img 
            className="w-full h-full object-cover" 
            alt="Happy university students" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEhJF48f8p92HrRT-BQeuMt_3GyaDaA4o-6hn7t1qwwTREo6KI3VtXDxvaDcTLC0_uzD1YvqrxN8GYptFYFnlaC7sjQASCicu9fvCY8dyl6z3p9xAV9_Jo3U3h6EgR6XMFzM7i6iSbKJnkHV8i3DZHgFPxm46YQLO4bW31_AHAsDEGsARUn0WASpD2tkgREwjjKSoEkGcDgawUno_Flx6kdCVsooakGif908bP5aikqXuA5EZNGUJFqIg5gQzcL4t7ikGzErv76A"
            referrerPolicy="no-referrer"
          />
        </div>
        <motion.div 
          initial={{ opacity: 0, x: -20, rotate: -3 }}
          animate={{ opacity: 1, x: 0, rotate: -3 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="absolute -bottom-6 -left-6 bg-surface-container-lowest p-6 rounded-2xl shadow-xl max-w-xs border border-outline-variant/15"
        >
          <p className="italic text-on-surface-variant text-sm mb-4">"The visa process was seamless. EDU Global's team treated me like family."</p>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center font-bold text-primary">AJ</div>
            <div>
              <h4 className="text-xs font-bold">Aarav Joshi</h4>
              <p className="text-[10px] text-secondary">University of Toronto '24</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

const TestimonialsStats = () => (
  <section className="bg-surface-container-low py-16">
    <div className="max-w-7xl mx-auto px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
      {[
        { value: "2.5k+", label: "Students Placed" },
        { value: "98%", label: "Visa Success" },
        { value: "15+", label: "Partner Countries" },
        { value: "120+", label: "Top Universities" }
      ].map((stat, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="text-center"
        >
          <p className="text-4xl md:text-5xl font-extrabold text-on-surface mb-2">{stat.value}</p>
          <div className="h-1 w-12 bg-primary-container mx-auto mb-3"></div>
          <p className="text-xs font-bold text-secondary uppercase tracking-widest">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

const FeaturedTestimonials = () => (
  <section className="px-8 py-24 max-w-7xl mx-auto">
    <div className="mb-16">
      <h2 className="text-3xl font-extrabold text-on-surface mb-2">In-Depth Experiences</h2>
      <div className="h-1.5 w-24 bg-primary rounded-full"></div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Large Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="md:col-span-2 md:row-span-2 bg-surface-container-lowest rounded-[2rem] p-8 md:p-12 shadow-sm flex flex-col justify-between border border-outline-variant/15 group"
      >
        <div>
          <div className="flex gap-1 mb-6 text-primary">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={20} fill="currentColor" />
            ))}
          </div>
          <h3 className="text-3xl font-bold mb-6 group-hover:text-primary transition-colors">"From application to arrival, they were with me every single step. Truly professional!"</h3>
          <p className="text-lg text-secondary leading-relaxed mb-8">
            Applying to a medical program in the UK seemed daunting. EDU Global's specialized consultants helped me draft an impeccable personal statement and prepared me for multiple mini-interviews. I couldn't have secured my spot at King's College London without their tailored guidance.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <img 
            className="w-16 h-16 rounded-full object-cover" 
            alt="Daniel Richards" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKMNzAkJtzOvEXhInkZHu0OyPVsKFlB2FzIYqCCqEK2i-dwBM3xgpvKL41jeVOkHR82oDSweclbOOFyFdGeRmYrGRZtwM63yqvqt9QJG1cj4u6APiBiJVqHRxKGYQ3UP9W4uZvfvgIANMsT5pGq71V9t1abCzRfkPy8IuMbj4EgA8AeBLcfhNpf3vC1Mt6vztNXF-XgySjO9S399Vawc8P4q8RQRvDnil8sE5CY7PAJz5432UK-m-QxQsaBy5sg85TGoxv0FLVJg"
            referrerPolicy="no-referrer"
          />
          <div>
            <h4 className="text-xl font-bold">Daniel Richards</h4>
            <p className="text-sm text-secondary">MBBS Student, King's College London</p>
          </div>
        </div>
      </motion.div>
      {/* Video Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="bg-primary rounded-[2rem] p-8 shadow-sm flex flex-col justify-end relative overflow-hidden h-80 md:h-auto"
      >
        <img 
          className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay" 
          alt="Student studying" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuA1lGtKNjQt5opHHlsCb1l4hiTP0pda55WCg6gS-9WTtUvYw_gunRB2kLl7hRvVOoSMY6SCY4Mc22DK98Y0LoEHmPNf9HNkUq2FtDYFFJsFz16ciezG5oKdrYyJRKBsg2e-AE-RY2fsoYnx5r1njU8bOBAi3YIMFm2bt_5PZlRDfuwMuHtz3ny-5gtSn1KJQSQvLz4dtyNYi9BHRJvJHYJbWzioJYRGXGYI2PVA_ZKcxbBUDwFRMDEuxCsxLOqZsSIKN0fkHHea-Q"
          referrerPolicy="no-referrer"
        />
        <div className="relative z-10">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mb-6 cursor-pointer hover:scale-110 transition-transform">
            <Play className="text-white" size={32} fill="currentColor" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Watch Priya's Story</h3>
          <p className="text-sm text-white/80">Melbourne, Australia</p>
        </div>
      </motion.div>
      {/* Small Info Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="bg-surface-container-high rounded-[2rem] p-8 shadow-sm"
      >
        <ShieldCheck className="text-primary mb-6" size={40} />
        <h3 className="text-xl font-bold mb-4">Certified Excellence</h3>
        <p className="text-sm text-secondary leading-relaxed">
          EDU Global is an ICEF certified agency. Our consultants undergo rigorous training to stay updated on ever-changing immigration policies.
        </p>
      </motion.div>
    </div>
  </section>
);

const TestimonialFeed = () => (
  <section className="bg-surface py-24">
    <div className="max-w-7xl mx-auto px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          {
            name: "Sophia Chen",
            role: "MS Data Science, NYU",
            text: "Excellent service! They helped me find a scholarship that covered 40% of my tuition fees in the USA. Highly recommended for any serious student.",
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA1h5S3EcmgGkV_DoH3MG8hqOMFc-A10k2Enr8OIcT22PSKH1jicMGHVTujIjm_EIOlgwOc9caQidy87KZr91mG4Q2Go0Kgc0q_5g4d1GtfqxUR1RF6irpb5NJ94c27VfiaLrFoB7Um6fCqhJffVIBe_Zo46k07MkFV_c_mn4i_UvQJ-vCyEuTWN83Z2U4_3hgs8WXwr_putsQFTO5cafiDQ1zbjfDG_vZ7lh9k9YOx75MS9mBbESA65mGqlnj-rqOMGh8h6-6CpA"
          },
          {
            name: "Marcus Thorne",
            role: "MBA, HEC Paris",
            text: "The documentation part is what I feared most. The team at EDU Global handled it so meticulously that my visa was approved in just 10 days!",
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB52XaHk8CmqP7c51GNwGefpoJNj7KlCqRBw4LBcWdwqZltVFVBeL7hYlguZRuO_CGSH9v5yV-eTEiu_IyYcgF3QZH_bigApAda0fn-yn7D4VeOFjp2EMqUyr6nGk09tuH_4rw79JM3CFwLcwXbe2FuyTQSqh4K8wp_VW9DDGkN-OS3Kt_Q_THJxszQyOw-EojxyuTCxjKExuaCN8XOupJCvBbRK3QcLBeLDJxamZYpNL-mHQpJuqH8LxnzhScZ3ncJCAac_nmhHQ"
          },
          {
            name: "Leila Hassan",
            role: "B.Eng, TU Munich",
            text: "EDU Global didn't just help with uni; they helped with finding accommodation and understanding the local culture in Germany. True end-to-end support.",
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCRg0EZYEnF9LFwGmmTO2q9X9Zw2Uw7cix1sFD714-WMI2iBxYTSmAZtJl-W8lPY8xGmWmcxjj3s_QdpuvMwpXejWl2G9oAokvmS9tWMBADhqTQiPOxHynevjWJohzUHVKEgwr0NspMLgVqsZ0BQUIDfkAHFiGMK6Ayl4eZlHpm8ASQjNbRfGi3sa0ydv0SJHFcM6pk7ptAR50siUcE9UNFjJ5wFC1IpC7NzpjvlLG20Ge0150puZeO5nozqnKJObmYBeYO2Xn9eg"
          }
        ].map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/10 hover:shadow-lg transition-all"
          >
            <div className="flex gap-1 mb-4 text-primary">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={12} fill="currentColor" />
              ))}
            </div>
            <p className="text-on-surface leading-relaxed mb-6">"{item.text}"</p>
            <div className="flex items-center gap-3">
              <img 
                className="w-10 h-10 rounded-full object-cover" 
                alt={item.name} 
                src={item.img}
                referrerPolicy="no-referrer"
              />
              <div>
                <h4 className="text-sm font-bold">{item.name}</h4>
                <p className="text-[10px] text-secondary uppercase tracking-tighter">{item.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="mt-16 text-center">
        <button className="px-8 py-3 bg-surface-container-high text-on-surface font-semibold rounded-xl hover:bg-surface-dim transition-colors">
          Load More Stories
        </button>
      </div>
    </div>
  </section>
);

const TestimonialsCTA = () => (
  <section className="max-w-7xl mx-auto px-8 mb-24">
    <div className="bg-inverse-surface rounded-[2.5rem] p-12 md:p-20 text-center relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="relative z-10">
        <h2 className="text-4xl md:text-6xl font-extrabold text-white tracking-tighter mb-8 max-w-3xl mx-auto">
          Your success story begins with a single conversation.
        </h2>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <button className="bg-primary text-on-primary px-10 py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all">
            Start Your Application
          </button>
          <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all">
            Speak with Alumni
          </button>
        </div>
      </div>
    </div>
  </section>
);

const Testimonials = () => {
  return (
    <div className="pt-20">
      <TestimonialsHero />
      <TestimonialsStats />
      <FeaturedTestimonials />
      <TestimonialFeed />
      <TestimonialsCTA />
    </div>
  );
};

export default Testimonials;
