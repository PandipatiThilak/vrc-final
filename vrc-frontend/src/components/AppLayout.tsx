import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import About from '../pages/About';
import Services from '../pages/Services';
import CloudServices from '../pages/CloudServices';
import WebDev from '../pages/WebDev';
import DataAnalytics from '../pages/DataAnalytics';
import AISolutions from '../pages/AISolutions';
import Industries from '../pages/Industries';
import Projects from '../pages/Projects';
import Contact from '../pages/Contact';
import NotFound from '../pages/NotFound';

const AppLayout: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/cloud" element={<CloudServices />} />
        <Route path="/services/webdev" element={<WebDev />} />
        <Route path="/services/data" element={<DataAnalytics />} />
        <Route path="/services/ai" element={<AISolutions />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};


export default AppLayout;
