import React, { memo, useMemo } from 'react';
import Icon from '../components/Icon';
import useReveal from '../components/useReveal';

/* ── IMAGE PLACEHOLDER ─ vivid SVG illustrations ── */
const ImgPlaceholder = memo(({ type = 'agency', h = 420 }) => {
  const configs = {
    agency: {
      bg: 'linear-gradient(135deg,#fff8f3 0%,#fff3e8 100%)',
      accent: '#ff7712',
      shapes: [
        { type:'rect', x:60, y:60, w:280, h:180, r:20, fill:'rgba(255,119,18,0.08)' },
        { type:'rect', x:90, y:90, w:120, h:30, r:6, fill:'rgba(255,119,18,0.2)' },
        { type:'rect', x:90, y:132, w:80, h:12, r:4, fill:'rgba(0,0,0,0.08)' },
        { type:'rect', x:90, y:154, w:100, h:12, r:4, fill:'rgba(0,0,0,0.06)' },
        { type:'circle', cx:300, cy:120, r:50, fill:'rgba(255,119,18,0.12)' },
      ]
    },
    dashboard: {
      bg: 'linear-gradient(135deg,#0a0a0a 0%,#1a1a2e 100%)',
      accent: '#ff7712',
      dark: true,
    },
    team: {
      bg: 'linear-gradient(135deg,#f8f8f8 0%,#f0f0f0 100%)',
      accent: '#ff7712',
    },
  };
  return (
    <div style={{ width:'100%', height:h, borderRadius:20, overflow:'hidden', background: configs[type]?.bg || '#f5f5f5', display:'flex', alignItems:'center', justifyContent:'center', position:'relative' }}>
      {/* Abstract geometric illustration */}
      <svg width="100%" height="100%" viewBox="0 0 520 340" style={{ position:'absolute', inset:0 }}>
        {type === 'agency' && <>
          {/* monitors/screens */}
          <rect x="60" y="80" width="240" height="160" rx="12" fill="rgba(255,119,18,0.08)" stroke="rgba(255,119,18,0.2)" strokeWidth="1.5"/>
          <rect x="72" y="92" width="216" height="120" rx="6" fill="rgba(255,119,18,0.05)"/>
          {/* bar chart inside */}
          <rect x="90" y="180" width="24" height="28" rx="3" fill="rgba(255,119,18,0.5)"/>
          <rect x="122" y="166" width="24" height="42" rx="3" fill="rgba(255,119,18,0.7)"/>
          <rect x="154" y="154" width="24" height="54" rx="3" fill="var(--brand,#ff7712)" opacity="0.9"/>
          <rect x="186" y="170" width="24" height="38" rx="3" fill="rgba(255,119,18,0.6)"/>
          <rect x="218" y="158" width="24" height="50" rx="3" fill="rgba(255,119,18,0.8)"/>
          <rect x="250" y="176" width="24" height="32" rx="3" fill="rgba(255,119,18,0.5)"/>
          {/* grid lines */}
          <line x1="80" y1="145" x2="288" y2="145" stroke="rgba(0,0,0,0.06)" strokeWidth="1"/>
          <line x1="80" y1="162" x2="288" y2="162" stroke="rgba(0,0,0,0.06)" strokeWidth="1"/>
          <line x1="80" y1="179" x2="288" y2="179" stroke="rgba(0,0,0,0.06)" strokeWidth="1"/>
          {/* title bar */}
          <rect x="90" y="100" width="80" height="8" rx="4" fill="rgba(0,0,0,0.12)"/>
          <rect x="90" y="116" width="52" height="6" rx="3" fill="rgba(255,119,18,0.3)"/>
          {/* dots top right monitor */}
          <circle cx="256" cy="106" r="4" fill="rgba(255,119,18,0.4)"/>
          <circle cx="268" cy="106" r="4" fill="rgba(255,119,18,0.25)"/>
          <circle cx="280" cy="106" r="4" fill="rgba(255,119,18,0.15)"/>
          {/* phone mockup */}
          <rect x="330" y="100" width="110" height="180" rx="16" fill="rgba(255,119,18,0.1)" stroke="rgba(255,119,18,0.25)" strokeWidth="1.5"/>
          <rect x="342" y="116" width="86" height="148" rx="6" fill="rgba(255,119,18,0.05)"/>
          {/* phone content */}
          <rect x="352" y="126" width="66" height="8" rx="4" fill="rgba(255,119,18,0.35)"/>
          <rect x="352" y="142" width="50" height="6" rx="3" fill="rgba(0,0,0,0.1)"/>
          <rect x="352" y="158" width="30" height="6" rx="3" fill="rgba(0,0,0,0.07)"/>
          <circle cx="372" cy="222" r="18" fill="rgba(255,119,18,0.2)" stroke="rgba(255,119,18,0.3)" strokeWidth="1.5"/>
          <polygon points="367,218 367,228 379,223" fill="rgba(255,119,18,0.8)"/>
          {/* floating badges */}
          <rect x="310" y="50" width="120" height="32" rx="8" fill="white" opacity="0.9"/>
          <rect x="318" y="58" width="14" height="14" rx="4" fill="rgba(255,119,18,0.8)"/>
          <rect x="338" y="62" width="60" height="6" rx="3" fill="rgba(0,0,0,0.15)"/>
          <rect x="50" y="260" width="130" height="32" rx="8" fill="white" opacity="0.9"/>
          <rect x="58" y="268" width="14" height="14" rx="4" fill="rgba(255,119,18,0.6)"/>
          <rect x="78" y="272" width="70" height="6" rx="3" fill="rgba(0,0,0,0.15)"/>
        </>}
        {type === 'dashboard' && <>
          <rect width="520" height="340" fill="#111"/>
          <rect x="20" y="20" width="150" height="80" rx="10" fill="rgba(255,119,18,0.12)" stroke="rgba(255,119,18,0.2)" strokeWidth="1"/>
          <rect x="180" y="20" width="150" height="80" rx="10" fill="rgba(255,119,18,0.08)" stroke="rgba(255,119,18,0.15)" strokeWidth="1"/>
          <rect x="340" y="20" width="160" height="80" rx="10" fill="rgba(255,119,18,0.1)" stroke="rgba(255,119,18,0.2)" strokeWidth="1"/>
          <rect x="32" y="35" width="50" height="6" rx="3" fill="rgba(255,255,255,0.2)"/>
          <rect x="32" y="52" width="80" height="18" rx="4" fill="rgba(255,119,18,0.8)"/>
          <rect x="32" y="78" width="40" height="6" rx="3" fill="rgba(255,119,18,0.4)"/>
          <rect x="20" y="115" width="480" height="200" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.06)" strokeWidth="1"/>
          {[0,1,2,3,4,5,6].map(i=>(
            <g key={i}>
              <rect x={40+i*60} y={240-[60,90,50,120,80,100,70][i]} width={36} height={[60,90,50,120,80,100,70][i]} rx="4" fill={`rgba(255,119,18,${0.3+i*0.05})`}/>
            </g>
          ))}
          <polyline points="40,250 90,200 150,220 210,170 270,190 330,150 390,170 460,140" fill="none" stroke="rgba(255,119,18,0.7)" strokeWidth="2"/>
        </>}
        {type === 'team' && <>
          <circle cx="130" cy="140" r="60" fill="rgba(255,119,18,0.08)" stroke="rgba(255,119,18,0.15)" strokeWidth="1.5"/>
          <circle cx="130" cy="115" r="28" fill="rgba(255,119,18,0.2)"/>
          <ellipse cx="130" cy="185" rx="44" ry="28" fill="rgba(255,119,18,0.15)"/>
          <circle cx="270" cy="140" r="60" fill="rgba(0,0,0,0.04)" stroke="rgba(0,0,0,0.08)" strokeWidth="1.5"/>
          <circle cx="270" cy="115" r="28" fill="rgba(0,0,0,0.1)"/>
          <ellipse cx="270" cy="185" rx="44" ry="28" fill="rgba(0,0,0,0.07)"/>
          <circle cx="410" cy="140" r="60" fill="rgba(255,119,18,0.06)" stroke="rgba(255,119,18,0.12)" strokeWidth="1.5"/>
          <circle cx="410" cy="115" r="28" fill="rgba(255,119,18,0.15)"/>
          <ellipse cx="410" cy="185" rx="44" ry="28" fill="rgba(255,119,18,0.1)"/>
          <rect x="80" y="225" width="100" height="8" rx="4" fill="rgba(0,0,0,0.1)"/>
          <rect x="90" y="241" width="80" height="6" rx="3" fill="rgba(255,119,18,0.3)"/>
          <rect x="220" y="225" width="100" height="8" rx="4" fill="rgba(0,0,0,0.1)"/>
          <rect x="230" y="241" width="80" height="6" rx="3" fill="rgba(255,119,18,0.3)"/>
          <rect x="360" y="225" width="100" height="8" rx="4" fill="rgba(0,0,0,0.1)"/>
          <rect x="370" y="241" width="80" height="6" rx="3" fill="rgba(255,119,18,0.3)"/>
        </>}
      </svg>
    </div>
  );
});

