import React from 'react';
import Layout from '../components/Layout';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function WebDev() {
  const navigate = useNavigate();
  
  const services = [
    {
      title: "Responsive Design",
      description: "Optimized for all devices and screen sizes",
      icon: "📱"
    },
    {
      title: "Fast Performance",
      description: "Lightning-fast load times and smooth interactions",
      icon: "⚡"
    },
    {
      title: "SEO Optimized",
      description: "Built with search engine visibility in mind",
      icon: "🔍"
    }
  ];

  const techStack = [
    { name: "React", letter: "R" },
    { name: "Node.js", letter: "N" },
    { name: "Python", letter: "P" },
    { name: "TypeScript", letter: "T" }
  ];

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
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.7)), url('https://d64gsuwffb70l.cloudfront.net/690c219a19a0ec48138817e9_1762402781119_c53f019b.webp')`,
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
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-400 blur-3xl opacity-30 rounded-full" />
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 via-indigo-300 to-blue-500 bg-clip-text text-transparent relative">
              Web Development
            </h1>
          </div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xl md:text-2xl text-gray-300"
          >
            Custom Web Solutions That Drive Results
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
              <span className="text-blue-400 font-semibold tracking-wider">WEB EXPERTISE</span>
              <div className="w-12 h-px bg-gradient-to-l from-transparent to-blue-500" />
            </div>
            
            <h2 className="text-4xl font-bold text-white mb-6">
              Building Modern Web Experiences
            </h2>
            
            <p className="text-gray-300 leading-relaxed text-lg max-w-4xl">
              We create responsive, user-friendly websites and web applications that not only look great 
              but also deliver exceptional performance and functionality. From simple landing pages to 
              complex enterprise applications, we've got you covered.
            </p>
          </motion.div>

          {/* Services Grid */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
          >
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="bg-gradient-to-br from-gray-900 to-gray-950 p-8 rounded-2xl border border-gray-800 hover:border-blue-500/50 transition-all duration-300 group text-center"
              >
                <motion.div 
                  className="text-5xl mb-6"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                >
                  {service.icon}
                </motion.div>
                
                <h3 className="text-xl font-semibold mb-4 text-white group-hover:text-blue-300 transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                  {service.description}
                </p>
                
                <motion.div 
                  className="mt-6 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-400 group-hover:w-full transition-all duration-500 mx-auto"
                  initial={false}
                  whileHover={{ width: "50%" }}
                />
              </motion.div>
            ))}
          </motion.div>

          {/* Tech Stack Section */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white p-12 rounded-3xl border border-gray-800 shadow-2xl"
          >
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-4 mb-6">
                <div className="w-12 h-px bg-gradient-to-r from-transparent to-blue-500" />
                <span className="text-blue-400 font-semibold tracking-wider">TECH STACK</span>
                <div className="w-12 h-px bg-gradient-to-l from-transparent to-blue-500" />
              </div>
              
              <h3 className="text-3xl font-bold mb-4 text-white">Our Tech Stack</h3>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Leveraging modern technologies for cutting-edge web solutions
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {techStack.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="text-center group"
                >
                  <motion.div 
                    className="bg-gradient-to-br from-blue-500/20 to-indigo-400/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-500/30 group-hover:border-blue-400/50 transition-all duration-300"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="bg-gradient-to-br from-blue-500 to-indigo-600 w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-blue-500/30">
                      {tech.letter}
                    </div>
                  </motion.div>
                  
                  <p className="text-gray-300 group-hover:text-white transition-colors duration-300 font-semibold">
                    {tech.name}
                  </p>
                </motion.div>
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
            Ready to Build Your Web Solution?
          </h3>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Let's discuss how we can create a custom web application that meets your specific needs.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/contact')}
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold hover:from-indigo-600 hover:to-blue-500 transition-all duration-300"
          >
            Start Web Development Consultation
          </motion.button>
        </div>
      </motion.div>
    </Layout>
  );
}