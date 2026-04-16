import { motion } from "motion/react";
import { 
  ArrowRight, 
  ExternalLink, 
  ChevronRight, 
  Send,
  Globe,
  School,
  ShieldCheck
} from "lucide-react";
import { Link } from "react-router-dom";

const CountriesHero = () => (
  <section className="max-w-7xl mx-auto px-8 py-16 text-center">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <span className="text-primary font-bold tracking-widest text-xs uppercase mb-4 block">Global Opportunities</span>
      <h1 className="text-6xl md:text-7xl font-extrabold tracking-tighter text-on-surface mb-6 leading-none">
        Choose Your <span className="text-primary">Destiny</span>.
      </h1>
      <p className="max-w-2xl mx-auto text-lg text-secondary leading-relaxed">
        Explore world-class education systems across the globe. From historical UK campuses to modern South Korean tech hubs, find the perfect fit for your academic journey.
      </p>
    </motion.div>
  </section>
);

const CountriesGrid = () => (
  <section className="max-w-7xl mx-auto px-8">
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
      {/* Australia (Large Featured) */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="md:col-span-8 group relative overflow-hidden rounded-xl bg-surface-container-lowest transition-all hover:shadow-xl"
      >
        <div className="h-80 md:h-[450px] overflow-hidden">
          <img 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            alt="Australia" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAl97pZSra2XJmyEmwREEG0NIjW0MIXXqLHVogvEjpdWoZvI30TC-aQEj8zv6qtw8J5dqwwwK490XGFTCMhAxsLRHSk6l4LSMYv9IBf3r1ufxol9vbOOe4aH2b8ba9jyzn-IjXzTkEugKF4drlYRmnT-gZ9vv2mp2goS0AHa3ftK7ZvcF5Mx_g-H3ndAbjlVm18zlTBdfZbun1JUE2d-gylDtFk9y_DBgqau6Bq5DgihmCTmArISm4rwfdUhDRc4xR2EXMabit3KA"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="p-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl">🇦🇺</span>
            <h2 className="text-3xl font-bold tracking-tight">Australia</h2>
          </div>
          <p className="text-secondary text-lg mb-6 max-w-xl">
            Experience a high standard of living and world-class universities in a vibrant, multicultural environment. Ideal for research and environmental sciences.
          </p>
          <Link className="inline-flex items-center gap-2 text-primary font-bold hover:translate-x-1 transition-transform" to="#">
            Learn More <ArrowRight size={20} />
          </Link>
        </div>
      </motion.div>

      {/* Japan */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="md:col-span-4 group relative overflow-hidden rounded-xl bg-surface-container-lowest transition-all hover:shadow-xl"
      >
        <div className="h-64 overflow-hidden">
          <img 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            alt="Japan" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9Ncd7tRFH6HTu1lC35GTqYtnGMdM7J-Ei2HnMtBARbCHCGpyP_ysFb8VGjMhfmRvVtbr0RzprGWfGXX2sa31oudJ_I_9otZpQfMz6ZSlEcTdM6ZPOwxnwE6fBzCSRXlpLEF0GRUIxJfzeGUFR89l2UCmkOOUM7_8uH79v5fJ6tD6GL-P1RTbGYS_t7ZfD7snxHrc0vtVUUG-eiJrIY6OSRyYZd0r0GKwH3rOYIe-AT8XRYR8a_AcfQUbb3IzBr6UdGDQ4kWIziA"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="p-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">🇯🇵</span>
            <h2 className="text-xl font-bold">Japan</h2>
          </div>
          <p className="text-secondary text-sm mb-4">
            A unique blend of traditional culture and cutting-edge technology. Home to world-leading engineering programs.
          </p>
          <Link className="text-primary font-bold text-sm inline-flex items-center gap-1" to="#">
            Learn More <ExternalLink size={14} />
          </Link>
        </div>
      </motion.div>

      {/* South Korea */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="md:col-span-4 group relative overflow-hidden rounded-xl bg-surface-container-lowest transition-all hover:shadow-xl"
      >
        <div className="h-64 overflow-hidden">
          <img 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            alt="South Korea" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsOI--AgewLGqDVNEoVmUYd1HwstgMt4vpWRgMX3vMcCXUqkjc8JTaMtpCjEOwUzpzR09cWsr8jGWigYjBFHZ0sXAKpkvrcYizIuvHA_fUr4aGXV-QE8F_OAA5xz3-lATNrbbVEUbokWDoXqXnOLS7QteXTFHwsbyOizUg3Czu6WzsvfOwZw_7hYMhKLJyriLgkHX7Pxn8CpYaBp5dlE_bPNbwRZnmFTb_LsdULRBrPn2rmrfZatezijf4PO8FPSaKkdyNR6eqww"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="p-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">🇰🇷</span>
            <h2 className="text-xl font-bold">South Korea</h2>
          </div>
          <p className="text-secondary text-sm mb-4">
            Dynamic education system with a focus on innovation, digital arts, and business management.
          </p>
          <Link className="text-primary font-bold text-sm inline-flex items-center gap-1" to="#">
            Learn More <ExternalLink size={14} />
          </Link>
        </div>
      </motion.div>

      {/* Canada (Medium Featured) */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="md:col-span-8 group relative overflow-hidden rounded-xl bg-surface-container-lowest transition-all hover:shadow-xl"
      >
        <div className="h-64 overflow-hidden relative">
          <img 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            alt="Canada" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCA60vchDqWa_H_LQzxS293PNV9aKxeXPC1jPBa7sNjUMKY715qcSPWGNiW0R67TZSBP5XlktIrouLHNYshjIUTWz8SaVYrwrwLXihONngiu4jxlsvdx6cu-Nqpuhg_09ZQK99iSlrHScK-AGG0g0nTEWSwYBKIPlsV5X6uw2mi9e_wyW-82WF6ykebar4Z32in0vjyubufTvPFwgemsAOQqbGZQIxJTxbQJa5FgKomvrTGtfWU5xTO4AMgEKVsddu39HIhyamwcw"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-6 left-6 text-white">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🇨🇦</span>
              <h2 className="text-3xl font-bold">Canada</h2>
            </div>
          </div>
        </div>
        <div className="p-8">
          <p className="text-secondary mb-6">
            Consistently ranked as one of the best countries for quality of life. Flexible post-study work permits and world-renowned research institutions.
          </p>
          <Link className="bg-primary text-on-primary px-8 py-3 rounded-xl font-bold inline-block hover:bg-primary-container transition-colors" to="#">
            Explore Universities
          </Link>
        </div>
      </motion.div>

      {/* USA */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="md:col-span-6 group relative overflow-hidden rounded-xl bg-surface-container-lowest transition-all hover:shadow-xl"
      >
        <div className="grid grid-cols-2 h-full">
          <div className="overflow-hidden">
            <img 
              className="w-full h-full object-cover" 
              alt="USA" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCW-agprOuvBYo1ioSMNZMm0Ikqwjd5pa2MsuBYQdSGX0Y89mKyhKXa3z_UGMfJDHpjfSf6TnUSf30i0tBcUhCu6huj4Qk-MBiuxnoQkyM3ii8KA54o6fGF_z4fRh4H5Bms2KhptpJStsAKsPmRrMVotiShXvwnISzqGgKsyb02hqH0XjO1Lx1icnsC2plkfqlrW8EBGTBdsiTiCiab5m2yiovpjlTvJRJSu293wv-d5KGHOHSQTmxp_Bj2Uh5apYE2cUQVIGDYtA"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="p-8 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🇺🇸</span>
              <h2 className="text-2xl font-bold">USA</h2>
            </div>
            <p className="text-secondary text-sm mb-6">
              The global leader in higher education with the largest variety of institutions and specializations.
            </p>
            <Link className="text-primary font-bold inline-flex items-center gap-2" to="#">
              Learn More <ChevronRight size={20} />
            </Link>
          </div>
        </div>
      </motion.div>

      {/* UK */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="md:col-span-6 group relative overflow-hidden rounded-xl bg-surface-container-lowest transition-all hover:shadow-xl"
      >
        <div className="grid grid-cols-2 h-full">
          <div className="p-8 flex flex-col justify-center order-2 md:order-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🇬🇧</span>
              <h2 className="text-2xl font-bold">UK</h2>
            </div>
            <p className="text-secondary text-sm mb-6">
              Historic prestige meets modern academic excellence. Home to Oxford, Cambridge, and leading research hubs.
            </p>
            <Link className="text-primary font-bold inline-flex items-center gap-2" to="#">
              Learn More <ChevronRight size={20} />
            </Link>
          </div>
          <div className="overflow-hidden order-1 md:order-2">
            <img 
              className="w-full h-full object-cover" 
              alt="UK" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGrzDcEa29ZxJToyO5WNCHDIn0cSfqwbk-9CucUq-vDwtTL3Nxo2wnUwzEQcbn7BneYa24EqaX06ATvh5gq8NU54qA3nBqFdNwe_3tUz_yRLcKBm3Z84PauGMQAu_3AVI6OJv9tUWy4vnSMyRHZhtHiYk_L7cqYOFrRQGGUO4XxEDbjv981IiSSmLO1UTwtKyCWI9h6kWHa9QhNYeZ1td2htuDP5eJHJWJjhaV44LV9H1Ec_Wu-FXu28wmlnJoSC15tUg7uq3I0w"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

const CountriesStats = () => (
  <section className="max-w-7xl mx-auto px-8 py-24">
    <div className="bg-surface-container-low rounded-[2rem] p-12 md:p-20 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
      {[
        { value: "50+", label: "Institutions" },
        { value: "6", label: "Countries" },
        { value: "98%", label: "Visa Success" },
        { value: "12k+", label: "Students Placed" }
      ].map((stat, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
        >
          <div className="text-5xl font-extrabold text-on-surface mb-2 tracking-tighter">{stat.value}</div>
          <div className="w-12 h-1 bg-primary-container mx-auto mb-4"></div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-secondary">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

const CountriesCTA = () => (
  <section className="max-w-7xl mx-auto px-8 pb-16">
    <div className="relative rounded-3xl overflow-hidden bg-primary p-12 md:p-20 text-center text-on-primary">
      <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">Ready to start your journey?</h2>
      <p className="text-lg opacity-90 mb-10 max-w-xl mx-auto">
        Our expert consultants are here to guide you through every step of the process, from application to visa.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link 
          to="/contact"
          className="bg-white text-primary px-10 py-4 rounded-xl font-bold text-lg hover:bg-surface-container transition-colors text-center"
        >
          Book Free Consultation
        </Link>
        <button className="border-2 border-white/30 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-colors">
          Download Prospectus
        </button>
      </div>
    </div>
  </section>
);

const Countries = () => {
  return (
    <div className="pt-20">
      <CountriesHero />
      <CountriesGrid />
      <CountriesStats />
      <CountriesCTA />
    </div>
  );
};

export default Countries;
