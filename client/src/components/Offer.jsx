import { motion } from "framer-motion";

const offers = [
  "Premium Luxury Car Rentals",
  "Up to 30% Exclusive Savings",
  "Zero Deposit Policy",
  "Complimentary Insurance Coverage",
  "24/7 Concierge Support",
  "Elite Vehicles · Unmatched Comfort",
];

export default function Offer() {
  return (
    <section className="relative py-8 bg-gradient-to-r from-[#f8fafc] via-[#f1f5f9] to-[#e5e7eb] overflow-hidden">
      
      {/* Luxury glow */}
      <div className="absolute left-1/4 top-0 w-[250px] h-[250px] bg-yellow-300/20 blur-[120px] rounded-full" />
      <div className="absolute right-1/4 bottom-0 w-[250px] h-[250px] bg-indigo-300/20 blur-[120px] rounded-full" />

      <div className="relative max-w-7xl mx-auto px-6 overflow-hidden">
        <motion.div
          className="flex gap-6 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 28,       // ⏱ smoother speed
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {/* DUPLICATED CONTENT */}
          {[...offers, ...offers].map((text, index) => (
            <div
              key={index}
              className="px-6 py-2 rounded-full bg-white/70 backdrop-blur-xl border border-white shadow-sm text-slate-700 text-sm font-medium tracking-wide whitespace-nowrap"
            >
              {text}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
