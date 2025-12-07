import React from 'react';
import Layout from '../components/Layout';
import { motion } from 'framer-motion';

export default function DataAnalytics() {
  const whatWeOffer = [
    "Business Intelligence Dashboards",
    "Predictive Analytics",
    "Data Visualization",
    "Real-time Reporting",
    "Custom Analytics Solutions"
  ];

  const keyBenefits = [
    "Improved decision-making accuracy",
    "Identify trends and patterns",
    "Optimize operations",
    "Reduce costs",
    "Competitive advantage"
  ];

  const tools = ["Power BI", "Tableau", "Python", "R", "SQL", "Apache Spark"];

  return (
    <Layout>
      {/* Hero Header */}
      <div className="relative min-h-[500px] flex items-center justify-center overflow-hidden bg-black">
        {/* Particle Background */}
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-purple-500/20 rounded-full"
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

        {/* Background Image with Gradient */}
        <div 
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.7)), url('https://d64gsuwffb70l.cloudfront.net/690c219a19a0ec48138817e9_1762402781875_c1f2318e.webp')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4"
        >
          <div className="relative inline-block mb-6">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-400 blur-3xl opacity-30 rounded-full" />
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-purple-400 via-pink-300 to-purple-500 bg-clip-text text-transparent relative">
              Data Analytics
            </h1>
          </div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xl md:text-2xl text-gray-300"
          >
            Transform Data Into Actionable Insights
          </motion.p>
        </motion.div>
      </div>

      {/* Main Content */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          {/* Intro Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="inline-flex items-center gap-4 mb-6">
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-purple-500" />
              <span className="text-purple-400 font-semibold tracking-wider">DATA INSIGHTS</span>
              <div className="w-12 h-px bg-gradient-to-l from-transparent to-purple-500" />
            </div>
            
            <h2 className="text-4xl font-bold text-white mb-6">
              Data-Driven Decision Making
            </h2>
            <p className="text-gray-300 leading-relaxed text-lg max-w-4xl">
              Unlock the power of your data with our comprehensive analytics solutions. We help businesses 
              collect, process, and analyze data to gain valuable insights that drive strategic decisions 
              and business growth.
            </p>
          </motion.div>

          {/* Services Grid */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16"
          >
            {/* What We Offer */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-gray-900 to-gray-950 p-8 rounded-2xl border border-gray-800"
            >
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-400/10 flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold bg-gradient-to-r from-purple-400 to-pink-300 bg-clip-text text-transparent">
                  What We Offer
                </h3>
              </div>
              
              <ul className="space-y-4">
                {whatWeOffer.map((item, index) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start group hover:translate-x-2 transition-all duration-300"
                  >
                    <motion.span 
                      className="text-purple-400 mr-3 mt-1 text-lg group-hover:scale-125 transition-transform duration-300"
                      animate={{ rotate: [0, 10, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                    >
                      •
                    </motion.span>
                    <span className="text-gray-300 group-hover:text-white transition-colors duration-300">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Key Benefits */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-gray-900 to-gray-950 p-8 rounded-2xl border border-gray-800"
            >
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-400/10 flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold bg-gradient-to-r from-purple-400 to-pink-300 bg-clip-text text-transparent">
                  Key Benefits
                </h3>
              </div>
              
              <ul className="space-y-4">
                {keyBenefits.map((item, index) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start group hover:translate-x-2 transition-all duration-300"
                  >
                    <motion.span 
                      className="text-purple-400 mr-3 mt-1 text-lg group-hover:scale-125 transition-transform duration-300"
                      animate={{ rotate: [0, 10, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                    >
                      •
                    </motion.span>
                    <span className="text-gray-300 group-hover:text-white transition-colors duration-300">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>

          {/* Tools & Platforms Section */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-gray-900 to-gray-950 p-12 rounded-3xl border border-gray-800"
          >
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-4 mb-6">
                <div className="w-12 h-px bg-gradient-to-r from-transparent to-purple-500" />
                <span className="text-purple-400 font-semibold tracking-wider">TECHNOLOGY STACK</span>
                <div className="w-12 h-px bg-gradient-to-l from-transparent to-purple-500" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">Tools & Platforms</h3>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Leverage the most powerful analytics tools in the industry
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              {tools.map((tool, index) => (
                <motion.span
                  key={tool}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="px-6 py-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/10 border border-purple-500/30 hover:border-purple-400 hover:bg-gradient-to-br hover:from-purple-500/30 hover:to-pink-500/20 transition-all duration-300 cursor-default shadow-lg hover:shadow-purple-500/20"
                >
                  <span className="font-semibold text-gray-300 hover:text-white transition-colors duration-300">
                    {tool}
                  </span>
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="bg-gradient-to-br from-gray-900 to-black py-16 border-t border-gray-800"
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold text-white mb-6">
            Ready to Unlock Insights from Your Data?
          </h3>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Let's discuss how data analytics can transform your business decisions.
          </p>
          <a href="/contact">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-600 text-white font-semibold hover:from-pink-600 hover:to-purple-500 transition-all duration-300"
            >
              Start Analytics Consultation
            </motion.button>
          </a>
        </div>
      </motion.div>
    </Layout>
  );
}