import React, { useState, useMemo, memo } from 'react';
import './index.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import MediaProductionPage from './pages/MediaProductionPage';
import AboutPage from './pages/AboutPage';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';

const App = memo(() => {
  const [page, setPage] = useState('home');

  const PageComponent = useMemo(() => {
    switch (page) {
      case 'home':     return <HomePage setPage={setPage} />;
      case 'services': return <ServicesPage setPage={setPage} />;
      case 'media':    return <MediaProductionPage setPage={setPage} />;
      case 'about':    return <AboutPage setPage={setPage} />;
      case 'blog':     return <BlogPage setPage={setPage} />;
      case 'contact':  return <ContactPage setPage={setPage} />;
      default:         return <HomePage setPage={setPage} />;
    }
  }, [page]);

  return (
    <>
      <Navbar page={page} setPage={setPage} />
      <main>{PageComponent}</main>
      <Footer setPage={setPage} />
    </>
  );
});

export default App;
