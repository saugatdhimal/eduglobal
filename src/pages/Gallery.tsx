import { useState } from "react";
import { motion } from "motion/react";
import { GraduationCap, Phone, Mail } from "lucide-react";

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState("All Moments");

  const filters = [
    "All Moments",
    "Success Stories",
    "Campus Life",
    "Our Office",
    "Workshops",
  ];

  const galleryItems = [
    {
      id: 1,
      category: "Success Stories",
      tag: "Visa Recipient",
      title: "Class of 2024 Launch",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCi4xM4CxM45atAL8fxENlvmGtBqShoxrkv5keOzRfvxuaEUU30yECCkpzHI07kjCntHClqmQOjjXxVtfyiGnhswSioOXMS5aeagTe1r2TOnk7gX4YkMNe8P_XRS-wikzsjxyh35iX0Dhxs8C7vDX6vrzt_HY6mttiFqmGF1ZjaGGYi_Qm1sLK3RIIjbgm3-qx5bb6H_avMJZYzohZY-za9mf_xd1BGX7jkfOLWowFpebVWqDRUa-IckFuV1Gpa9TWaXUQCV_xnHg",
      aspect: "aspect-auto"
    },
    {
      id: 2,
      category: "Campus Life",
      tag: "Partner University",
      title: "Gothic Splendor in Oxford",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBMfz2GAA7gC9OaRBZzTbUDFQeOImM4_BXQ0UhPiW5864sQZO45xbZEEpdsf-Go25POiTqz2zvAq6o-5kcwMji5R5t15etJSHrqJ1YGNgrluwuY6VD7MNjf5IKCzbTrQmdpj65oG9N333SPluBDQ6b1pzz7aI2pmp0L2H11z5Q_8gedEi8oXUCdXGJXCd9Li3F4nk_qprXkBu9ejzaX1azDB7s7vL0yVI_smPx1SpQykDALrebRbFyaQRKhwAkMUku7XXQU6on3fg",
      aspect: "aspect-[3/4]"
    },
    {
      id: 3,
      category: "Our Office",
      tag: "Our Office",
      title: "Strategic Planning Session",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDFgA1Ss1LL4gLR5zWdRUTniMyBPPRMIcvWbfxi3_iZGlKYILRoYNUUzzHnUIBhYV5_JqVu_AhbK6TGyo1_XLoSszCnYoL_Z8AGz100Shm1EuNnCbre7uNxvlUIr_Pqah-8Z7FQTo01Bd98_Rv3ZNgV2mF2Wb-bl_OYobxdMjHjQftIBF_ylgEgXOlKTBeRXa-7BuPD574BeYK6omWReAWnz6YPwdNrL-uUKGNsE6x_uIDwP7RRRCEMLUaOSF_E5KwqmfEC8gSKGw",
      aspect: "aspect-video"
    },
    {
      id: 4,
      category: "Success Stories",
      tag: "The Outcome",
      title: "Milestones Achieved",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBc_IUmqvofAIYByD_WWyRww0OPTFR9faj0FSwOT_KH9crjTMnhb3Bl3SxV7t9CDQmZB_F-Vmt6_VLWZZJ0-pix5Aargo35Z4PaLDgWyF-vHbbUfbVHYoZS4QggPqtOAnKGuvYyHvaFp5oj9LZAw_N7qAnogTLP_zCTL2G3iVh0zuXFehT_wpzwZFwEd1FtJpUXDWWFh-UrUqtGKsUpGAGf6uHMa9KjLCweNQ-ctsSOYxd8wdF4PYqWBdoLBKWx3Pp8pDWACj7uxg",
      aspect: "aspect-auto"
    },
    {
      id: 5,
      category: "Workshops",
      tag: "Events",
      title: "Global Education Expo",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAUF1-wYAOrzJoHv1PCIDStXsi0WlQr4A1z57GBHAdticA4f0Dan3PFysqdDUzIwER_jyaHrEu0pPzQHFi0mk8WE4HNwiOfLmDJCWHqEVFxRqMOIN9-uJ1CL0S3fh9IK8kZDWxV3rPdY4Aj9ENSdyaa2ZePqYzZN-1zfnJZPutjdqaQ_p-whHL9x-2u_03Y97UKDgxAJVVJPv0d5Yr061Z5whemtU3Ln-AN0U_ngrbulXxYvPcCa7BNm_Kk_MdJIlmcJDqBX5ziog",
      aspect: "aspect-square"
    },
    {
      id: 6,
      category: "Success Stories",
      tag: "Success Stories",
      title: "First Day in London",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBzSOBfuG6eUqoUJWJalMwWazT5w8zhWPaDOLdjRbY46fJunA5MCjDhGmtChizxV5_tNDWyTEmIq_k2y7JL5J8CN6aRnD-YQiKx8XUgr7L18ITXKaBGzw4tX4fo09XMpHEzjy97DncVTI4AmWBfVLHj83F_HlH3-QsKxjRRi_9tPgz163f5OxpCldHEJNPQGn45wiKVQhwZVX1lK2TUcRhbjZeitLMiu4s4jPCs4U1PQAYDlrdT34czrnxd9fYO-tNgX8xJYJljHw",
      aspect: "aspect-auto"
    },
  ];

  const filteredItems = activeFilter === "All Moments" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <div className="pt-20">
      <main className="pt-12 pb-20 px-6 max-w-7xl mx-auto">
        {/* Hero Section */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-bold tracking-widest uppercase mb-4 block text-xs">Visual Impact</span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-on-surface tracking-tighter mb-6">
              Our Global <span className="text-primary">Legacy.</span>
            </h1>
            <p className="text-xl text-secondary max-w-2xl leading-relaxed">
              A curated editorial of moments that define our commitment to student success—from campus entrances to final visa approvals.
            </p>
          </motion.div>
        </section>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full font-medium text-sm transition-colors ${
                activeFilter === filter
                  ? "bg-primary text-on-primary"
                  : "bg-surface-container-high text-on-surface-variant hover:bg-surface-variant"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Masonry Gallery */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredItems.map((item) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="break-inside-avoid group relative overflow-hidden rounded-xl bg-surface-container-lowest shadow-sm border border-outline-variant/10"
            >
              <img 
                alt={item.title} 
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${item.aspect}`}
                src={item.img}
                referrerPolicy="no-referrer"
              />
              <div className="p-6">
                <span className="text-primary font-bold text-[10px] uppercase tracking-widest">{item.tag}</span>
                <h3 className="text-lg font-bold mt-1 text-on-surface">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action Section */}
        <motion.section 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 p-12 rounded-xl bg-surface-container-low text-center relative overflow-hidden"
        >
          <div className="relative z-10">
            <h2 className="text-4xl font-extrabold mb-4 text-on-surface">Be the next featured success.</h2>
            <p className="text-secondary mb-8 max-w-lg mx-auto">Your journey to the world's most prestigious universities starts with a single conversation.</p>
            <button className="bg-primary text-on-primary px-8 py-4 rounded-xl font-bold hover:bg-primary-container transition-all shadow-lg shadow-primary/10">
              Book Your Appointment
            </button>
          </div>
          {/* Decorative Ghost Element */}
          <div className="absolute -right-20 -bottom-20 opacity-5 pointer-events-none">
            <GraduationCap size={300} className="text-on-surface" />
          </div>
        </motion.section>
      </main>
    </div>
  );
};

export default Gallery;
