import React, { memo } from 'react';
import Icon from '../components/Icon';
import useReveal from '../components/useReveal';

const MEDIA_SERVICES = [
  {
    icon:'video',
    title:'Video Production',
    sub:'Brand Films & Commercials',
    desc:'Full-service video production from concept to delivery. Corporate films, product commercials, social media videos, and branded content that captivates audiences.',
    features:['Concept & Scripting','Pre-Production Planning','Professional Filming','4K Cinematography','Color Grading','Sound Design'],
    tags:['4K Video','Drone Footage','Color Grade','Sound Design','Motion Graphics'],
  },
  {
    icon:'camera',
    title:'Brand Photography',
    sub:'Professional Photography',
    desc:'High-impact brand photography including product shoots, corporate headshots, lifestyle photography, and event coverage that tells your brand story visually.',
    features:['Product Photography','Lifestyle Shoots','Corporate Portraits','Event Coverage','Photo Editing','Brand Style Guide'],
    tags:['Product Shots','Lifestyle','Corporate','Events','Retouching'],
  },
  {
    icon:'animation',
    title:'Motion Graphics & Animation',
    sub:'Visual Storytelling',
    desc:'Engaging 2D and 3D animations, motion graphics, explainer videos, and animated social content. From logo reveals to full-scale animated commercials.',
    features:['2D Animation','3D Renders','Logo Animation','Explainer Videos','Social Animations','Infographics'],
    tags:['After Effects','Cinema 4D','2D/3D','Explainers','Infographics'],
  },
  {
    icon:'mic',
    title:'Podcast Production',
    sub:'Audio & Podcast',
    desc:'Complete podcast production including studio-quality recording, professional audio editing, intro/outro music, and distribution to all major podcast platforms.',
    features:['Studio Recording','Audio Editing','Intro/Outro Music','Show Notes','Distribution','Cover Art Design'],
    tags:['Recording','Editing','Distribution','Spotify','Apple Podcasts'],
  },
  {
    icon:'drone',
    title:'Drone Cinematography',
    sub:'Aerial Videography',
    desc:'Licensed drone pilots capturing breathtaking aerial footage for real estate, events, construction progress, travel content, and cinematic brand films.',
    features:['4K Aerial Footage','Licensed Pilots','Real Estate Shoots','Event Aerial','Cinematic Grading','Delivery & Licensing'],
    tags:['DJI Mavic','4K Aerial','Real Estate','Events','Licensed'],
  },
  {
    icon:'speaker',
    title:'Voiceover & Sound Design',
    sub:'Audio Production',
    desc:'Professional voiceover talent, custom sound design, jingle production, and audio branding that gives your brand a distinct voice and identity.',
    features:['Professional Voiceover','Jingle Production','Sound Branding','Audio Editing','Multi-language','Script Writing'],
    tags:['Voiceover','Jingles','Sound Branding','Audio Editing','Multi-lang'],
  },
  {
    icon:'broadcast',
    title:'Live Streaming & Events',
    sub:'Live Production',
    desc:'Professional live streaming production for product launches, conferences, webinars, and corporate events with multi-camera setups and real-time graphics.',
    features:['Multi-Camera Setup','Live Graphics','Stream Management','Recording','Post-Production','Social Distribution'],
    tags:['Live Stream','Multi-Cam','Webinars','Conferences','YouTube Live'],
  },
  {
    icon:'edit',
    title:'Post-Production & Editing',
    sub:'Video Editing',
    desc:'Expert post-production services including video editing, colour correction, VFX, subtitle creation, and full delivery for all platforms and formats.',
    features:['Video Editing','Color Correction','VFX & Compositing','Subtitles & Captions','Format Delivery','Social Cut-downs'],
    tags:['Premiere Pro','DaVinci','After Effects','VFX','Color'],
  },
];

const GEAR = [
  { icon:'video', label:'Sony FX6 & A7S III' },
  { icon:'drone', label:'DJI Mavic 3 Pro' },
  { icon:'camera', label:'Phase One Medium Format' },
  { icon:'mic', label:'Neumann & Rode Mics' },
  { icon:'film', label:'DaVinci Resolve Studio' },
  { icon:'speaker', label:'Pro Tools & Logic Pro X' },
];

