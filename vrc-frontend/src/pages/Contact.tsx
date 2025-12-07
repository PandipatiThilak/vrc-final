import React, { useState } from 'react';
import Layout from '../components/Layout';
import { motion } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    phone: '', // Added phone field
    subject: '', 
    message: '' 
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [emailProvider, setEmailProvider] = useState<'gmail' | 'outlook' | 'yahoo' | 'default'>('gmail');

  // Handle Input Change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
    
    // Detect email provider from entered email
    if (e.target.name === 'email') {
      const email = e.target.value.toLowerCase();
      if (email.includes('@gmail.com') || email.includes('@googlemail.com')) {
        setEmailProvider('gmail');
      } else if (email.includes('@outlook.com') || email.includes('@hotmail.com') || email.includes('@live.com')) {
        setEmailProvider('outlook');
      } else if (email.includes('@yahoo.com') || email.includes('@ymail.com')) {
        setEmailProvider('yahoo');
      } else {
        setEmailProvider('default');
      }
    }
  };

  // Create Gmail Compose URL
  const createGmailUrl = () => {
    const body = `
Hello VRC Team,

I would like to get in touch regarding the following:

**Name:** ${formData.name}
**Email:** ${formData.email}
**Phone:** ${formData.phone}
**Subject:** ${formData.subject}

**Message:**
${formData.message}

---
This message was sent from the VRC26 website contact form.
`;

    // Gmail-specific URL format
    return `https://mail.google.com/mail/?view=cm&fs=1&to=welcome@vrcpvtltd.com&su=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(body)}`;
  };

  // Create Outlook Web URL
  const createOutlookUrl = () => {
    const body = `
Hello VRC Team,

I would like to get in touch regarding the following:

**Name:** ${formData.name}
**Email:** ${formData.email}
**Phone:** ${formData.phone}
**Subject:** ${formData.subject}

**Message:**
${formData.message}

---
This message was sent from the VRC26 website contact form.
`;

    // Outlook Web URL format
    return `https://outlook.live.com/mail/0/deeplink/compose?to=welcome@vrcpvtltd.com&subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(body)}`;
  };
  

  // Create Yahoo Mail URL
  const createYahooUrl = () => {
    const body = `
Hello VRC Team,

I would like to get in touch regarding the following:

**Name:** ${formData.name}
**Email:** ${formData.email}
**Phone:** ${formData.phone}
**Subject:** ${formData.subject}

**Message:**
${formData.message}

---
This message was sent from the VRC26 website contact form.
`;

    // Yahoo Mail URL format
    return `https://compose.mail.yahoo.com/?to=welcome@vrcpvtltd.com&subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(body)}`;
  };

  // Create Default mailto URL
  const createMailtoUrl = () => {
    const body = `
Hello VRC Team,

I would like to get in touch regarding the following:

**Name:** ${formData.name}
**Email:** ${formData.email}
**Phone:** ${formData.phone}
**Subject:** ${formData.subject}

**Message:**
${formData.message}

---
This message was sent from the VRC26 website contact form.
`;

    return `mailto:welcome@vrcpvtltd.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(body)}`;
  };

  // Send Email - Opens in specific email provider
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.email || !formData.email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }
    
    // Phone validation (now mandatory)