/* ── DATA ── */
const SERVICES_PREVIEW = [
  { icon:'mobile', title:'App Development', desc:'iOS & Android apps with React Native & Flutter.' },
  { icon:'globe', title:'Web Development', desc:'Custom websites and web apps, blazing-fast and SEO-ready.' },
  { icon:'cart', title:'E-Commerce', desc:'Shopify & WooCommerce stores built to convert.' },
  { icon:'meta', title:'Meta Advertising', desc:'Facebook & Instagram campaigns with real ROI.' },
  { icon:'google', title:'Google Ads', desc:'Search, Display & Shopping campaigns managed by experts.' },
  { icon:'film', title:'Media Production', desc:'Video production, photography, motion graphics & podcasts.' },
];

const STATS = [
  { val:'200+', label:'Projects Delivered', icon:'award' },
  { val:'98%', label:'Client Satisfaction', icon:'star' },
  { val:'$50M+', label:'Ad Spend Managed', icon:'trending' },
  { val:'5 Yrs', label:'Industry Experience', icon:'clock' },
];

const TESTIMONIALS = [
  { name:'Sarah Khan', role:'CEO, LuxeFashion', text:'M Media tripled our Shopify revenue in 90 days. Their Meta Ads team is the best we have worked with.', av:'SK', rating:5 },
  { name:'Ahmed Raza', role:'Founder, TechPulse', text:'The Flutter app is flawless — delivered two weeks ahead of schedule with an exceptional design.', av:'AR', rating:5 },
  { name:'Fatima Ali', role:'Marketing Director', text:'Our Google Ads ROAS went from 1.8x to 6.4x. They deeply understand data-driven marketing.', av:'FA', rating:5 },
  { name:'Omar Sheikh', role:'CEO, RealtyCo', text:'Complex platform, on time, on budget, and beautifully executed. Highly recommended.', av:'OS', rating:5 },
];

