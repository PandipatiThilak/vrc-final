import React from 'react';
import Layout from '../components/Layout';
import { motion } from 'framer-motion';

const projects = [
  {
    id: 1,
    name: 'Automatic self driving car',
    category: 'AI & Robotics',
    desc: 'Building a self-driving car system using AI, sensors, and computer vision for real-time decision-making. Creating an intelligent robotic car that adapts to complex Indian traffic conditions. Integrating automation and robotics for next-generation autonomous mobility in India.Designing a smart vehicle capable of lane detection, obstacle avoidance, and traffic sign recognition. Developing a cost-effective self-driving solution tailored for Indian roads and infrastructure. Building an AI-powered robotic car for urban mobility and transportation innovation.',
    img: 'https://i.ibb.co/6RXBnNKN/Screenshot-2025-11-07-095812.jpg',
    tech: ['AI', 'Machine Learning', 'TensorFlow', 'PyTorchs'],
    status: 'In Progress'
  },
  {
    id: 2,
    name: 'AGI (Artificial General Intelligence)',
    category: 'AI & Analytics',
    desc: 'AGI (Artificial General Intelligence) project — you can pick or adapt based on your use: Developing a next-generation AGI model capable of learning and reasoning across multiple domains. Building an intelligent system that mimics human understanding, logic, and decision-making.Creating a unified AI framework for autonomous problem-solving and adaptive learning. Researching AGI algorithms that integrate perception, reasoning, and creativity. Designing a self-learning AI that continuously improves through experience and data. Developing a human-like AI assistant capable of general cognitive tasks. Implementing AGI-driven solutions for automation, analytics, and innovation.',
    img: 'https://i.ibb.co/zVGkJZtw/Screenshot-2025-11-07-100931.jpg',
    tech: ['Machine Learning & Deep Learning Frameworks', 'Reinforcement Learning (RL)', 'Cognitive Architecture / Multi-Agent Systems'],
    status: 'In Progress'
  },
  {
    id: 3,
    name: 'Ai Farming',
    category: 'Web Development realistic drone animations into live or recorded video scenes',
    desc: 'Custom web application suite for educational institution including student portal, learning management system, and administrative dashboard.',
    img: 'https://i.ibb.co/bgG6g9v9/Screenshot-2025-11-07-101304.jpg',
    tech: ['Internet of Things (IoT) & Sensors', 'Artificial Intelligence & Machine Learning', 'Cloud Computing & Data Visualization'],
    status: 'In Progress'
  },
  {
    id: 4,
    name: 'Drone Technology',
    category: '',
    desc: 'Data transformation and ETL pipeline system for healthcare provider, enabling seamless integration of multiple data sources and real-time reporting.',
    img: 'https://i.ibb.co/Y7wWB121/Screenshot-2025-11-07-102225.jpg',
    tech: ['Embedded Systems & Control (Hardware + Firmware)', 'Artificial Intelligence & Computer Vision', 'AzureCloud & Communication Systems'],
    status: 'In Progress'
  }
];

export default function Projects() {
  return (
    <Layout>
      {/* Hero Header */}
      <div className="relative min-h-[500px] flex items-center justify-center overflow-hidden bg-black">
        {/* Particle Background */}
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-teal-500/20 rounded-full"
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

        {/* Background Gradient */}
        <div 
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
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
            <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-cyan-400 blur-3xl opacity-30 rounded-full" />
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-teal-400 via-cyan-300 to-teal-500 bg-clip-text text-transparent relative">
              Our Projects
            </h1>
          </div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xl md:text-2xl text-gray-300"
          >
            Building the Future, One Project at a Time
          </motion.p>
        </motion.div>
      </div>

      {/* Main Content */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          {/* Projects Grid */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12"
          >
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="bg-gradient-to-br from-gray-900 to-gray-950 rounded-2xl shadow-2xl overflow-hidden border border-gray-800 hover:border-teal-500/50 transition-all duration-300 group"
              >
                {/* Project Image */}
                <motion.div 
                  className="relative overflow-hidden h-64"
                  whileHover={{ scale: 1.02 }}
                >
                  <img 
                    src={project.img} 
                    alt={project.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </motion.div>
                
                {/* Project Content */}
                <div className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-teal-300 transition-colors duration-300">
                        {project.name}
                      </h3>
                      {project.category && (
                        <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                          {project.category}
                        </p>
                      )}
                    </div>
                    <motion.span 
                      className="bg-gradient-to-r from-teal-500 to-cyan-600 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg shadow-teal-500/20"
                      whileHover={{ scale: 1.1 }}
                    >
                      {project.status}
                    </motion.span>
                  </div>
                  
                  <p className="text-gray-400 mb-6 group-hover:text-gray-300 transition-colors duration-300">
                    {project.desc}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: 0.3 + techIndex * 0.05 }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.1, y: -2 }}
                        className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 text-gray-300 px-3 py-1 rounded-full text-sm border border-gray-700 hover:border-teal-500/50 hover:text-white transition-all duration-300 cursor-default"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="bg-gradient-to-br from-gray-900 to-black py-20 border-t border-gray-800"
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-4 mb-6">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-teal-500" />
            <span className="text-teal-400 font-semibold tracking-wider">START A PROJECT</span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-teal-500" />
          </div>
          
          <h2 className="text-3xl font-bold mb-8 text-white">Want to Start a Project?</h2>
          
          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
            We're always excited to take on new challenges. Let's discuss how we can help bring your vision to life.
          </p>
          
          <motion.a
            href="/contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-600 text-white font-semibold hover:from-cyan-600 hover:to-teal-500 transition-all duration-300 inline-block shadow-lg hover:shadow-teal-500/20"
          >
            Get In Touch
          </motion.a>
        </div>
      </motion.div>
    </Layout>
  );
}