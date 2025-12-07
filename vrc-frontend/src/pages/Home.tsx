import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { motion } from "framer-motion";

const projects = [
  {
    id: 1,
    name: "Automatic self driving car",
    desc: "Developing an autonomous vehicle designed to navigate Indian roads safely and efficiently.",
    img: "https://i.ibb.co/6RXBnNKN/Screenshot-2025-11-07-095812.jpg",
    tags: ["AI", "Robotics", "IoT"]
  },
  {
    id: 2,
    name: "AGI (Artificial General Intelligence)",
    desc: "Developing a next-generation AGI model capable of learning and reasoning across multiple domains.",
    img: "https://i.ibb.co/zVGkJZtw/Screenshot-2025-11-07-100931.jpg",
    tags: ["AI", "ML", "Deep Learning"]
  },
  {
    id: 3,
    name: "AI Farming",
    desc: "Developing an AI-powered farming app that helps farmers monitor crops and predict yields.",
    img: "https://i.ibb.co/bgG6g9v9/Screenshot-2025-11-07-101304.jpg",
    tags: ["IoT", "AI", "Agriculture"]
  },
  {
    id: 4,
    name: "Drone Technology",
    desc: "Developing a smart flying drone for real-time video capture and on-screen tracking.",
    img: "https://i.ibb.co/Y7wWB121/Screenshot-2025-11-07-102225.jpg",
    tags: ["Robotics", "AI", "Computer Vision"]
  },
];

const founders = [
  {
    name: "M. Vishwananth",
    role: "Founder & CEO",
    img: "https://i.ibb.co/v617HtV7/Whats-App-Image-2025-11-06-at-10-43-35-7b8a6e12.jpg",
    linkedin: "https://www.linkedin.com/in/vishwanath-m-62737825a",
    bio: "Visionary leader with expertise in AI and emerging technologies"
  },
  {
    name: "V. Hemanth",
    role: "Co-Founder",
    img: "https://i.ibb.co/xQvJFzr/Whats-App-Image-2025-11-06-at-10-43-15-41129405.jpg",
    linkedin: "",
    bio: "Strategic innovator specializing in product development"
  },
];

