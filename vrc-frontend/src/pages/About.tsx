import React from 'react';
import Layout from '../components/Layout';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <Layout>
      {/* Hero Header with Particle Effects */}
      <div className="bg-black text-white py-28 relative overflow-hidden">
        {/* Particle Background */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-green-500/20 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -15, 0],
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: 2 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-7xl mx-auto px-4 text-center"
        >
          <div className="relative inline-block mb-6">
            <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-400 blur-3xl opacity-30 rounded-full" />
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-green-400 via-emerald-300 to-green-500 bg-clip-text text-transparent relative">
              About VRC Pvt. Ltd
            </h1>
          </div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xl md:text-2xl text-gray-300"
          >
            Innovating Tomorrow, Today
          </motion.p>
          
          {/* Scroll Indicator */}
          <motion.div 
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <div className="w-6 h-10 border-2 border-green-500/50 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-green-400 rounded-full mt-2 animate-pulse" />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Main Content */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          {/* Vision & Mission Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16"
          >
            {/* Vision Card */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:border-green-500/30 transition-all duration-300 group"
            >
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <motion.div 
                    className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-400 flex items-center justify-center"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </motion.div>
                  <h2 className="text-3xl font-bold text-white group-hover:text-green-300 transition-colors duration-300">
                    Our Vision
                  </h2>
                </div>
                <p className="text-gray-300 leading-relaxed text-lg">
                  To be a leading technology partner that transforms businesses through innovative IT solutions, 
                  driving digital transformation and sustainable growth across industries.
                </p>
                <motion.div 
                  className="w-0 h-0.5 bg-gradient-to-r from-green-500 to-emerald-400 mt-6 group-hover:w-full transition-all duration-500"
                  initial={false}
                  whileHover={{ width: "100%" }}
                />
              </motion.div>
            </motion.div>

            {/* Mission Card */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:border-green-500/30 transition-all duration-300 group"
            >
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <motion.div 
                    className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-400 flex items-center justify-center"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </motion.div>
                  <h2 className="text-3xl font-bold text-white group-hover:text-green-300 transition-colors duration-300">
                    Our Mission
                  </h2>
                </div>
                <p className="text-gray-300 leading-relaxed text-lg">
                  To deliver cutting-edge technology solutions that empower organizations to achieve their goals, 
                  leveraging cloud computing, AI, data analytics, and custom software development.
                </p>
                <motion.div 
                  className="w-0 h-0.5 bg-gradient-to-r from-green-500 to-emerald-400 mt-6 group-hover:w-full transition-all duration-500"
                  initial={false}
                  whileHover={{ width: "100%" }}
                />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Values Section */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-gray-900 rounded-3xl p-12 mb-16 border border-gray-800"
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <div className="inline-flex items-center gap-4 mb-6">
                <div className="w-12 h-px bg-gradient-to-r from-transparent to-green-500" />
                <span className="text-green-400 font-semibold tracking-wider">OUR VALUES</span>
                <div className="w-12 h-px bg-gradient-to-l from-transparent to-green-500" />
              </div>
              <h2 className="text-4xl font-bold text-white mb-4">Our Values</h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Innovation",
                  description: "Constantly pushing boundaries with creative solutions",
                  icon: (
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  ),
                },
                {
                  title: "Collaboration",
                  description: "Working together to achieve exceptional results",
                  icon: (
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  ),
                },
                {
                  title: "Excellence",
                  description: "Delivering quality in every project we undertake",
                  icon: (
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  ),
                },
              ].map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10 }}
                  className="text-center group"
                >
                  <div className="relative w-20 h-20 mx-auto mb-6">
                    <motion.div 
                      className="absolute inset-0 bg-gradient-to-br from-green-500 to-emerald-400 rounded-full blur group-hover:blur-lg transition-all duration-300 opacity-20"
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />
                    <div className="relative w-20 h-20 rounded-full bg-gray-800 border border-green-500/30 flex items-center justify-center group-hover:border-green-500/50 transition-all duration-300">
                      {value.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-green-300 transition-colors duration-300">
                    {value.title}
                  </h3>
                  <p className="text-gray-400">{value.description}</p>
                  <motion.div 
                    className="mt-4 mx-auto w-0 h-0.5 bg-gradient-to-r from-green-500 to-emerald-400 group-hover:w-8 transition-all duration-300"
                    initial={false}
                    whileHover={{ width: "2rem" }}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Our Story */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-4 mb-6">
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-green-500" />
              <span className="text-green-400 font-semibold tracking-wider">OUR STORY</span>
              <div className="w-12 h-px bg-gradient-to-l from-transparent to-green-500" />
            </div>
            
            <h2 className="text-4xl font-bold text-white mb-8">Our Story</h2>
            
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="relative max-w-4xl mx-auto"
            >
              {/* Background decoration */}
              <motion.div 
                className="absolute -top-6 -left-6 w-12 h-12 border border-green-500/20 rounded-lg"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
              <motion.div 
                className="absolute -bottom-6 -right-6 w-8 h-8 border border-emerald-400/20 rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              
              {/* Story content */}
              <div className="relative bg-gray-900 rounded-2xl p-10 border border-gray-800">
                <p className="text-gray-300 leading-relaxed text-lg text-left">
                  Founded in Visakhapatnam, India, VRC Pvt. Ltd emerged from a vision to bridge the gap 
                  between traditional businesses and modern technology. Our founders, M. Vishwananth and V. Hemanth, 
                  combined their expertise and passion to create a company that not only delivers exceptional IT 
                  solutions but also fosters innovation and growth. Today, we're proud to be working on multiple 
                  cutting-edge projects that are shaping the future of technology in India and beyond.
                </p>
                
                {/* Animated decorative elements */}
                <div className="flex justify-center mt-8 gap-4">
                  <motion.div 
                    className="w-3 h-3 bg-green-500 rounded-full"
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                  <motion.div 
                    className="w-3 h-3 bg-emerald-400 rounded-full"
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
                  />
                  <motion.div 
                    className="w-3 h-3 bg-green-500 rounded-full"
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.4 }}
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}