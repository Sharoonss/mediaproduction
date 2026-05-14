import React, { memo, useState } from 'react';
import Icon from '../components/Icon';
import useReveal from '../components/useReveal';

const ALL_SERVICES = [
  {
    icon:'mobile', title:'App Development', sub:'iOS & Android',
    desc:'We build native and cross-platform mobile applications using React Native and Flutter. Scalable architecture, stunning UI, and App Store optimization included.',
    tags:['React Native','Flutter','iOS','Android','Firebase','App Store'],
    features:['UI/UX Design','Backend Integration','Push Notifications','Offline Support','Performance Tuning','App Store Submission'],
  },
  {
    icon:'globe', title:'Web Development', sub:'Custom Web Solutions',
    desc:'From landing pages to full SaaS platforms — we engineer fast, SEO-optimized, conversion-focused websites and web applications.',
    tags:['React','Next.js','Node.js','Laravel','Vue.js','TypeScript'],
    features:['Responsive Design','SEO Optimization','CMS Integration','API Development','Cloud Deployment','Performance Audits'],
  },
  {
    icon:'cart', title:'E-Commerce Development', sub:'Online Store Experts',
    desc:'Full-featured online stores with seamless checkout, inventory management, and payment gateway integration across all major platforms.',
    tags:['Shopify','WooCommerce','Magento','Stripe','PayPal','Analytics'],
    features:['Product Management','Payment Integration','Cart Abandonment','Inventory Sync','Multi-Currency','Analytics Dashboard'],
  },
  {
    icon:'shopify', title:'Shopify Development', sub:'Shopify Partner',
    desc:'Custom Shopify themes, private apps, and advanced integrations. Conversion-optimized storefronts that maximize your Shopify revenue.',
    tags:['Shopify Plus','Liquid','Custom Apps','Headless','Theme Dev','Klaviyo'],
    features:['Custom Theme Design','Speed Optimization','App Development','Migration','Shopify Plus','Subscription Products'],
  },
  {
    icon:'wordpress', title:'WordPress & CMS', sub:'Content Management',
    desc:'Powerful WordPress websites with custom themes, plugins, WooCommerce, and Elementor — complete with training and support.',
    tags:['WordPress','WooCommerce','Elementor','ACF','WPML','Yoast'],
    features:['Custom Themes','Plugin Development','WooCommerce','Performance','Security Hardening','Training'],
  },
  {
    icon:'code', title:'SaaS & Custom Software', sub:'Enterprise Solutions',
    desc:'End-to-end custom software development for startups and enterprises. Clean code, scalable architecture, and agile delivery.',
    tags:['React','Node.js','Python','AWS','PostgreSQL','Docker'],
    features:['System Architecture','API Design','Microservices','Cloud Infrastructure','CI/CD Pipelines','24/7 Support'],
  },
  {
    icon:'meta', title:'Meta Advertising', sub:'Facebook & Instagram Ads',
    desc:'Data-driven Meta advertising campaigns from awareness to conversion. We manage creative, targeting, bidding, and reporting.',
    tags:['Facebook Ads','Instagram Ads','Reels','Retargeting','Lookalike','CAPI'],
    features:['Campaign Strategy','Creative Production','Audience Research','Retargeting','A/B Testing','Conversion Tracking'],
  },
  {
    icon:'google', title:'Google Ads', sub:'Search, Display & Shopping',
    desc:'Dominate Google search with expertly managed PPC campaigns. Shopping Ads, YouTube, Display, and Performance Max.',
    tags:['Search','Display','Shopping','YouTube','PMax','Smart Bidding'],
    features:['Keyword Research','Ad Copywriting','Landing Pages','Bid Optimization','Negative Keywords','Monthly Reports'],
  },
  {
    icon:'chart', title:'Social Media Marketing', sub:'Full-Service Management',
    desc:'Strategic content creation, scheduling, community management, and growth hacking across Instagram, TikTok, LinkedIn, and more.',
    tags:['Instagram','TikTok','LinkedIn','Content','Strategy','Analytics'],
    features:['Content Calendar','Graphic Design','Reel Production','Community Mgmt','Influencer Outreach','Monthly Analytics'],
  },
  {
    icon:'seo', title:'SEO & Content Marketing', sub:'Organic Growth',
    desc:'Comprehensive SEO audits, technical optimization, link building, and content strategies that rank on Google and drive qualified traffic.',
    tags:['Technical SEO','On-Page','Backlinks','Content','Local SEO','Core Web Vitals'],
    features:['SEO Audit','Keyword Strategy','On-Page Optimization','Content Writing','Link Building','Rank Tracking'],
  },
  {
    icon:'design', title:'UI/UX Design', sub:'User Experience',
    desc:'Research-driven UI/UX design — wireframes, prototypes, design systems, and user testing to maximize conversion and retention.',
    tags:['Figma','Prototyping','Design System','User Research','Wireframes','Accessibility'],
    features:['User Research','Wireframing','Prototype Testing','Design Systems','Handoff to Dev','Accessibility Audit'],
  },
  {
    icon:'settings', title:'Maintenance & Support', sub:'Ongoing Care',
    desc:'Monthly retainer plans covering updates, uptime monitoring, security patches, performance tuning, and dedicated support.',
    tags:['Updates','Monitoring','Security','Backups','Speed','Support'],
    features:['24/7 Monitoring','Security Updates','Weekly Backups','Performance Reports','Priority Support','Quarterly Reviews'],
  },
];