function TeamCarousel({ members, interval = 9000 }: { members: any[]; interval?: number }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!members || members.length === 0) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % members.length);
    }, interval);
    return () => clearInterval(id);
  }, [members, interval]);

  if (!members || members.length === 0) return null;

  return (
    <div className="mt-12">
      <h3 className="text-3xl font-bold text-center mb-8 text-white">Our Core Team</h3>
      <div className="max-w-6xl mx-auto">
        <div className="relative h-72">
          {members.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ 
                opacity: i === index ? 1 : 0,
                scale: i === index ? 1 : 0.9,
              }}
              transition={{ duration: 0.7 }}
              className="absolute inset-0"
            >
              <div className="bg-gray-900 rounded-2xl shadow-2xl p-8 text-center mx-2 h-full flex flex-col items-center justify-center border border-green-500/20">
                {m.img ? (
                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    className="relative"
                  >
                    <img 
                      src={m.img} 
                      alt={m.name} 
                      className="w-36 h-36 rounded-full mx-auto mb-4 object-cover border-4 border-green-500/30 shadow-lg" 
                    />
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">✓</span>
                    </div>
                  </motion.div>
                ) : (
                  <div className="w-36 h-36 rounded-full mx-auto mb-4 flex items-center justify-center bg-gray-800 text-4xl text-green-500 border-4 border-green-500/30">
                    {m.name[0]}
                  </div>
                )}
                <h4 className="text-xl font-bold text-white mb-1">{m.name}</h4>
                <p className="text-green-400 font-medium mb-2">{m.role}</p>
                {m.bio && <p className="text-gray-400 text-sm">{m.bio}</p>}
              </div>
            </motion.div>
          ))}
        </div>
        {/* Dots indicator */}
        <div className="flex justify-center mt-8 space-x-2">
          {members.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                i === index ? 'bg-green-500 w-8' : 'bg-gray-700 hover:bg-gray-600'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Home(): JSX.Element {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <Layout>
      {/* Animated Background Gradient */}
      <div 
        className="fixed inset-0 z-0 bg-black"
        style={{
          background: `radial-gradient(600px at ${mousePosition.x}px ${mousePosition.y}px, rgba(16, 185, 129, 0.1), transparent 50%)`,
        }}
      />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
        {/* Particle Background */}
        <div className="absolute inset-0">
          {Array.from({ length: 30 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-green-500/20 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.2, 0.4, 0.2],
              }}
              transition={{
                duration: 2 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Glowing Logo */}
            <div className="relative inline-block mb-8">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-400 blur-3xl opacity-30 rounded-full" />
              <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-green-400 via-emerald-300 to-green-500 bg-clip-text text-transparent relative">
                VRC Pvt. Ltd
              </h1>
            </div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-3xl md:text-5xl font-semibold text-white mb-4"
            >
              Innovating Tomorrow
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto"
            >
              Building Smart IT Solutions for a Smarter Future
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            >
              <Link 
                to="/services" 
                className="group relative px-10 py-4 rounded-xl overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-600 group-hover:from-emerald-600 group-hover:to-green-500 transition-all duration-300" />
                <div className="absolute inset-0.5 bg-black rounded-xl" />
                <span className="relative text-lg font-bold text-transparent bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text">
                  Explore Services
                </span>
                <div className="absolute inset-0 border border-green-500/30 rounded-xl group-hover:border-green-400/50 transition-colors" />
              </Link>
              
              <Link 
                to="/contact" 
                className="group relative px-10 py-4 rounded-xl border-2 border-green-500/50 hover:border-green-400 transition-all duration-300"
              >
                <span className="text-lg font-bold text-white">
                  Contact Us
                </span>
                <motion.div 
                  className="absolute -right-2 top-1/2 transform -translate-y-1/2 w-0 h-0 border-t-4 border-b-4 border-l-8 border-transparent border-l-green-400"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                />
              </Link>
            </motion.div>
          </motion.div>
        </div>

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
      </section>

      {/* Company Overview */}
      <section className="py-32 relative bg-black">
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
              <span className="text-green-400 font-semibold tracking-wider">WHO WE ARE</span>
              <div className="w-12 h-px bg-gradient-to-l from-transparent to-green-500" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Building <span className="text-green-400">Digital Excellence</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              VRC Pvt. Ltd is a dynamic IT startup based in Visakhapatnam, India. We specialize in delivering cutting-edge technology solutions
              that empower businesses to thrive in the digital age. With expertise in cloud computing, web development, data analytics, and
              artificial intelligence, we're committed to innovation and excellence.
            </p>
          </motion.div>

          {/* Stats Grid */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12"
          >
            {[
              { value: "4", label: "Active Projects", icon: "🚀" },
              { value: "2", label: "Founders", icon: "👥" },
              { value: "100%", label: "Client Satisfaction", icon: "🎯" },
              { value: "24/7", label: "Support", icon: "🛡️" },
            ].map((stat, index) => (
              <div 
                key={index}
                className="group relative p-8 rounded-2xl bg-gray-900/80 backdrop-blur-sm border border-gray-800 hover:border-green-500/30 transition-all duration-300 hover:scale-[1.02]"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
                <div className="text-5xl font-bold bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-300 font-medium">{stat.label}</div>
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Current Projects */}
      <section className="py-32 relative bg-black">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-4 mb-6">
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-green-500" />
              <span className="text-green-400 font-semibold tracking-wider">CURRENT PROJECTS</span>
              <div className="w-12 h-px bg-gradient-to-l from-transparent to-green-500" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Our <span className="text-green-400">Innovations</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-2xl bg-gray-900 border border-gray-800 hover:border-green-500/30 transition-all duration-300"
              >
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={project.img} 
                    alt={project.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-semibold text-white group-hover:text-green-300 transition-colors">
                      {project.name}
                    </h3>
                    <motion.div 
                      className="text-green-400"
                      whileHover={{ scale: 1.2, rotate: 90 }}
                      transition={{ type: "spring" }}
                    >
                      →
                    </motion.div>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {project.desc}
                  </p>
                </div>

                {/* Tags */}
                <div className="px-6 pb-6 flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span 
                      key={tag}
                      className="px-3 py-1 text-xs font-medium bg-green-500/10 text-green-300 rounded-full border border-green-500/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 to-emerald-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <Link 
              to="/projects" 
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gray-900 border border-gray-700 hover:border-green-500/50 transition-all group"
            >
              <span className="text-lg font-bold text-white group-hover:text-green-300 transition-colors">
                View All Projects
              </span>
              <motion.div 
                className="text-green-400"
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                →
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="py-32 relative bg-black">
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
              <span className="text-green-400 font-semibold tracking-wider">MEET OUR FOUNDERS</span>
              <div className="w-12 h-px bg-gradient-to-l from-transparent to-green-500" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Our <span className="text-green-400">Leadership</span>
            </h2>
          </motion.div>

          {/* Founders Grid - Same layout as original */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto place-items-center">
            {/* CEO */}
            {founders.slice(0, 1).map((founder, index) => (
              <motion.div
                key={founder.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-gray-900 rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition w-full border border-gray-800 hover:border-green-500/30"
              >
                <img 
                  src={founder.img} 
                  alt={founder.name} 
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-green-500/30"
                />
                <h3 className="text-2xl font-semibold mb-2 text-white">{founder.name}</h3>
                <p className="text-green-400 mb-4">{founder.role}</p>
                {founder.linkedin && (
                  <a 
                    href={founder.linkedin} 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-green-500 hover:text-green-300 font-semibold transition-colors inline-flex items-center gap-2"
                  >
                    Connect on LinkedIn
                    <span className="text-lg">→</span>
                  </a>
                )}
              </motion.div>
            ))}

            {/* Co-Founder */}
            {founders.slice(1, 2).map((co, index) => (
              <motion.div
                key={co.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: (index + 1) * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-gray-900 rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition w-full border border-gray-800 hover:border-green-500/30"
              >
                <img 
                  src={co.img} 
                  alt={co.name} 
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-green-500/30"
                />
                <h3 className="text-2xl font-semibold mb-2 text-white">{co.name}</h3>
                <p className="text-green-400 mb-4">{co.role}</p>
                {co.linkedin && (
                  <a 
                    href={co.linkedin} 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-green-500 hover:text-green-300 font-semibold transition-colors inline-flex items-center gap-2"
                  >
                    Connect on LinkedIn
                    <span className="text-lg">→</span>
                  </a>
                )}
              </motion.div>
            ))}
          </div>

          {/* Team Carousel */}
          <TeamCarousel members={founders} />
        </div>
      </section>
    </Layout>
  );
}