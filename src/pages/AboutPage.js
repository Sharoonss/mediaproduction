import React, { memo, useState, useEffect, useRef } from 'react';
import Icon from '../components/Icon';
import useReveal from '../components/useReveal';

const TEAM = [
  { name:'Muhammad Usman', role:'CEO & Founder', av:'MU', icon:'award', bio:'10+ years building digital products and scaling brands across South Asia and the Middle East.' },
  { name:'Aisha Malik', role:'Head of Creative', av:'AM', icon:'design', bio:'Award-winning designer with a background in brand strategy and visual storytelling.' },
  { name:'Bilal Ahmed', role:'Lead Developer', av:'BA', icon:'code', bio:'Full-stack engineer specializing in React, Node.js, and scalable cloud architectures.' },
  { name:'Zara Hussain', role:'Marketing Director', av:'ZH', icon:'chart', bio:'Performance marketing expert managing $10M+ in annual ad spend across Meta and Google.' },
  { name:'Hamza Khan', role:'Head of Media', av:'HK', icon:'video', bio:'Cinematographer and creative director with credits on national TV commercials.' },
  { name:'Sara Ali', role:'Project Manager', av:'SA', icon:'settings', bio:'Certified PMP keeping every project on time, on budget, and above expectations.' },
];

const SKILLS = [
  { label:'Web & App Development', pct:95 },
  { label:'Meta & Google Advertising', pct:93 },
  { label:'Video Production', pct:91 },
  { label:'UI/UX Design', pct:88 },
  { label:'SEO & Content Marketing', pct:87 },
  { label:'E-Commerce & Shopify', pct:94 },
];

const FAQS = [
  { q:'How long does a website project take?', a:'A landing page takes 1–2 weeks. A full web app or e-commerce store typically takes 4–8 weeks. We always provide a clear timeline upfront.' },
  { q:'What is your minimum ad spend requirement?', a:'We recommend a minimum of $500/month in ad spend. Our management fee is separate and scales with your budget — full transparency, no hidden charges.' },
  { q:'Do you work with international clients?', a:'Yes — we serve clients in Pakistan, UAE, Saudi Arabia, UK, USA, Canada, and Australia. We are fully remote-first with async-friendly communication.' },
  { q:'What makes M Media different from other agencies?', a:'We are execution-obsessed. We don\'t just plan strategies — we build, launch, measure, and optimize relentlessly until we hit your targets. Full-stack, full-service, full accountability.' },
  { q:'Do you offer post-launch support?', a:'Absolutely. We offer monthly retainer packages covering updates, monitoring, reporting, and dedicated support after every launch.' },
  { q:'Can I see your past work?', a:'Yes — we have a growing portfolio of case studies. Contact us and we will share relevant examples matched to your industry and project type.' },
];

const SkillBar = memo(({ label, pct, delay }) => {
  const [w, setW] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) setTimeout(() => setW(pct), delay);
    }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [pct, delay]);
  return (
    <div ref={ref} style={{ marginBottom:24 }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:8, fontSize:14 }}>
        <span style={{ fontWeight:600 }}>{label}</span>
        <span style={{ color:'var(--brand)', fontWeight:700 }}>{pct}%</span>
      </div>
      <div className="skill-bar">
        <div className="skill-fill" style={{ width:`${w}%` }} />
      </div>
    </div>
  );
});

const FAQItem = memo(({ f }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="faq-item">
      <button className={`faq-q${open ? ' open' : ''}`} onClick={() => setOpen(o => !o)}>
        {f.q}
        <Icon name={open ? 'minus' : 'plus'} size={18} color={open ? 'var(--brand)' : 'var(--muted)'} />
      </button>
      <div className={`faq-a${open ? ' open' : ''}`}>{f.a}</div>
    </div>
  );
});

