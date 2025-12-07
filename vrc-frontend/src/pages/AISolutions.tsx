import React from 'react';
import Layout from '../components/Layout';
import { motion } from 'framer-motion';

export default function AISolutions() {
  const useCases = [
    { title: "Predictive Maintenance", description: "Anticipate equipment failures before they occur" },
    { title: "Customer Insights", description: "Understand customer behavior and preferences" },
    { title: "Process Automation", description: "Automate repetitive tasks and workflows" },
    { title: "Fraud Detection", description: "Identify anomalies and suspicious activities" },
  ];

  const frameworks = ["TensorFlow", "PyTorch", "Scikit-learn", "OpenCV", "Keras"];

  const solutions = [
    { title: "Machine Learning", description: "Custom ML models for prediction, classification, and optimization" },
    { title: "NLP", description: "Natural language processing for chatbots and text analysis" },
    { title: "Computer Vision", description: "Image recognition and video analysis solutions" },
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

        {/* Background Gradient */}
        <div 
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4"
        >
          <div className="relative inline-block mb-6">
            <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-400 blur-3xl opacity-30 rounded-full" />
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-green-400 via-emerald-300 to-green-500 bg-clip-text text-transparent relative">
              AI Solutions
            </h1>
          </div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xl md:text-2xl text-gray-300"
          >
            Intelligent Systems for Tomorrow's Challenges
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
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-green-500" />
              <span className="text-green-400 font-semibold tracking-wider">AI EXPERTISE</span>
              <div className="w-12 h-px bg-gradient-to-l from-transparent to-green-500" />
            </div>
            
            <h2 className="text-4xl font-bold text-white mb-6">
              Artificial Intelligence & Machine Learning
            </h2>
            <p className="text-gray-300 leading-relaxed text-lg max-w-4xl">
              Harness the power of AI to automate processes, gain deeper insights, and create innovative solutions. 
              Our AI expertise spans machine learning, natural language processing, computer vision, and more.
            </p>
          </motion.div>

          {/* Solutions Grid */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
          >
            {solutions.map((solution, index) => (
              <motion.div
                key={solution.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="bg-gray-900 p-8 rounded-2xl border border-gray-800 hover:border-green-500/50 transition-all duration-300 group"
              >
                <div className="relative mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-400/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  </div>
                  <motion.div 
                    className="absolute top-0 right-0 w-4 h-4 border border-green-500/30 rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  />
                </div>
                
                <h3 className="text-xl font-semibold mb-4 text-white group-hover:text-green-300 transition-colors duration-300">
                  {solution.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {solution.description}
                </p>
                
                <motion.div 
                  className="mt-6 w-0 h-0.5 bg-gradient-to-r from-green-500 to-emerald-400 group-hover:w-full transition-all duration-500"
                  initial={false}
                  whileHover={{ width: "100%" }}
                />
              </motion.div>
            ))}
          </motion.div>

          {/* AI Use Cases */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-gray-900 to-gray-950 border border-gray-800 p-12 rounded-3xl mb-16"
          >
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-4 mb-6">
                <div className="w-12 h-px bg-gradient-to-r from-transparent to-green-500" />
                <span className="text-green-400 font-semibold tracking-wider">APPLICATIONS</span>
                <div className="w-12 h-px bg-gradient-to-l from-transparent to-green-500" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">AI Use Cases</h3>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Transform your business with practical AI applications
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {useCases.map((useCase, index) => (
                <motion.div
                  key={useCase.title}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.03 }}
                  className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-green-500/30 transition-all duration-300 group"
                >
                  <div className="flex items-start gap-4">
                    <motion.div 
                      className="w-3 h-3 bg-green-500 rounded-full mt-2 flex-shrink-0"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                    />
                    <div>
                      <p className="font-semibold text-white mb-2 group-hover:text-green-300 transition-colors duration-300">
                        {useCase.title}
                      </p>
                      <p className="text-sm text-gray-400">
                        {useCase.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Frameworks & Technologies */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-4 mb-6">
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-green-500" />
              <span className="text-green-400 font-semibold tracking-wider">TECHNOLOGIES</span>
              <div className="w-12 h-px bg-gradient-to-l from-transparent to-green-500" />
            </div>
            
            <h3 className="text-3xl font-bold mb-8 text-white">Frameworks & Technologies</h3>
            
            <div className="flex flex-wrap justify-center gap-4">
              {frameworks.map((framework, index) => (
                <motion.div
                  key={framework}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="px-6 py-3 rounded-xl bg-gray-900 border border-gray-800 hover:border-green-500/50 hover:bg-gray-800 transition-all duration-300 group cursor-pointer"
                >
                  <span className="font-semibold text-gray-300 group-hover:text-green-300 transition-colors duration-300">
                    {framework}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Additional CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="bg-gradient-to-br from-gray-900 to-black py-16 border-t border-gray-800"
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold text-white mb-6">
            Ready to Transform Your Business with AI?
          </h3>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Let's discuss how artificial intelligence can drive innovation and efficiency in your organization.
          </p>
           <a href="/contact">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold hover:from-emerald-600 hover:to-green-500 transition-all duration-300"
          >
            Start AI Consultation
          </motion.button>
          </a>
        </div>
      </motion.div>
    </Layout>
  );
}