const WORKS = [
  { title:'Telenor Brand Film', cat:'Corporate Video', icon:'video', metric:'4.2M Views' },
  { title:'HBL Campaign', cat:'Commercial', icon:'camera', metric:'National TV' },
  { title:'Lahore Food Festival', cat:'Event Coverage', icon:'film', metric:'1K hrs Footage' },
  { title:'TechTalks Podcast', cat:'Podcast', icon:'mic', metric:'80K Listeners' },
  { title:'Packages Mall Aerial', cat:'Drone', icon:'drone', metric:'2M Impressions' },
  { title:'Nishat Linen Lookbook', cat:'Photography', icon:'image', metric:'50K Saves' },
];

const MediaProductionPage = memo(({ setPage }) => {
  useReveal();
  const go = (id) => { setPage(id); window.scrollTo({ top:0, behavior:'smooth' }); };

  return (
    <div>
      {/* HERO */}
      <section style={{ background:'var(--ink)', minHeight:'70vh', display:'flex', alignItems:'center', paddingTop:100, paddingBottom:80, position:'relative', overflow:'hidden' }}>
        {/* BG SVG */}
        <svg style={{ position:'absolute', inset:0, width:'100%', height:'100%', opacity:0.04, pointerEvents:'none' }} viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice">
          <circle cx="900" cy="100" r="300" fill="var(--brand)" />
          <circle cx="200" cy="500" r="200" fill="var(--brand)" />
          <rect x="500" y="150" width="4" height="300" fill="var(--brand)" />
          <rect x="600" y="100" width="4" height="400" fill="var(--brand)" />
          <rect x="700" y="200" width="4" height="200" fill="var(--brand)" />
        </svg>
        <div className="container" style={{ position:'relative', zIndex:1 }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:64, alignItems:'center' }}>
            <div>
              <div className="badge badge-white anim-fadeup" style={{ marginBottom:24, display:'inline-flex' }}>
                <Icon name="film" size={14} color="#fff" /> Media Production
              </div>
              <h1 className="anim-fadeup d1" style={{ fontSize:'clamp(2.4rem,5vw,4rem)', fontWeight:900, color:'#fff', lineHeight:1.05, letterSpacing:'-0.02em', marginBottom:20 }}>
                Cinematic Content<br />That <span style={{ color:'var(--brand)' }}>Commands</span><br />Attention.
              </h1>
              <p className="anim-fadeup d2" style={{ color:'#888', fontSize:16, lineHeight:1.75, maxWidth:480, marginBottom:36 }}>
                From brand films and drone cinematography to podcasts and live productions — we create visual content that moves audiences and drives business results.
              </p>
              <div style={{ display:'flex', gap:14, flexWrap:'wrap' }} className="anim-fadeup d3">
                <button className="btn btn-primary" onClick={() => go('contact')}>
                  Start a Production <Icon name="arrow" size={16} color="#fff" />
                </button>
                <button className="btn" style={{ background:'rgba(255,255,255,0.08)', color:'#fff', border:'1.5px solid rgba(255,255,255,0.2)', backdropFilter:'blur(8px)' }} onClick={() => go('contact')}>
                  <Icon name="play" size={14} color="#fff" /> View Showreel
                </button>
              </div>
            </div>
            {/* visual */}
            <div className="anim-fadein d2" style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
              {[
                { icon:'video', label:'Video Production', bg:'rgba(255,119,18,0.15)' },
                { icon:'camera', label:'Photography', bg:'rgba(255,119,18,0.1)' },
                { icon:'drone', label:'Drone & Aerial', bg:'rgba(255,119,18,0.08)' },
                { icon:'mic', label:'Podcast Studio', bg:'rgba(255,119,18,0.12)' },
              ].map(c => (
                <div key={c.label} style={{ borderRadius:16, padding:24, background:c.bg, border:'1px solid rgba(255,119,18,0.2)', display:'flex', flexDirection:'column', gap:12 }}>
                  <div style={{ width:44, height:44, borderRadius:12, background:'rgba(255,119,18,0.2)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                    <Icon name={c.icon} size={22} color="var(--brand)" />
                  </div>
                  <div style={{ fontSize:13, fontWeight:600, color:'rgba(255,255,255,0.7)', fontFamily:'var(--font-head)' }}>{c.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <div style={{ background:'var(--brand)', padding:'28px 0' }}>
        <div className="container">
          <div className="grid-4" style={{ textAlign:'center' }}>
            {[{v:'500+',l:'Videos Produced'},{v:'200+',l:'Photo Shoots'},{v:'2M+',l:'Total Views'},{v:'8',l:'Studios & Locations'}].map(s => (
              <div key={s.v}>
                <div style={{ fontFamily:'var(--font-head)', fontWeight:900, fontSize:'2rem', color:'#fff' }}>{s.v}</div>
                <div style={{ fontSize:13, color:'rgba(255,255,255,0.75)', marginTop:4 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SERVICES GRID */}
      <section className="section">
        <div className="container">
          <div className="reveal" style={{ textAlign:'center', marginBottom:64 }}>
            <div className="section-label" style={{ justifyContent:'center' }}>Our Production Services</div>
            <h2 style={{ fontSize:'clamp(2rem,4vw,3rem)', fontWeight:900, letterSpacing:'-0.02em', marginTop:4 }}>
              Full-Service Media Production
            </h2>
            <p style={{ color:'var(--muted)', marginTop:16, maxWidth:520, margin:'16px auto 0', lineHeight:1.7 }}>
              From pre-production to final delivery — we handle every frame, every pixel, every sound.
            </p>
          </div>
          <div className="grid-2" style={{ gap:24 }}>
            {MEDIA_SERVICES.map((s,i) => (
              <div key={s.title} className="media-card reveal" style={{ transitionDelay:`${i*0.06}s` }}>
                <div className="media-card-accent" />
                <div style={{ display:'flex', alignItems:'flex-start', gap:18, marginBottom:20 }}>
                  <div className="icon-box-dark" style={{ width:52, height:52, borderRadius:14, flexShrink:0 }}>
                    <Icon name={s.icon} size={24} color="var(--brand)" />
                  </div>
                  <div>
                    <div style={{ fontSize:11, color:'var(--brand)', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.08em', marginBottom:4 }}>{s.sub}</div>
                    <h3 style={{ fontFamily:'var(--font-head)', fontWeight:700, fontSize:20, color:'#fff' }}>{s.title}</h3>
                  </div>
                </div>
                <p style={{ color:'#888', fontSize:14, lineHeight:1.75, marginBottom:20 }}>{s.desc}</p>
                <ul className="check-list" style={{ marginBottom:20 }}>
                  {s.features.slice(0,4).map(f => (
                    <li key={f} style={{ color:'#777' }}>
                      <Icon name="check" size={13} color="var(--brand)" strokeWidth={2.5} />
                      {f}
                    </li>
                  ))}
                </ul>
                <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
                  {s.tags.slice(0,4).map(t => (
                    <span key={t} style={{ padding:'3px 10px', borderRadius:100, fontSize:11, fontWeight:500, background:'rgba(255,119,18,0.12)', color:'var(--brand)', border:'1px solid rgba(255,119,18,0.2)' }}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GEAR / TOOLS */}
      <section className="section-sm" style={{ background:'var(--off-white)', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)' }}>
        <div className="container">
          <div className="reveal" style={{ textAlign:'center', marginBottom:40 }}>
            <div className="section-label" style={{ justifyContent:'center' }}>Professional Gear</div>
            <h2 style={{ fontSize:'clamp(1.6rem,3vw,2.4rem)', fontWeight:900, letterSpacing:'-0.02em', marginTop:4 }}>Industry-Grade Equipment</h2>
          </div>
          <div className="grid-3">
            {GEAR.map((g,i) => (
              <div key={g.label} className="reveal" style={{ transitionDelay:`${i*0.07}s`, display:'flex', alignItems:'center', gap:14, padding:'20px 24px', borderRadius:12, background:'var(--white)', border:'1px solid var(--border)', boxShadow:'var(--shadow)' }}>
                <div style={{ width:44, height:44, borderRadius:12, background:'var(--brand-pale)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                  <Icon name={g.icon} size={22} color="var(--brand)" />
                </div>
                <span style={{ fontFamily:'var(--font-head)', fontWeight:600, fontSize:15 }}>{g.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RECENT WORK */}
      <section className="section">
        <div className="container">
          <div className="reveal" style={{ textAlign:'center', marginBottom:56 }}>
            <div className="section-label" style={{ justifyContent:'center' }}>Portfolio</div>
            <h2 style={{ fontSize:'clamp(2rem,4vw,3rem)', fontWeight:900, letterSpacing:'-0.02em', marginTop:4 }}>Recent Productions</h2>
          </div>
          <div className="grid-3">
            {WORKS.map((w,i) => (
              <div key={w.title} className="portfolio-item reveal" style={{ transitionDelay:`${i*0.07}s` }}>
                <div className="portfolio-thumb" style={{ background:`linear-gradient(135deg, rgba(255,119,18,${0.06+i*0.02}), rgba(10,10,10,0.8))`, minHeight:200, display:'flex', alignItems:'center', justifyContent:'center' }}>
                  <div style={{ textAlign:'center' }}>
                    <div style={{ width:64, height:64, borderRadius:16, background:'rgba(255,119,18,0.2)', border:'1.5px solid rgba(255,119,18,0.35)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 12px' }}>
                      <Icon name={w.icon} size={28} color="var(--brand)" />
                    </div>
                    <span style={{ fontSize:12, padding:'4px 14px', borderRadius:100, background:'rgba(255,119,18,0.15)', color:'var(--brand)', fontWeight:600, border:'1px solid rgba(255,119,18,0.3)' }}>{w.cat}</span>
                  </div>
                </div>
                <div className="portfolio-overlay" style={{ opacity:1, background:'linear-gradient(to top, rgba(0,0,0,0.88) 0%,rgba(0,0,0,0.2) 60%,transparent 100%)' }}>
                  <div>
                    <div style={{ fontSize:11, color:'rgba(255,255,255,0.55)', marginBottom:4 }}>{w.cat}</div>
                    <div style={{ fontFamily:'var(--font-head)', fontWeight:700, fontSize:17, color:'#fff', marginBottom:6 }}>{w.title}</div>
                    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                      <div style={{ color:'var(--brand)', fontWeight:700, fontSize:13 }}>{w.metric}</div>
                      <Icon name="play" size={16} color="#fff" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section" style={{ background:'var(--ink)' }}>
        <div className="container">
          <div className="reveal" style={{ textAlign:'center', marginBottom:64 }}>
            <div className="section-label" style={{ justifyContent:'center' }}>Production Workflow</div>
            <h2 style={{ fontSize:'clamp(2rem,4vw,3rem)', fontWeight:900, letterSpacing:'-0.02em', color:'#fff', marginTop:4 }}>From Brief to Broadcast</h2>
          </div>
          <div className="grid-4">
            {[
              { n:'01', icon:'edit', title:'Creative Brief', desc:'We align on vision, messaging, audience, and deliverables before a single camera rolls.' },
              { n:'02', icon:'film', title:'Pre-Production', desc:'Scripting, storyboarding, location scouting, talent casting, and full shoot scheduling.' },
              { n:'03', icon:'video', title:'Production', desc:'Multi-camera filming, lighting setup, direction, and on-set sound recording.' },
              { n:'04', icon:'settings', title:'Post & Delivery', desc:'Editing, color grading, sound design, and multi-format delivery for every platform.' },
            ].map((p,i) => (
              <div key={p.n} className="reveal" style={{ textAlign:'center', transitionDelay:`${i*0.1}s` }}>
                <div style={{ width:60, height:60, borderRadius:16, background:'var(--brand)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 20px', boxShadow:'var(--shadow-brand)', position:'relative' }}>
                  <Icon name={p.icon} size={26} color="#fff" />
                  <div style={{ position:'absolute', top:-10, right:-10, width:24, height:24, borderRadius:'50%', background:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontSize:10, fontWeight:800, color:'var(--brand)', fontFamily:'var(--font-head)' }}>
                    {p.n}
                  </div>
                </div>
                <h4 style={{ fontFamily:'var(--font-head)', fontWeight:700, fontSize:17, color:'#fff', marginBottom:10 }}>{p.title}</h4>
                <p style={{ color:'#666', fontSize:14, lineHeight:1.7 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <div className="highlight-box reveal">
            <div style={{ marginBottom:20 }}><Icon name="camera" size={40} color="rgba(255,255,255,0.85)" /></div>
            <h2 style={{ fontFamily:'var(--font-head)', fontSize:'clamp(1.8rem,3vw,2.8rem)', fontWeight:900, color:'#fff', marginBottom:16 }}>
              Ready to Create Something Extraordinary?
            </h2>
            <p style={{ color:'rgba(255,255,255,0.75)', fontSize:15, maxWidth:460, margin:'0 auto 36px', lineHeight:1.7 }}>
              Tell us your vision. We will bring it to life with cinematic quality and strategic storytelling.
            </p>
            <button className="btn btn-white" onClick={() => go('contact')}>
              Start Your Production <Icon name="arrow" size={16} color="var(--brand)" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
});

export default MediaProductionPage;
