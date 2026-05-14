import React, { memo } from 'react';
import Icon from './Icon';

const Footer = memo(({ setPage }) => {
  const go = (id) => { setPage(id); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const year = new Date().getFullYear();

  const services = ['App Development','Web Development','Shopify Solutions','WordPress & CMS','Meta Advertising','Google Ads','Social Media Marketing','Media Production','SEO & Content'];
  const company  = ['About Us','Our Work','Blog','Contact','Get a Quote'];
  const socials  = [{ icon:'meta', label:'Facebook' },{ icon:'instagram', label:'Instagram' },{ icon:'linkedin', label:'LinkedIn' },{ icon:'tiktok', label:'TikTok' }];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* brand */}
          <div>
            <button onClick={() => go('home')} style={{ background:'none', border:'none', cursor:'pointer', display:'flex', alignItems:'center', gap:12, marginBottom:20, padding:0 }}>
              {/* Footer logo mark */}
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56" fill="none" style={{ width:44, height:44, flexShrink:0 }}>
                <rect width="56" height="56" rx="13" fill="#ff7712"/>
                <rect x="13" y="7"  width="6" height="5" rx="1.5" fill="rgba(255,255,255,0.55)"/>
                <rect x="23" y="7"  width="6" height="5" rx="1.5" fill="rgba(255,255,255,0.55)"/>
                <rect x="33" y="7"  width="6" height="5" rx="1.5" fill="rgba(255,255,255,0.55)"/>
                <circle cx="28" cy="28" r="14" fill="rgba(255,255,255,0.15)"/>
                <polygon points="23,21 23,35 38,28" fill="white"/>
                <rect x="13" y="44" width="6" height="5" rx="1.5" fill="rgba(255,255,255,0.55)"/>
                <rect x="23" y="44" width="6" height="5" rx="1.5" fill="rgba(255,255,255,0.55)"/>
                <rect x="33" y="44" width="6" height="5" rx="1.5" fill="rgba(255,255,255,0.55)"/>
              </svg>
              <div style={{ textAlign:'left' }}>
                <div style={{ fontFamily:'var(--font-head)', fontWeight:800, fontSize:17, color:'#fff', lineHeight:1.1 }}>M Media Production</div>
                <div style={{ fontSize:10, fontWeight:700, color:'var(--brand)', letterSpacing:'2.5px', textTransform:'uppercase', marginTop:3 }}>Digital Growth Agency</div>
              </div>
            </button>
            <p style={{ fontSize:14, color:'#888', lineHeight:1.8, maxWidth:300, marginBottom:24 }}>
              Pakistan's leading digital agency for software development, media production, and performance marketing.
            </p>
            <div style={{ display:'flex', gap:10 }}>
              {socials.map(s => (
                <button key={s.icon} className="social-btn" title={s.label}>
                  <Icon name={s.icon} size={16} color="currentColor" />
                </button>
              ))}
            </div>
          </div>

          {/* services */}
          <div>
            <div style={{ fontFamily:'var(--font-head)', fontWeight:700, fontSize:14, color:'#fff', marginBottom:20 }}>Services</div>
            {services.map(s => (
              <button key={s} className="footer-link" onClick={() => go('services')}>{s}</button>
            ))}
          </div>

          {/* company */}
          <div>
            <div style={{ fontFamily:'var(--font-head)', fontWeight:700, fontSize:14, color:'#fff', marginBottom:20 }}>Company</div>
            {company.map(c => (
              <button key={c} className="footer-link"
                onClick={() => go(c === 'About Us' ? 'about' : c === 'Blog' ? 'blog' : 'contact')}>
                {c}
              </button>
            ))}
          </div>

          {/* contact */}
          <div>
            <div style={{ fontFamily:'var(--font-head)', fontWeight:700, fontSize:14, color:'#fff', marginBottom:20 }}>Contact</div>
            {[
              { icon:'mail', text:'hello@mmediapk.com' },
              { icon:'phone', text:'+92 300 000 0000' },
              { icon:'pin', text:'Lahore, Punjab, Pakistan' },
              { icon:'clock', text:'Mon–Sat, 9am–7pm PKT' },
            ].map(c => (
              <div key={c.text} style={{ display:'flex', alignItems:'flex-start', gap:10, marginBottom:14 }}>
                <Icon name={c.icon} size={15} color="var(--brand)" />
                <span style={{ fontSize:14, color:'#888', lineHeight:1.5 }}>{c.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <span style={{ fontSize:13, color:'#555' }}>&copy; {year} M Media Production. All rights reserved.</span>
          <span style={{ fontSize:13, color:'#555' }}>Serving clients in Pakistan, UAE, UK & USA</span>
        </div>
      </div>
    </footer>
  );
});

export default Footer;