const PROCESS = [
  { n:'01', title:'Discovery', desc:'We audit your brand, audience, and competitors to build a focused growth strategy.', icon:'target' },
  { n:'02', title:'Design & Build', desc:'Our creative engineers design and build with obsessive attention to performance and UX.', icon:'design' },
  { n:'03', title:'Launch & Test', desc:'Rigorous QA, soft launch, and A/B testing to validate everything before full go-live.', icon:'bolt' },
  { n:'04', title:'Scale & Optimize', desc:'Continuous improvement cycles driven by data — scaling what works, cutting what does not.', icon:'trending' },
];

const PORTFOLIO = [
  { title:'LuxeFashion', cat:'Shopify + Meta Ads', tag:'E-Commerce', metric:'3.2× Revenue', col:'#ff7712' },
  { title:'HealthTrack Pro', cat:'Flutter App', tag:'Mobile', metric:'50K Downloads', col:'#ff9a45' },
  { title:'RealtyCo Platform', cat:'Next.js + Node', tag:'Web Dev', metric:'300% Traffic', col:'#ff7712' },
  { title:'BrandBlast', cat:'Meta & Google Ads', tag:'Marketing', metric:'8.4× ROAS', col:'#ff9a45' },
  { title:'NutriStore', cat:'WooCommerce', tag:'WordPress', metric:'120% Orders', col:'#ff7712' },
  { title:'CityView Docs', cat:'Video + Photography', tag:'Media', metric:'2M Views', col:'#ff9a45' },
];

