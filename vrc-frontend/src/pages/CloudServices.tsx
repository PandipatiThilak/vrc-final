import React from 'react';
import Layout from '../components/Layout';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function CloudServices() {
  const navigate = useNavigate();
  
  const services = [
    { 
      title: "Cloud Migration", 
      items: ["Assessment and planning", "Seamless data transfer", "Minimal downtime", "Post-migration support"] 
    },
    { 
      title: "Infrastructure Management", 
      items: ["24/7 monitoring", "Auto-scaling capabilities", "Security and compliance", "Performance optimization"] 
    },
  ];

  const technologies = ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes"];

  const handleConsultationClick = () => {
    navigate('/contact');
  };

  return (
    <Layout>
      {/* Hero Header */}
      <div className="relative min-h-[500px] flex items-center justify-center overflow-hidden bg-black">
        {/* Particle Background */}
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-blue-500/20 rounded-full"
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
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.7)), url('https://d64gsuwffb70l.cloudfront.net/690c219a19a0ec48138817e9_1762402780383_cecffa5f.webp')`,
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
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-400 blur-3xl opacity-30 rounded-full" />
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent relative">
              Cloud Services
            </h1>
          </div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xl md:text-2xl text-gray-300"
          >
            Scalable, Secure, and Reliable Cloud Solutions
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
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-blue-500" />
              <span className="text-blue-400 font-semibold tracking-wider">CLOUD EXPERTISE</span>
              <div className="w-12 h-px bg-gradient-to-l from-transparent to-blue-500" />
            </div>
            
            <h2 className="text-4xl font-bold text-white mb-6">
              Our Cloud Approach
            </h2>
            <p className="text-gray-300 leading-relaxed text-lg max-w-4xl">
              At VRC, we help businesses leverage the power of cloud computing to enhance scalability, reduce costs, 
              and improve operational efficiency. Our cloud services encompass everything from infrastructure setup 
              to migration and ongoing management.
            </p>
          </motion.div>

          {/* Services Grid */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16"
          >
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="bg-gray-900 p-8 rounded-2xl border border-gray-800 hover:border-blue-500/50 transition-all duration-300 group"
              >
                <div className="relative mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-400/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                  </div>
                  <motion.div 
                    className="absolute top-0 right-0 w-4 h-4 border border-blue-500/30 rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  />
                </div>
                
                <h3 className="text-xl font-semibold mb-6 text-white group-hover:text-blue-300 transition-colors duration-300">
                  {service.title}
                </h3>
                
                <ul className="space-y-3">
                  {service.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full" />
                      <span className="text-gray-300 hover:text-white transition-colors duration-300">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
                
                <motion.div 
                  className="mt-6 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-400 group-hover:w-full transition-all duration-500"
                  initial={false}
                  whileHover={{ width: "100%" }}
                />
              </motion.div>
            ))}
          </motion.div>

          {/* Technologies Section */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-gray-900 to-gray-950 border border-gray-800 p-12 rounded-3xl mb-16"
          >
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-4 mb-6">
                <div className="w-12 h-px bg-gradient-to-r from-transparent to-blue-500" />
                <span className="text-blue-400 font-semibold tracking-wider">TECHNOLOGIES</span>
                <div className="w-12 h-px bg-gradient-to-l from-transparent to-blue-500" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">Technologies We Work With</h3>
              <p className="text-gray-400 max-w-2xl mx-auto">
                We leverage the latest cloud technologies to deliver optimal solutions
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              {technologies.map((tech, index) => (
                <motion.div
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="px-8 py-4 rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 hover:border-blue-500/50 hover:bg-gradient-to-br hover:from-blue-500/20 hover:to-cyan-500/20 transition-all duration-300 group cursor-pointer"
                >
                  <span className="font-semibold text-xl text-gray-300 group-hover:text-white group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-cyan-300 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                    {tech}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Additional Cloud Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-4 mb-6">
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-blue-500" />
              <span className="text-blue-400 font-semibold tracking-wider">CLOUD BENEFITS</span>
              <div className="w-12 h-px bg-gradient-to-l from-transparent to-blue-500" />
            </div>
            
            <h3 className="text-3xl font-bold mb-8 text-white">Why Choose Our Cloud Solutions?</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: "Cost Efficiency", desc: "Reduce infrastructure costs with pay-as-you-go pricing models" },
                { title: "Scalability", desc: "Easily scale resources up or down based on demand" },
                { title: "Security", desc: "Enterprise-grade security with compliance and monitoring" }
              ].map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="p-6 rounded-xl bg-gray-800/30 border border-gray-700 hover:border-blue-500/30 transition-all duration-300"
                >
                  <h4 className="text-lg font-semibold mb-3 text-blue-300">{benefit.title}</h4>
                  <p className="text-gray-400 text-sm">{benefit.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section - Updated with navigation and AI Solutions style */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="bg-gradient-to-br from-gray-900 to-black py-16 border-t border-gray-800"
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold text-white mb-6">
            Ready to Transform Your Cloud Infrastructure?
          </h3>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Let's discuss how cloud computing can drive innovation and efficiency in your organization.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleConsultationClick}
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold hover:from-emerald-600 hover:to-green-500 transition-all duration-300"
          >
            Start Cloud Consultation
          </motion.button>
        </div>
      </motion.div>
    </Layout>
  );
}