if (!formData.phone || !/^[\+]?[0-9\s\-\(\)]{10,}$/.test(formData.phone)) {
  setError('Please enter a valid phone number with at least 10 digits');
  return;
}
    
    if (!formData.name || !formData.subject || !formData.message) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      let emailUrl = '';
      
      // Choose URL based on email provider
      switch(emailProvider) {
        case 'gmail':
          emailUrl = createGmailUrl();
          break;
        case 'outlook':
          emailUrl = createOutlookUrl();
          break;
        case 'yahoo':
          emailUrl = createYahooUrl();
          break;
        default:
          emailUrl = createMailtoUrl();
      }
      
      // Open email in new tab
      window.open(emailUrl, '_blank');
      
      // Show success message
      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
      
    } catch (err) {
      setError('Failed to open email client. Please try manually: welcome@vrcpvtltd.com');
    }
  };

  // Copy email to clipboard
  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText('welcome@vrcpvtltd.com');
    alert('Email address copied to clipboard!');
  };

  return (
    <Layout>
      {/* Hero Header */}
      <div className="relative min-h-[400px] flex items-center justify-center overflow-hidden bg-black">
        {/* Particle Background */}
        <div className="absolute inset-0">
          {[...Array(10)].map((_, i) => (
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

        <div 
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1523961131990-5ea7c61b2107?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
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
              Contact Us
            </h1>
          </div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xl md:text-2xl text-gray-300"
          >
            We'll open your email provider (Gmail/Outlook/Yahoo) directly
          </motion.p>
        </motion.div>
      </div>

      {/* Main Content */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Left Section - Email Provider Selection */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex flex-col items-start"
            >
              <div className="inline-flex items-center gap-4 mb-6">
                <div className="w-12 h-px bg-gradient-to-r from-transparent to-green-500" />
                <span className="text-green-400 font-semibold tracking-wider">CHOOSE PROVIDER</span>
                <div className="w-12 h-px bg-gradient-to-l from-transparent to-green-500" />
              </div>
              
              <h2 className="text-3xl font-bold mb-6 text-white">Choose Your Email Provider 📧</h2>
              
              <div className="mb-8 w-full">
                <h3 className="font-semibold text-gray-300 mb-4">Detected Provider:</h3>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setEmailProvider('gmail')}
                    className={`p-4 rounded-xl border-2 flex items-center justify-center transition-all duration-300 ${
                      emailProvider === 'gmail' 
                        ? 'border-red-500 bg-gradient-to-br from-red-900/50 to-red-800/30 shadow-lg shadow-red-500/20' 
                        : 'border-gray-800 hover:border-gray-700 bg-gray-900/50'
                    }`}
                  >
                    <div className="flex items-center">
                      <div className={`w-8 h-8 rounded flex items-center justify-center mr-3 transition-all duration-300 ${
                        emailProvider === 'gmail' 
                          ? 'bg-gradient-to-br from-red-500 to-red-600 shadow-lg shadow-red-500/50' 
                          : 'bg-gradient-to-br from-gray-700 to-gray-800'
                      }`}>
                        <span className="text-white font-bold text-xs">G</span>
                      </div>
                      <span className={`font-medium transition-colors duration-300 ${
                        emailProvider === 'gmail' ? 'text-white' : 'text-gray-400'
                      }`}>Gmail</span>
                    </div>
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setEmailProvider('outlook')}
                    className={`p-4 rounded-xl border-2 flex items-center justify-center transition-all duration-300 ${
                      emailProvider === 'outlook' 
                        ? 'border-blue-500 bg-gradient-to-br from-blue-900/50 to-blue-800/30 shadow-lg shadow-blue-500/20' 
                        : 'border-gray-800 hover:border-gray-700 bg-gray-900/50'
                    }`}
                  >
                    <div className="flex items-center">
                      <div className={`w-8 h-8 rounded flex items-center justify-center mr-3 transition-all duration-300 ${
                        emailProvider === 'outlook' 
                          ? 'bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg shadow-blue-500/50' 
                          : 'bg-gradient-to-br from-gray-700 to-gray-800'
                      }`}>
                        <span className="text-white font-bold text-xs">O</span>
                      </div>
                      <span className={`font-medium transition-colors duration-300 ${
                        emailProvider === 'outlook' ? 'text-white' : 'text-gray-400'
                      }`}>Outlook</span>
                    </div>
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setEmailProvider('yahoo')}
                    className={`p-4 rounded-xl border-2 flex items-center justify-center transition-all duration-300 ${
                      emailProvider === 'yahoo' 
                        ? 'border-purple-500 bg-gradient-to-br from-purple-900/50 to-purple-800/30 shadow-lg shadow-purple-500/20' 
                        : 'border-gray-800 hover:border-gray-700 bg-gray-900/50'
                    }`}
                  >
                    <div className="flex items-center">
                      <div className={`w-8 h-8 rounded flex items-center justify-center mr-3 transition-all duration-300 ${
                        emailProvider === 'yahoo' 
                          ? 'bg-gradient-to-br from-purple-500 to-purple-600 shadow-lg shadow-purple-500/50' 
                          : 'bg-gradient-to-br from-gray-700 to-gray-800'
                      }`}>
                        <span className="text-white font-bold text-xs">Y</span>
                      </div>
                      <span className={`font-medium transition-colors duration-300 ${
                        emailProvider === 'yahoo' ? 'text-white' : 'text-gray-400'
                      }`}>Yahoo</span>
                    </div>
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setEmailProvider('default')}
                    className={`p-4 rounded-xl border-2 flex items-center justify-center transition-all duration-300 ${
                      emailProvider === 'default' 
                        ? 'border-gray-500 bg-gradient-to-br from-gray-800/50 to-gray-900/30 shadow-lg shadow-gray-500/20' 
                        : 'border-gray-800 hover:border-gray-700 bg-gray-900/50'
                    }`}
                  >
                    <div className="flex items-center">
                      <div className={`w-8 h-8 rounded flex items-center justify-center mr-3 transition-all duration-300 ${
                        emailProvider === 'default' 
                          ? 'bg-gradient-to-br from-gray-500 to-gray-600 shadow-lg shadow-gray-500/50' 
                          : 'bg-gradient-to-br from-gray-700 to-gray-800'
                      }`}>
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <span className={`font-medium transition-colors duration-300 ${
                        emailProvider === 'default' ? 'text-white' : 'text-gray-400'
                      }`}>Default</span>
                    </div>
                  </motion.button>
                </div>
                
                <div className="bg-gradient-to-r from-green-900/30 to-emerald-900/30 p-4 rounded-xl border border-green-800/30">
                  <p className="text-sm text-green-300 font-medium">
                    {emailProvider === 'gmail' && '✓ Will open Gmail in a new tab'}
                    {emailProvider === 'outlook' && '✓ Will open Outlook Web in a new tab'}
                    {emailProvider === 'yahoo' && '✓ Will open Yahoo Mail in a new tab'}
                    {emailProvider === 'default' && '✓ Will open your default email application'}
                  </p>
                </div>
              </div>

              {/* Direct Email Info */}
              <div className="bg-gradient-to-br from-gray-900 to-gray-950 p-6 rounded-xl w-full border border-gray-800">
                <h3 className="font-semibold text-white mb-3">Our Email Address:</h3>
                <div className="flex items-center justify-between bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                  <code className="text-green-300 font-mono text-lg font-semibold">welcome@vrcpvtltd.com</code>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={copyEmailToClipboard}
                    className="text-green-400 hover:text-green-300 ml-4 transition-colors duration-300"
                    title="Copy to clipboard"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </motion.button>
                </div>
              </div>
            </motion.div>

            {/* Right Section - Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-gray-900 to-gray-950 p-8 rounded-2xl shadow-2xl border border-gray-800"
            >
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">Send Us a Message</h3>
                <p className="text-gray-400">
                  Fill this form and we'll open {emailProvider === 'gmail' ? 'Gmail' : emailProvider === 'outlook' ? 'Outlook' : emailProvider === 'yahoo' ? 'Yahoo Mail' : 'your email client'} for you
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-300">
                    Your Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    minLength={2}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-300 text-white placeholder-gray-500"
                    placeholder="John Doe"
                  />
                </div>

                {/* Email Field */}
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-300">
                    Your Email <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-300 text-white placeholder-gray-500"
                    placeholder="john@gmail.com or john@outlook.com"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    We'll detect your email provider automatically
                  </p>
                </div>

                {/* Phone Field - NEW */}
                {/* Phone Field - NOW MANDATORY */}
<div>
  <label className="block text-sm font-semibold mb-2 text-gray-300">
    Phone Number <span className="text-red-400">*</span>
  </label>
  <input
    type="tel"
    name="phone"
    value={formData.phone}
    onChange={handleChange}
    required
    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-300 text-white placeholder-gray-500"
    placeholder="+91 9876543210"
  />
  <p className="text-xs text-gray-500 mt-1">
    Enter your phone number for faster communication
  </p>
</div>

                {/* Subject Field */}
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-300">
                    Subject <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    minLength={5}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-300 text-white placeholder-gray-500"
                    placeholder="Project Inquiry / Support Request"
                  />
                </div>

                {/* Message Field */}
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-300">
                    Your Message <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    minLength={10}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-300 text-white placeholder-gray-500"
                    placeholder="Tell us about your project or inquiry..."
                  ></textarea>
                </div>

                {/* Error Message */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-red-900/30 border-l-4 border-red-500 p-4 rounded-xl"
                  >
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <svg className="h-5 w-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"/>
                        </svg>
                      </div>
                      <div className="ml-3">
                        <p className="text-sm text-red-300">{error}</p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Success Message */}
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-green-900/30 border-l-4 border-green-500 p-4 rounded-xl"
                  >
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <svg className="h-5 w-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                        </svg>
                      </div>
                      <div className="ml-3">
                        <p className="text-sm text-green-300 font-semibold">
                          ✓ Opening {emailProvider === 'gmail' ? 'Gmail' : emailProvider === 'outlook' ? 'Outlook' : emailProvider === 'yahoo' ? 'Yahoo Mail' : 'Email Client'}...
                        </p>
                        <p className="text-sm text-green-400 mt-1">
                          A new tab should open with your pre-filled email. Please click "Send" there.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Submit Button with Provider Icon */}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full ${
                    emailProvider === 'gmail' 
                      ? 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700' 
                      : emailProvider === 'outlook'
                      ? 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700'
                      : emailProvider === 'yahoo'
                      ? 'bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700'
                      : 'bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700'
                  } text-white font-semibold py-4 px-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center`}
                >
                  {emailProvider === 'gmail' && (
                    <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 4.5v15c0 .85-.65 1.5-1.5 1.5H21V7.387l-9 6.463-9-6.463V21H1.5C.649 21 0 20.35 0 19.5v-15c0-.425.162-.8.431-1.068C.7 3.16 1.076 3 1.5 3H2l10 7.25L22 3h.5c.425 0 .8.162 1.069.432.27.268.431.643.431 1.068z"/>
                    </svg>
                  )}
                  {emailProvider === 'outlook' && (
                    <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M7.5 8.5h9v7h-9zM0 3v18h24V3zm22 16H2V5h20z"/>
                    </svg>
                  )}
                  {emailProvider === 'yahoo' && (
                    <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.82 12.63L24 8.5V3.5l-5.18 4.13L12 0 5.18 7.63 0 3.5v5l5.18 4.13L0 16.5v5l5.18-4.13L12 24l6.82-6.63L24 21.5v-5z"/>
                    </svg>
                  )}
                  {emailProvider === 'default' && (
                    <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  )}
                  
                  Open in {emailProvider === 'gmail' ? 'Gmail' : emailProvider === 'outlook' ? 'Outlook' : emailProvider === 'yahoo' ? 'Yahoo Mail' : 'Email Client'}
                </motion.button>

                <div className="text-center mt-4">
                  <p className="text-sm text-gray-500">
                    Will open in a new tab with:<br />
                    <span className="font-semibold text-gray-400">To:</span> welcome@vrcpvtltd.com<br />
                    <span className="font-semibold text-gray-400">From:</span> Your entered email address<br />
                    <span className="font-semibold text-gray-400">Phone:</span> {formData.phone || 'Not provided'}
                  </p>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
}