const ServiceCard = memo(({ s, i }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="card reveal"
      style={{ transitionDelay:`${i * 0.05}s`, height:'100%' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="icon-box" style={{ marginBottom:20, background: hovered ? 'var(--brand)' : 'var(--brand-pale)' }}>
        <Icon name={s.icon} size={22} color={hovered ? '#fff' : 'var(--brand)'} />
      </div>
      <div style={{ fontSize:11, fontWeight:700, color:'var(--brand)', textTransform:'uppercase', letterSpacing:'0.08em', marginBottom:6 }}>{s.sub}</div>
      <h3 style={{ fontFamily:'var(--font-head)', fontWeight:700, fontSize:20, marginBottom:12 }}>{s.title}</h3>
      <p style={{ color:'var(--muted)', fontSize:14, lineHeight:1.75, marginBottom:20 }}>{s.desc}</p>
      <ul className="check-list" style={{ marginBottom:20 }}>
        {s.features.slice(0,4).map(f => (
          <li key={f}>
            <Icon name="check" size={14} color="var(--brand)" strokeWidth={2.5} />
            {f}
          </li>
        ))}
      </ul>
      <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
        {s.tags.slice(0,4).map(t => <span key={t} className="tag">{t}</span>)}
      </div>
    </div>
  );
});

const ServicesPage = memo(({ setPage }) => {
  useReveal();
  const go = (id) => { setPage(id); window.scrollTo({ top:0, behavior:'smooth' }); };

  const software = ALL_SERVICES.slice(0, 6);
  const marketing = ALL_SERVICES.slice(6, 10);
  const creative  = ALL_SERVICES.slice(10);

  return (
    <div>
      {/* HERO */}
      <section style={{ background:'var(--ink)', paddingTop:130, paddingBottom:80 }}>
        <div className="container" style={{ textAlign:'center' }}>
          <div className="badge badge-white anim-fadeup" style={{ marginBottom:24, display:'inline-flex' }}>
            <Icon name="settings" size={14} color="#fff" /> All Services
          </div>
          <h1 className="anim-fadeup d1" style={{ fontSize:'clamp(2.5rem,6vw,4.5rem)', fontWeight:900, color:'#fff', letterSpacing:'-0.02em', lineHeight:1.05, marginBottom:20 }}>
            Everything Your Brand<br /><span style={{ color:'var(--brand)' }}>Needs to Win Online</span>
          </h1>
          <p className="anim-fadeup d2" style={{ color:'#888', fontSize:17, maxWidth:560, margin:'0 auto 40px', lineHeight:1.7 }}>
            Software development, media production, and performance marketing — all under one roof, all built to convert and scale.
          </p>
          <button className="btn btn-primary anim-fadeup d3" onClick={() => go('contact')}>
            Request a Free Proposal <Icon name="arrow" size={16} color="#fff" />
          </button>
        </div>
      </section>

      {/* SOFTWARE */}
      <section className="section">
        <div className="container">
          <div className="reveal" style={{ marginBottom:48 }}>
            <div style={{ display:'flex', alignItems:'center', gap:16, marginBottom:4 }}>
              <div style={{ width:40, height:40, borderRadius:10, background:'var(--brand-pale)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                <Icon name="code" size={20} color="var(--brand)" />
              </div>
              <h2 style={{ fontFamily:'var(--font-head)', fontWeight:800, fontSize:'clamp(1.6rem,3vw,2.4rem)' }}>Software Development</h2>
              <div style={{ flex:1, height:1, background:'var(--border)' }} />
            </div>
            <p style={{ color:'var(--muted)', fontSize:14, marginLeft:56 }}>End-to-end development for apps, websites, and custom software.</p>
          </div>
          <div className="grid-3">
            {software.map((s,i) => <ServiceCard key={s.title} s={s} i={i} />)}
          </div>
        </div>
      </section>

      {/* MARKETING */}
      <section className="section" style={{ background:'var(--off-white)', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)' }}>
        <div className="container">
          <div className="reveal" style={{ marginBottom:48 }}>
            <div style={{ display:'flex', alignItems:'center', gap:16, marginBottom:4 }}>
              <div style={{ width:40, height:40, borderRadius:10, background:'var(--brand-pale)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                <Icon name="target" size={20} color="var(--brand)" />
              </div>
              <h2 style={{ fontFamily:'var(--font-head)', fontWeight:800, fontSize:'clamp(1.6rem,3vw,2.4rem)' }}>Digital Marketing</h2>
              <div style={{ flex:1, height:1, background:'var(--border-dark)' }} />
            </div>
            <p style={{ color:'var(--muted)', fontSize:14, marginLeft:56 }}>Data-driven campaigns on Meta, Google, and social platforms that generate real ROI.</p>
          </div>
          <div className="grid-2" style={{ gap:24 }}>
            {marketing.map((s,i) => <ServiceCard key={s.title} s={s} i={i} />)}
          </div>
        </div>
      </section>

      {/* CREATIVE / SUPPORT */}
      <section className="section">
        <div className="container">
          <div className="reveal" style={{ marginBottom:48 }}>
            <div style={{ display:'flex', alignItems:'center', gap:16, marginBottom:4 }}>
              <div style={{ width:40, height:40, borderRadius:10, background:'var(--brand-pale)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                <Icon name="design" size={20} color="var(--brand)" />
              </div>
              <h2 style={{ fontFamily:'var(--font-head)', fontWeight:800, fontSize:'clamp(1.6rem,3vw,2.4rem)' }}>Creative & Support</h2>
              <div style={{ flex:1, height:1, background:'var(--border)' }} />
            </div>
          </div>
          <div className="grid-2" style={{ gap:24 }}>
            {creative.map((s,i) => <ServiceCard key={s.title} s={s} i={i} />)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm">
        <div className="container">
          <div className="highlight-box reveal">
            <h2 style={{ fontFamily:'var(--font-head)', fontSize:'clamp(1.8rem,3vw,2.8rem)', fontWeight:900, color:'#fff', marginBottom:16 }}>
              Not Sure Which Service You Need?
            </h2>
            <p style={{ color:'rgba(255,255,255,0.75)', fontSize:15, maxWidth:440, margin:'0 auto 32px', lineHeight:1.7 }}>
              Schedule a free 30-minute strategy call. We will audit your current setup and recommend a custom plan.
            </p>
            <button className="btn btn-white" onClick={() => go('contact')}>
              Book Free Strategy Call <Icon name="arrow" size={16} color="var(--brand)" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
});

export default ServicesPage;
