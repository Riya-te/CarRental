import React from "react";
import { motion } from "framer-motion";

const Newsletter = () => {
  return (
    <section className="px-4 py-24 relative">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="
          relative overflow-hidden
          max-w-5xl mx-auto
          rounded-[2.5rem]
          p-6 md:p-10
          flex flex-col md:flex-row
          items-center justify-between
          gap-10
          bg-white/60 backdrop-blur-2xl
          border border-white/30
          shadow-2xl hover:shadow-3xl transition-shadow
        "
      >
        {/* Floating Light Orbs */}
        <motion.div
          animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 -left-24 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 25, 0], x: [0, -15, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-28 -right-28 w-80 h-80 bg-purple-400/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 left-1/2 w-48 h-48 bg-cyan-400/20 rounded-full blur-2xl"
        />

        {/* LEFT CONTENT */}
        <div className="relative z-10 max-w-md">
          <p className="text-gray-700 text-sm font-medium">
            Trusted by 12k+ developers
          </p>

          {/* Rating */}
          <div className="flex items-center gap-3 mt-2">
            <svg width="95" height="18" viewBox="0 0 95 18" fill="none">
              <path
                d="M8.52447 1.46353C8.67415 1.00287 9.32585 1.00287 9.47553 1.46353L10.9084 5.87336C10.9753 6.07937 11.1673 6.21885 11.3839 6.21885H16.0207C16.505 6.21885 16.7064 6.83865 16.3146 7.12336L12.5633 9.84878C12.3881 9.9761 12.3148 10.2018 12.3817 10.4078L13.8145 14.8176C13.9642 15.2783 13.437 15.6613 13.0451 15.3766L9.29389 12.6512C9.11865 12.5239 8.88135 12.5239 8.70611 12.6512L4.95488 15.3766C4.56303 15.6613 4.03578 15.2783 4.18546 14.8176L5.6183 10.4078C5.68524 10.2018 5.61191 9.9761 5.43667 9.84878L1.68544 7.12336C1.29358 6.83866 1.49497 6.21885 1.97933 6.21885H6.6161C6.83272 6.21885 7.02469 6.07937 7.09163 5.87336L8.52447 1.46353Z"
                fill="#60A5FA"
              />
            </svg>
            <span className="text-sm text-gray-700">
              4.5/5 • 2300+ Reviews
            </span>
          </div>

          {/* TITLE */}
          <h2
            className="
              mt-5
              text-3xl md:text-[42px]
              font-semibold leading-tight
              bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900
              bg-clip-text text-transparent
              drop-shadow-[0_2px_8px_rgba(255,255,255,0.6)]
            "
          >
            Join our newsletter & stay updated
          </h2>
        </div>

        {/* EMAIL FORM */}
        <motion.form
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="
            relative z-10
            flex items-center gap-2
            bg-white/70 backdrop-blur-xl
            pl-4 pr-1
            h-12
            rounded-full
            w-full md:w-auto
            max-w-md
            border border-white/40
            shadow-md
          "
        >
          {/* Icon */}
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path
              d="M16.5 5.25L9.75675 9.54525C9.52792 9.67816 9.268 9.74817 9.00337 9.74817C8.73875 9.74817 8.47883 9.67816 8.25 9.54525L1.5 5.25"
              stroke="#64748B"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M15 3H3C2.17157 3 1.5 3.67157 1.5 4.5V13.5C1.5 14.3284 2.17157 15 3 15H15C15.8284 15 16.5 14.3284 16.5 13.5V4.5C16.5 3.67157 15.8284 3 15 3Z"
              stroke="#64748B"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* Input */}
          <input
            type="email"
            placeholder="Enter your email..."
            className="
              flex-1 h-12
              bg-transparent outline-none
              text-sm text-gray-800
              placeholder-gray-500
            "
          />

          {/* Button */}
          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            className="
              px-7 h-10
              rounded-full
              bg-gradient-to-r from-blue-600 to-purple-600
              text-sm font-medium text-white
              shadow-lg
              hover:opacity-90 transition
            "
          >
            Subscribe
          </motion.button>
        </motion.form>
      </motion.div>
    </section>
  );
};

export default Newsletter;