const AboutPage = memo(({ setPage }) => {
  useReveal();
  const go = (id) => { setPage(id); window.scrollTo({ top:0, behavior:'smooth' }); };

  return (
    <div>
      {/* HERO */}
      <section style={{ background:'var(--ink)', paddingTop:130, paddingBottom:80, position:'relative', overflow:'hidden' }}>
        <svg style={{ position:'absolute', right:-100, top:-100, opacity:0.04, pointerEvents:'none' }} viewBox="0 0 600 600" width="600" height="600">
          <circle cx="300" cy="300" r="300" fill="var(--brand)"/>
        </svg>
        <div className="container" style={{ position:'relative', zIndex:1 }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:64, alignItems:'center' }}>
            <div>
              <div className="badge badge-white anim-fadeup" style={{ marginBottom:24, display:'inline-flex' }}>
                <Icon name="users" size={14} color="#fff" /> About M Media
              </div>
              <h1 className="anim-fadeup d1" style={{ fontSize:'clamp(2.4rem,5vw,4rem)', fontWeight:900, color:'#fff', lineHeight:1.05, letterSpacing:'-0.02em', marginBottom:20 }}>
                We Are Builders.<br /><span style={{ color:'var(--brand)' }}>Creators.</span><br />Growth Partners.
              </h1>
              <p className="anim-fadeup d2" style={{ color:'#888', fontSize:16, lineHeight:1.75, marginBottom:36 }}>
                Founded in Lahore, M Media Production is a full-service digital agency combining creative excellence with data-driven strategy to help brands scale across Pakistan and globally.
              </p>
              <div style={{ display:'flex', gap:14, flexWrap:'wrap' }} className="anim-fadeup d3">
                <button className="btn btn-primary" onClick={() => go('contact')}>
                  Work With Us <Icon name="arrow" size={16} color="#fff" />
                </button>
                <button className="btn" style={{ background:'rgba(255,255,255,0.08)', color:'#fff', border:'1.5px solid rgba(255,255,255,0.2)' }} onClick={() => go('services')}>
                  Our Services
                </button>
              </div>
            </div>
            <div className="anim-fadein d2" style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
              {[{v:'200+',l:'Projects',i:'award'},{v:'98%',l:'Satisfaction',i:'star'},{v:'$50M+',l:'Ad Spend',i:'trending'},{v:'5 Yrs',l:'Experience',i:'clock'}].map(s => (
                <div key={s.v} style={{ borderRadius:16, padding:24, background:'rgba(255,119,18,0.08)', border:'1px solid rgba(255,119,18,0.15)', textAlign:'center' }}>
                  <Icon name={s.i} size={22} color="var(--brand)" />
                  <div style={{ fontFamily:'var(--font-head)', fontWeight:900, fontSize:'2rem', color:'#fff', marginTop:10 }}>{s.v}</div>
                  <div style={{ fontSize:13, color:'#666', marginTop:4 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="section">
        <div className="container">
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:80, alignItems:'center' }}>
            <div className="reveal">
              <div className="section-label">Our Mission</div>
              <h2 style={{ fontSize:'clamp(2rem,3.5vw,2.8rem)', fontWeight:900, letterSpacing:'-0.02em', marginTop:4, marginBottom:20 }}>
                Turning Bold Ideas Into Digital Realities
              </h2>
              <p style={{ color:'var(--muted)', fontSize:15, lineHeight:1.8, marginBottom:16 }}>
                We exist to bridge the gap between strategy and execution. Too many agencies over-promise and under-deliver. We are different — we are obsessed with results, transparent about our process, and relentless in our optimization.
              </p>
              <p style={{ color:'var(--muted)', fontSize:15, lineHeight:1.8, marginBottom:32 }}>
                Whether you need a mobile app built from scratch, a Shopify store that converts, a brand film that captivates, or Meta ads that print money — we are your full-stack growth partner.
              </p>
              <ul className="check-list">
                {['Results-first, always','Transparent pricing & reporting','Senior-only execution team','Full-stack: dev + design + marketing + media'].map(f => (
                  <li key={f}><Icon name="check" size={15} color="var(--brand)" strokeWidth={2.5} />{f}</li>
                ))}
              </ul>
            </div>
            <div className="reveal" style={{ transitionDelay:'0.15s' }}>
              {/* Values */}
              <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
                {[
                  { icon:'shield', title:'Transparency', desc:'No hidden fees. No jargon. Clear reporting and direct communication on every project.' },
                  { icon:'bolt', title:'Performance', desc:'We do not ship mediocre work. Every deliverable is benchmarked against industry best practices.' },
                  { icon:'users', title:'Partnership', desc:'Your success is our success. We think long-term and invest in relationships, not transactions.' },
                ].map(v => (
                  <div key={v.title} className="card" style={{ padding:'22px 24px', display:'flex', gap:16, alignItems:'flex-start' }}>
                    <div className="icon-box" style={{ flexShrink:0 }}><Icon name={v.icon} size={20} color="var(--brand)" /></div>
                    <div>
                      <h4 style={{ fontFamily:'var(--font-head)', fontWeight:700, fontSize:16, marginBottom:6 }}>{v.title}</h4>
                      <p style={{ color:'var(--muted)', fontSize:13, lineHeight:1.7 }}>{v.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section" style={{ background:'var(--off-white)', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)' }}>
        <div className="container">
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:80, alignItems:'center' }}>
            <div className="reveal">
              <div className="section-label">Expertise</div>
              <h2 style={{ fontSize:'clamp(2rem,3.5vw,2.8rem)', fontWeight:900, letterSpacing:'-0.02em', marginTop:4, marginBottom:36 }}>Skills & Proficiency</h2>
              {SKILLS.map((s,i) => <SkillBar key={s.label} label={s.label} pct={s.pct} delay={i*120} />)}
            </div>
            <div className="reveal" style={{ transitionDelay:'0.2s' }}>
              <div className="section-label">Industries Served</div>
              <h2 style={{ fontSize:'clamp(2rem,3.5vw,2.8rem)', fontWeight:900, letterSpacing:'-0.02em', marginTop:4, marginBottom:24 }}>Who We Work With</h2>
              <div style={{ display:'flex', flexWrap:'wrap', gap:10 }}>
                {['Fashion & Apparel','Real Estate','Food & Beverage','Health & Wellness','Technology','Education','Finance','Retail','Travel & Tourism','Events','Media & Entertainment','Startups'].map(ind => (
                  <div key={ind} style={{ padding:'8px 16px', borderRadius:100, background:'var(--white)', border:'1px solid var(--border)', fontSize:13, fontWeight:500, color:'var(--ink)', display:'flex', alignItems:'center', gap:6 }}>
                    <span style={{ width:6, height:6, borderRadius:'50%', background:'var(--brand)', display:'inline-block' }} />
                    {ind}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="section">
        <div className="container">
          <div className="reveal" style={{ textAlign:'center', marginBottom:64 }}>
            <div className="section-label" style={{ justifyContent:'center' }}>The Team</div>
            <h2 style={{ fontSize:'clamp(2rem,4vw,3rem)', fontWeight:900, letterSpacing:'-0.02em', marginTop:4 }}>Meet the Experts Behind the Work</h2>
          </div>
          <div className="grid-3">
            {TEAM.map((m,i) => (
              <div key={m.name} className="card reveal team-card" style={{ transitionDelay:`${i*0.07}s` }}>
                <div className="team-avatar">{m.av}</div>
                <div style={{ fontFamily:'var(--font-head)', fontWeight:800, fontSize:17, marginBottom:4 }}>{m.name}</div>
                <div style={{ fontSize:12, fontWeight:700, color:'var(--brand)', textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:14 }}>{m.role}</div>
                <p style={{ color:'var(--muted)', fontSize:14, lineHeight:1.7 }}>{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" style={{ background:'var(--off-white)', borderTop:'1px solid var(--border)' }}>
        <div className="container" style={{ maxWidth:760 }}>
          <div className="reveal" style={{ textAlign:'center', marginBottom:56 }}>
            <div className="section-label" style={{ justifyContent:'center' }}>FAQ</div>
            <h2 style={{ fontSize:'clamp(2rem,4vw,3rem)', fontWeight:900, letterSpacing:'-0.02em', marginTop:4 }}>Frequently Asked Questions</h2>
          </div>
          <div className="reveal">
            {FAQS.map(f => <FAQItem key={f.q} f={f} />)}
          </div>
          <div className="reveal" style={{ textAlign:'center', marginTop:48 }}>
            <p style={{ color:'var(--muted)', fontSize:15, marginBottom:20 }}>Still have questions? We would love to hear from you.</p>
            <button className="btn btn-primary" onClick={() => go('contact')}>
              Get In Touch <Icon name="arrow" size={16} color="#fff" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
});

export default AboutPage;
