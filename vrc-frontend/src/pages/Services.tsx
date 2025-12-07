import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { motion } from 'framer-motion';

const services = [
  { 
    title: 'Cloud Services', 
    desc: 'Scalable cloud infrastructure and migration solutions', 
    img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2072&q=80', 
    link: '/services/cloud',
    icon: '☁️'
  },
  { 
    title: 'Web Development', 
    desc: 'Custom web applications and responsive websites', 
    img: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', 
    link: '/services/webdev',
    icon: '🌐'
  },
  { 
    title: 'Data Analytics', 
    desc: 'Business intelligence and data-driven insights', 
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', 
    link: '/services/data',
    icon: '📊'
  },
  { 
    title: 'AI Solutions', 
    desc: 'Machine learning and artificial intelligence integration', 
    img: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80', 
    link: '/services/ai',
    icon: '🤖'
  }
];

const benefits = [
  { title: 'Expert Team', description: 'Skilled professionals with deep industry expertise', icon: '👨‍💻' },
  { title: 'Proven Track Record', description: 'Successfully delivered projects across multiple domains', icon: '🏆' },
  { title: '24/7 Support', description: 'Round-the-clock assistance for all your needs', icon: '🛡️' }
];

export default function Services() {
  return (
    <Layout>
      {/* Hero Header */}
      <div className="relative min-h-[400px] flex items-center justify-center overflow-hidden bg-black">
        {/* Particle Background */}
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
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
          className="relative z-10 text-center px-4"
        >
          <div className="relative inline-block mb-6">
            <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-400 blur-3xl opacity-30 rounded-full" />
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-green-400 via-emerald-300 to-green-500 bg-clip-text text-transparent relative">
              Our Services
            </h1>
          </div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xl md:text-2xl text-gray-300"
          >
            Comprehensive IT Solutions for Modern Businesses
          </motion.p>
        </motion.div>
      </div>

      {/* Services Grid */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <div className="inline-flex items-center gap-4 mb-6">
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-green-500" />
              <span className="text-green-400 font-semibold tracking-wider">WHAT WE OFFER</span>
              <div className="w-12 h-px bg-gradient-to-l from-transparent to-green-500" />
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <Link to={service.link} className="block group">
                  <div className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 hover:border-green-500/50 transition-all duration-300 relative">
                    {/* Service Image */}
                    <div className="relative h-64 overflow-hidden">
                      <motion.img 
                        src={service.img} 
                        alt={service.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        whileHover={{ scale: 1.1 }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                      
                      {/* Icon Overlay */}
                      <div className="absolute top-4 left-4">
                        <motion.div 
                          className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500/30 to-emerald-400/20 backdrop-blur-sm flex items-center justify-center"
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.6 }}
                        >
                          <span className="text-2xl">{service.icon}</span>
                        </motion.div>
                      </div>
                    </div>

                    {/* Service Content */}
                    <div className="p-8">
                      <div className="flex items-start justify-between mb-4">
                        <h3 className="text-2xl font-bold text-white group-hover:text-green-300 transition-colors duration-300">
                          {service.title}
                        </h3>
                        <motion.div 
                          className="text-green-400"
                          whileHover={{ x: 5 }}
                          transition={{ type: "spring" }}
                        >
                          →
                        </motion.div>
                      </div>
                      <p className="text-gray-400 mb-6 leading-relaxed">
                        {service.desc}
                      </p>
                      
                      <div className="flex items-center">
                        <span className="text-green-400 font-semibold group-hover:underline mr-2">
                          Learn More
                        </span>
                        <motion.div 
                          animate={{ x: [0, 5, 0] }}
                          transition={{ repeat: Infinity, duration: 1.5 }}
                        >
                          →
                        </motion.div>
                      </div>
                    </div>

                    {/* Hover Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 to-emerald-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose VRC Section */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-4 mb-6">
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-green-500" />
              <span className="text-green-400 font-semibold tracking-wider">OUR ADVANTAGE</span>
              <div className="w-12 h-px bg-gradient-to-l from-transparent to-green-500" />
            </div>
            
            <h2 className="text-4xl font-bold text-white mb-8">Why Choose VRC?</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Discover what sets us apart in delivering exceptional IT solutions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-gray-900 p-8 rounded-2xl border border-gray-800 hover:border-green-500/30 transition-all duration-300 group"
              >
                <div className="text-center">
                  {/* Icon Container */}
                  <motion.div 
                    className="w-16 h-16 mx-auto mb-6 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-400/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                    whileHover={{ rotate: 10 }}
                  >
                    <span className="text-3xl">{benefit.icon}</span>
                  </motion.div>
                  
                  <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-green-300 transition-colors duration-300">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-400">
                    {benefit.description}
                  </p>
                  
                  {/* Animated Indicator */}
                  <motion.div 
                    className="mt-6 mx-auto w-0 h-0.5 bg-gradient-to-r from-green-500 to-emerald-400 group-hover:w-12 transition-all duration-500"
                    initial={false}
                    whileHover={{ width: "3rem" }}
                  />
                </div>
                
                {/* Decorative Corner */}
                <div className="absolute top-4 right-4 w-3 h-3 border-t border-r border-green-500/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 w-3 h-3 border-b border-l border-emerald-400/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>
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
            Ready to Transform Your Business?
          </h3>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Let's discuss how our comprehensive IT services can drive innovation and growth for your organization.
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block"
          >
            <Link 
              to="/contact" 
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold hover:from-emerald-600 hover:to-green-500 transition-all duration-300 inline-flex items-center gap-2"
            >
              Get Started Today
              <motion.span 
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                →
              </motion.span>
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </Layout>
  );
}