/* ── COMPONENT ── */
const HomePage = memo(({ setPage }) => {
  useReveal();
  const go = (id) => { setPage(id); window.scrollTo({ top:0, behavior:'smooth' }); };

  return (
    <div>
      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-bg-pattern" />
        <div className="hero-grid" />
        <div className="container hero-content">
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:64, alignItems:'center' }}>
            <div>
             
            <h1
  className="hero-h1 anim-fadeup d1"
  style={{
    fontSize: "clamp(32px, 5vw, 76px)",
    lineHeight: "0.95",
    fontWeight: "900",
    color: "#000",
  }}
>
  We Build Brands
  <br />
  That <span style={{ color: "#ff7712" }}>Dominate</span>
  <br />
  Digitally.
</h1>
              <p className="hero-sub anim-fadeup d2" style={{ marginTop:24, marginBottom:40 }}>
                From pixel-perfect apps and websites to media production and high-ROAS ad campaigns — M Media Production is your end-to-end digital growth partner.
              </p>
              <div style={{ display:'flex', gap:14, flexWrap:'wrap' }} className="anim-fadeup d3">
                <button className="btn btn-primary" onClick={() => go('contact')}>
                  Start Your Project <Icon name="arrow" size={16} color="#fff" />
                </button>
                <button className="btn btn-outline" onClick={() => go('services')}>
                  <Icon name="eye" size={16} color="var(--ink)" /> Explore Services
                </button>
              </div>
              {/* trust row */}
              <div style={{ display:'flex', alignItems:'center', gap:20, marginTop:40 }} className="anim-fadeup d4">
                <div style={{ display:'flex' }}>
                  {['AK','SR','MR','FH'].map((av,i) => (
                    <div key={av} style={{ width:34, height:34, borderRadius:'50%', background:`hsl(${20+i*15},80%,${50+i*5}%)`, border:'2px solid #fff', display:'flex', alignItems:'center', justifyContent:'center', fontSize:11, fontWeight:700, color:'#fff', marginLeft: i ? -10 : 0, fontFamily:'var(--font-head)' }}>
                      {av}
                    </div>
                  ))}
                </div>
                <div>
                  <div style={{ display:'flex', gap:2 }}>
                    {[1,2,3,4,5].map(i => <Icon key={i} name="star" size={13} color="#ff7712" />)}
                  </div>
                  <div style={{ fontSize:12, color:'var(--muted)', marginTop:2 }}>Trusted by 200+ clients</div>
                </div>
              </div>
            </div>

            {/* visual */}
            <div className="hero-visual anim-fadein d2" style={{ display:'flex', flexDirection:'column', gap:0, position:'relative' }}>
              <ImgPlaceholder type="agency" h={380} />
              <div className="float-card float-card-1">
                <div style={{ width:36, height:36, borderRadius:10, background:'var(--brand)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                  <Icon name="trending" size={18} color="#fff" />
                </div>
                <div>
                  <div style={{ fontSize:12, fontWeight:700, color:'var(--ink)', fontFamily:'var(--font-head)' }}>8.4× ROAS</div>
                  <div style={{ fontSize:11, color:'var(--muted)' }}>Last campaign</div>
                </div>
              </div>
              <div className="float-card float-card-2">
                <div style={{ width:36, height:36, borderRadius:10, background:'rgba(255,119,18,0.12)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                  <Icon name="check" size={18} color="var(--brand)" />
                </div>
                <div>
                  <div style={{ fontSize:12, fontWeight:700, color:'var(--ink)', fontFamily:'var(--font-head)' }}>Project Delivered</div>
                  <div style={{ fontSize:11, color:'var(--muted)' }}>2 days early</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div style={{ background:'var(--ink)', padding:'16px 0', borderTop:'1px solid #1a1a1a' }}>
        <div className="marquee-wrap">
          <div className="marquee-track">
            {[...Array(2)].flatMap(() =>
              ['App Development','Shopify Experts','Meta Advertising','Google Ads','Video Production','WordPress CMS','Flutter Apps','Brand Photography','SEO & Growth','E-Commerce','Social Media'].map((t,i) => (
                <span key={`${t}-${i}`} style={{ display:'flex', alignItems:'center', gap:12, color:'#ffffff', fontSize:13, fontWeight:500 }}>
                  <Icon name="zap" size={12} color="var(--brand)" />
                  {t}
                </span>
              ))
            )}
          </div>
        </div>
      </div>

      {/* ── STATS ── */}
     <div className="stats-strip">
  <div className="container">
    <div className="grid-4">
      {STATS.map((s, i) => {
        const match = s.val.match(/^([0-9.]+)(.*)$/)
        const number = match?.[1] || s.val
        const suffix = match?.[2] || ""

        return (
          <div
            key={s.val}
            className="stat-item reveal"
            style={{ transitionDelay: `${i * 0.08}s` }}
          >
            <Icon name={s.icon} size={24} color="var(--brand)" />

            <div className="stat-num" style={{ marginTop: 12 }}>
              <span>{number}</span>
              {suffix}
            </div>

            <div className="stat-label">{s.label}</div>
          </div>
        )
      })}
    </div>
  </div>
</div>

      {/* ── SERVICES PREVIEW ── */}
      <section className="section">
        <div className="container">
          <div className="reveal" style={{ textAlign:'center', marginBottom:64 }}>
            <div className="section-label" style={{ justifyContent:'center' }}>What We Do</div>
            <h2 style={{ fontSize:'clamp(2rem,4vw,3rem)', fontWeight:900, marginTop:4, letterSpacing:'-0.02em' }}>
              Full-Spectrum Digital Solutions
            </h2>
            <p style={{ color:'var(--muted)', marginTop:16, maxWidth:520, margin:'16px auto 0', lineHeight:1.7 }}>
              Everything your brand needs to win online — development, media production, and performance marketing under one roof.
            </p>
          </div>

          <div className="grid-3">
            {SERVICES_PREVIEW.map((s,i) => (
              <div key={s.title} className="card reveal" style={{ transitionDelay:`${i*0.07}s` }}>
                <div className="icon-box" style={{ marginBottom:20 }}>
                  <Icon name={s.icon} size={22} color="var(--brand)" />
                </div>
                <h3 style={{ fontFamily:'var(--font-head)', fontWeight:700, fontSize:18, marginBottom:10 }}>{s.title}</h3>
                <p style={{ color:'var(--muted)', fontSize:14, lineHeight:1.7 }}>{s.desc}</p>
                <button onClick={() => go('services')} style={{ display:'flex', alignItems:'center', gap:6, marginTop:20, background:'none', border:'none', cursor:'pointer', color:'var(--brand)', fontWeight:600, fontSize:13, fontFamily:'var(--font-body)', padding:0 }}>
                  Learn More <Icon name="arrow" size={14} color="var(--brand)" />
                </button>
              </div>
            ))}
          </div>

          <div className="reveal" style={{ textAlign:'center', marginTop:48 }}>
            <button className="btn btn-outline" onClick={() => go('services')}>View All Services <Icon name="arrow" size={14} /></button>
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="section" style={{ background:'var(--off-white)', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)' }}>
        <div className="container">
          <div className="reveal" style={{ textAlign:'center', marginBottom:64 }}>
            <div className="section-label" style={{ justifyContent:'center' }}>How We Work</div>
            <h2 style={{ fontSize:'clamp(2rem,4vw,3rem)', fontWeight:900, letterSpacing:'-0.02em' }}>Our Proven Process</h2>
          </div>
          <div className="grid-4">
            {PROCESS.map((p,i) => (
              <div key={p.n} className="reveal" style={{ transitionDelay:`${i*0.1}s`, textAlign:'center' }}>
                <div style={{ width:60, height:60, borderRadius:16, background:'var(--brand)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 20px', boxShadow:'var(--shadow-brand)', position:'relative' }}>
                  <Icon name={p.icon} size={26} color="#fff" />
                  <div style={{ position:'absolute', top:-10, right:-10, width:24, height:24, borderRadius:'50%', background:'var(--ink)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:10, fontWeight:800, color:'#fff', fontFamily:'var(--font-head)' }}>
                    {p.n}
                  </div>
                </div>
                <h4 style={{ fontFamily:'var(--font-head)', fontWeight:700, fontSize:17, marginBottom:10 }}>{p.title}</h4>
                <p style={{ color:'var(--muted)', fontSize:14, lineHeight:1.7 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PORTFOLIO GRID ── */}
      <section className="section">
        <div className="container">
          <div className="reveal" style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', marginBottom:48, flexWrap:'wrap', gap:16 }}>
            <div>
              <div className="section-label">Our Work</div>
              <h2 style={{ fontSize:'clamp(2rem,4vw,3rem)', fontWeight:900, letterSpacing:'-0.02em', marginTop:4 }}>Results That Speak</h2>
            </div>
            <button className="btn btn-outline btn-sm" onClick={() => go('services')}>View All Work <Icon name="arrow" size={13}/></button>
          </div>
          <div className="grid-3">
            {PORTFOLIO.map((p,i) => (
              <div key={p.title} className="portfolio-item reveal" style={{ transitionDelay:`${i*0.07}s` }}>
                <div className="portfolio-thumb" style={{ background:`linear-gradient(135deg, ${p.col}18, ${p.col}08)`, display:'flex', alignItems:'center', justifyContent:'center', minHeight:200 }}>
                  <div style={{ textAlign:'center' }}>
                    <div style={{ width:64, height:64, borderRadius:16, background:`${p.col}25`, border:`1.5px solid ${p.col}40`, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 12px' }}>
                      <Icon name={i%2===0?'globe':'chart'} size={28} color={p.col} />
                    </div>
                    <div style={{ fontSize:12, padding:'4px 12px', borderRadius:100, background:`${p.col}15`, color:p.col, fontWeight:600, display:'inline-block', border:`1px solid ${p.col}30` }}>{p.tag}</div>
                  </div>
                </div>
                <div className="portfolio-overlay" style={{ opacity:1, background:'linear-gradient(to top, rgba(0,0,0,0.85) 0%,rgba(0,0,0,0.2) 60%, transparent 100%)' }}>
                  <div>
                    <div style={{ fontSize:11, color:'rgba(255,255,255,0.6)', marginBottom:4 }}>{p.cat}</div>
                    <div style={{ fontFamily:'var(--font-head)', fontWeight:700, fontSize:17, color:'#fff', marginBottom:6 }}>{p.title}</div>
                    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                      <div style={{ color:'var(--brand)', fontWeight:700, fontSize:14 }}>{p.metric}</div>
                      <Icon name="arrow-up-right" size={18} color="#fff" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="section" style={{ background:'var(--ink)', color:'#fff' }}>
        <div className="container">
          <div className="reveal" style={{ textAlign:'center', marginBottom:64 }}>
            <div className="section-label" style={{ justifyContent:'center' }}>Client Love</div>
            <h2 style={{ fontSize:'clamp(2rem,4vw,3rem)', fontWeight:900, letterSpacing:'-0.02em', color:'#fff' }}>
              What Our Clients Say
            </h2>
          </div>
          <div className="grid-2">
            {TESTIMONIALS.map((t,i) => (
              <div key={t.name} className="testi-card reveal" style={{ transitionDelay:`${i*0.08}s` }}>
                <div style={{ color:'rgba(255,119,18,0.25)', marginBottom:16 }}>
                  <Icon name="quote" size={28} color="rgba(255,119,18,0.25)" />
                </div>
                <div style={{ display:'flex', gap:2, marginBottom:14 }}>
                  {[1,2,3,4,5].map(s => <Icon key={s} name="star" size={13} color="#ff7712"/>)}
                </div>
                <p style={{ fontSize:14, color:'var(--muted)', lineHeight:1.8, marginBottom:20 }}>{t.text}</p>
                <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                  <div style={{ width:44, height:44, borderRadius:12, background:'linear-gradient(135deg,var(--brand),var(--brand-light,#ff9a45))', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'var(--font-head)', fontWeight:800, fontSize:14, color:'#fff', flexShrink:0 }}>
                    {t.av}
                  </div>
                  <div>
                    <div style={{ fontFamily:'var(--font-head)', fontWeight:700, fontSize:14 }}>{t.name}</div>
                    <div style={{ fontSize:12, color:'var(--brand)' }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section">
        <div className="container">
          <div className="highlight-box reveal">
            <div style={{ marginBottom:24 }}>
              <Icon name="bolt" size={40} color="rgba(255,255,255,0.8)" />
            </div>
            <h2 style={{ fontFamily:'var(--font-head)', fontSize:'clamp(2rem,4vw,3rem)', fontWeight:900, color:'#fff', marginBottom:16, letterSpacing:'-0.02em' }}>
              Ready to Grow Your Brand?
            </h2>
            <p style={{ color:'rgba(255,255,255,0.75)', fontSize:16, maxWidth:480, margin:'0 auto 36px', lineHeight:1.7 }}>
              Get a free strategy session and discover how M Media Production can scale your digital presence.
            </p>
            <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap' }}>
              <button className="btn btn-white" onClick={() => go('contact')}>
                Book Free Consultation <Icon name="arrow" size={16} color="var(--brand)" />
              </button>
              <button className="btn" style={{ background:'rgba(255,255,255,0.15)', color:'#fff', border:'1.5px solid rgba(255,255,255,0.3)', backdropFilter:'blur(8px)' }} onClick={() => go('services')}>
                Explore Services
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
});

export default HomePage;
