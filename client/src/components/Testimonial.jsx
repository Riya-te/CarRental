import React from "react";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Emma Rodriguez",
    location: "Barcelona, Spain",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100",
    review:
      "I've rented cars from various companies, but the experience with CarRental was exceptional.",
  },
  {
    name: "John Smith",
    location: "New York, USA",
    image:
      "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=100",
    review:
      "CarRental made my trip so much easier. The car was delivered right to my door, and the customer service was fantastic!",
  },
  {
    name: "Ava Johnson",
    location: "Sydney, Australia",
    image:
      "https://images.unsplash.com/photo-1548142813-c348350df52b?q=80&w=100",
    review:
      "I highly recommend CarRental! Their fleet is amazing, and I always feel like I'm getting the best deal with excellent service.",
  },
];

const Testimonial = () => {
  return (
    // ⛔ REMOVED bg-white and gradients
    <section className="py-24 px-6 md:px-16 lg:px-24 relative">
      
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center max-w-3xl mx-auto relative"
      >
        <h2
          className="
            inline-block
            text-2xl md:text-3xl font-bold
            bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900
            bg-clip-text text-transparent
            drop-shadow-[0_2px_8px_rgba(255,255,255,0.6)]
          "
        >
          What Our Customers Say
        </h2>
        <p className="mt-4 text-gray-700 text-sm md:text-base">
          Discover why discerning travelers choose CarRental for premium
          experiences worldwide.
        </p>
      </motion.div>

      {/* Cards */}
      <div className="mt-16 grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-8 max-w-6xl mx-auto relative">
        {testimonials.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="
              group
              bg-white/70 backdrop-blur-xl
              rounded-2xl p-6
              shadow-lg hover:shadow-2xl
              border border-white/30
              transition-all duration-500
            "
          >
            {/* User */}
            <div className="flex items-center gap-4">
              <img
                src={item.image}
                alt={item.name}
                className="
                  w-12 h-12 rounded-full object-cover
                  ring-2 ring-blue-500/30
                "
              />
              <div>
                <h3 className="font-semibold text-gray-900">
                  {item.name}
                </h3>
                <p className="text-sm text-gray-600">
                  {item.location}
                </p>
              </div>
            </div>

            {/* Stars */}
            <div className="flex gap-1 mt-4">
              {Array(5)
                .fill(0)
                .map((_, i) => (
                  <svg
                    key={i}
                    width="16"
                    height="16"
                    viewBox="0 0 16 15"
                    className="fill-current text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-500"
                  >
                    <path
                      d="M7.524.464a.5.5 0 0 1 .952 0l1.432 4.41a.5.5 0 0 0 .476.345h4.637a.5.5 0 0 1 .294.904L11.563 8.85a.5.5 0 0 0-.181.559l1.433 4.41a.5.5 0 0 1-.77.559L8.294 11.65a.5.5 0 0 0-.588 0l-3.751 2.726a.5.5 0 0 1-.77-.56l1.433-4.41a.5.5 0 0 0-.181-.558L.685 6.123A.5.5 0 0 1 .98 5.22h4.637a.5.5 0 0 0 .476-.346z"
                    />
                  </svg>
                ))}
            </div>

            {/* Review */}
            <p className="mt-4 text-gray-700 text-sm leading-relaxed">
              “{item.review}”
            </p>

            {/* Hover accent */}
            <div className="mt-6 h-[2px] w-0 bg-gradient-to-r from-blue-500 to-indigo-500 group-hover:w-full transition-all duration-500 rounded-full" />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Testimonial;
