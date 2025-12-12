import React from "react";
import Hero3D from "./Hero3D";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";

function Body() {
  const navigate = useNavigate();

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#1c7856] opacity-10 blur-[100px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-[#2563eb] opacity-10 blur-[100px] rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 flex flex-col md:flex-row items-center gap-10">

        {/* Text Content */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
          }}
          className="w-full md:w-1/2 space-y-8"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-sm font-medium text-[#1c7856]">
            <span className="w-2 h-2 rounded-full bg-[#1c7856] animate-pulse"></span>
            #1 Healthcare Platform
          </motion.div>

          <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold leading-tight tracking-tight">
            Transforming <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1c7856] to-[#2563eb]">
              Healthcare
            </span>
          </motion.h1>

          <motion.p variants={fadeInUp} className="text-xl text-gray-600 max-w-lg leading-relaxed">
            Experience the future of medical care. Seamless appointments, AI diagnostics, and instant pharmacy delivery—all in one premium platform.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
            <div className="glass-panel p-1 rounded-full flex items-center shadow-lg w-full max-w-md">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-transparent border-none outline-none px-6 py-3 flex-1 text-gray-700 placeholder-gray-400"
              />
              <button
                onClick={() => navigate("/login")}
                className="bg-[#1c7856] text-white px-6 py-3 rounded-full hover:bg-[#155d43] transition-all font-medium flex items-center gap-2"
              >
                Get Started <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="flex items-center gap-6 text-sm font-semibold text-gray-500">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-[#1c7856]" /> Verified Doctors
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-[#1c7856]" /> 24/7 Support
            </div>
          </motion.div>
        </motion.div>

        {/* 3D Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="w-full md:w-1/2 h-[500px] relative pointer-events-auto"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-[#1c7856]/5 to-[#2563eb]/5 rounded-full blur-3xl -z-10" />
          <Hero3D />
        </motion.div>
      </div>
    </div>
  );
}

export default Body;
