import React, { memo, useState, useEffect, useCallback } from 'react';
import Icon from './Icon';

const NAV = [
  { label: 'Home', id: 'home' },
  { label: 'Services', id: 'services' },
  { label: 'Media Production', id: 'media' },
  { label: 'About', id: 'about' },
  { label: 'Blog', id: 'blog' },
  { label: 'Contact', id: 'contact' },
];

const LogoImage = memo(() => (
  <div className="flex items-center gap-3">
    <img
      src="https://i.ibb.co/nqrtCLK6/Whats-App-Image-2026-05-13-at-10-41-171.jpg"
      alt="M Media Logo"
      style={{
        height: 44,
        width: 'auto',
        display: 'block',
        borderRadius: '12px',
      }}
    />

    <div>
      

    </div>
  </div>
));

const LogoMobile = memo(() => (
  <img
    src="https://i.ibb.co/nqrtCLK6/Whats-App-Image-2026-05-13-at-10-41-171.jpg"
    alt="M Media Logo"
    style={{
      height: 40,
      width: 40,
      borderRadius: '12px',
      objectFit: 'cover',
      display: 'block',
      flexShrink: 0,
    }}
  />
));


const Navbar = memo(({ page, setPage }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const go = useCallback((id) => {
    setPage(id);
    setOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [setPage]);

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="container">
          <div className="nav-inner">
            <button onClick={() => go('home')} style={{ background:'none', border:'none', cursor:'pointer', padding:0, display:'flex', alignItems:'center' }} aria-label="M Media Production Home">
              <span className="logo-full"><LogoImage /></span>
              <span className="logo-compact" style={{display:'none'}}><LogoMobile /></span>
            </button>

            <div className="nav-links">
              {NAV.map(n => (
                <button key={n.id} className={`nav-link${page === n.id ? ' active' : ''}`} onClick={() => go(n.id)}>
                  {n.label}
                </button>
              ))}
            </div>

            <div className="nav-cta">
              <button className="btn btn-outline btn-sm" onClick={() => go('contact')}>Get a Quote</button>
              <button className="btn btn-primary btn-sm" onClick={() => go('contact')}>
                Start Project <Icon name="arrow" size={14} color="#fff" />
              </button>
              <button className="hamburger" onClick={() => setOpen(o => !o)} aria-label="Toggle menu">
                <Icon name={open ? 'close' : 'menu'} size={20} color="var(--ink)" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className={`mobile-menu${open ? ' open' : ''}`}>
        <div style={{ display:'flex', alignItems:'center', gap:12, paddingBottom:20, borderBottom:'1px solid var(--border)', marginBottom:8 }}>
          <LogoMobile />
          <div>
            <div style={{ fontFamily:'var(--font-head)', fontWeight:800, fontSize:16, color:'var(--ink)', lineHeight:1.1 }}>M Media</div>
            <div style={{ fontSize:10, fontWeight:700, color:'var(--brand)', letterSpacing:'2.5px', textTransform:'uppercase' }}>Production</div>
          </div>
        </div>
        {NAV.map(n => (
          <button key={n.id} className={`nav-link${page === n.id ? ' active' : ''}`}
            style={{ width:'100%', textAlign:'left', padding:'14px 16px', fontSize:15 }}
            onClick={() => go(n.id)}>
            {n.label}
          </button>
        ))}
        <button className="btn btn-primary" style={{ marginTop:16, width:'100%', justifyContent:'center', padding:'14px 24px' }} onClick={() => go('contact')}>
          Start Project <Icon name="arrow" size={14} color="#fff" />
        </button>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .logo-full { display: none !important; }
          .logo-compact { display: block !important; }
        }
      `}</style>
    </>
  );
});

export default Navbar;
