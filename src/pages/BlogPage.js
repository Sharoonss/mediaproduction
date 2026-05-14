import React, { memo, useState, useMemo } from 'react';
import Icon from '../components/Icon';
import useReveal from '../components/useReveal';

const POSTS = [
  { title:'How to Scale Your Shopify Store with Meta Ads in 2025', cat:'E-Commerce', date:'May 8, 2025', read:'6 min', icon:'cart', color:'#ff7712', excerpt:'Learn the exact Meta Ads funnel strategy we used to 3x a Shopify store\'s revenue in 90 days — from creative to targeting to retargeting.' },
  { title:'React Native vs Flutter: The 2025 Decision Guide', cat:'App Development', date:'Apr 29, 2025', read:'8 min', icon:'mobile', color:'#ff9a45', excerpt:'We break down the real-world differences between React Native and Flutter after building 40+ apps on both platforms.' },
  { title:'The Complete Guide to Google Ads Smart Bidding Strategies', cat:'Google Ads', date:'Apr 18, 2025', read:'10 min', icon:'google', color:'#ff7712', excerpt:'Target CPA, Target ROAS, Maximize Conversions — understanding when to use each bidding strategy and how to transition safely.' },
  { title:'WordPress Performance Optimization: 12 Expert Tips for 2025', cat:'WordPress', date:'Apr 5, 2025', read:'7 min', icon:'wordpress', color:'#ff9a45', excerpt:'Get your WordPress site under 2 seconds load time with these 12 proven techniques used on our client sites.' },
  { title:'Content Pillars That Drive Real Instagram Growth in 2025', cat:'Social Media', date:'Mar 24, 2025', read:'5 min', icon:'instagram', color:'#ff7712', excerpt:'Stop posting randomly. Here\'s the content pillar framework we use to grow brand accounts by 10K+ followers per month.' },
  { title:'SEO in 2025: What Actually Moves the Needle', cat:'SEO', date:'Mar 12, 2025', read:'9 min', icon:'seo', color:'#ff9a45', excerpt:'After analyzing 200+ websites, here are the SEO factors that are genuinely driving rankings in 2025 — and what to stop wasting time on.' },
  { title:'Video Production on a Budget: Professional Results for Less', cat:'Media Production', date:'Mar 1, 2025', read:'6 min', icon:'video', color:'#ff7712', excerpt:'You do not need a $50K budget for great video. Here\'s how we produce broadcast-quality brand films cost-effectively.' },
  { title:'Shopify vs WooCommerce: Which Platform Wins in 2025?', cat:'E-Commerce', date:'Feb 20, 2025', read:'8 min', icon:'shopify', color:'#ff9a45', excerpt:'An honest, data-backed comparison of Shopify and WooCommerce after building 80+ stores on both platforms.' },
  { title:'Meta Ads Creative Fatigue: How to Diagnose and Fix It Fast', cat:'Meta Ads', date:'Feb 8, 2025', read:'5 min', icon:'meta', color:'#ff7712', excerpt:'When your winning ads stop performing, creative fatigue is usually the culprit. Here\'s our systematic refresh process.' },
];

const CATEGORIES = ['All', ...Array.from(new Set(POSTS.map(p => p.cat)))];

const BlogCard = memo(({ post, i }) => (
  <article className="blog-card reveal" style={{ transitionDelay:`${i * 0.06}s` }}>
    <div className="blog-thumb-img" style={{ background:`linear-gradient(135deg, ${post.color}12, ${post.color}06)`, minHeight:200, position:'relative' }}>
      <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:12 }}>
        <div style={{ width:60, height:60, borderRadius:16, background:`${post.color}20`, border:`1.5px solid ${post.color}35`, display:'flex', alignItems:'center', justifyContent:'center' }}>
          <Icon name={post.icon} size={26} color={post.color} />
        </div>
        <span style={{ fontSize:11, padding:'4px 12px', borderRadius:100, background:`${post.color}15`, color:post.color, fontWeight:700, border:`1px solid ${post.color}30`, textTransform:'uppercase', letterSpacing:'0.06em' }}>
          {post.cat}
        </span>
      </div>
    </div>
    <div className="blog-content">
      <div style={{ display:'flex', alignItems:'center', gap:16, marginBottom:12 }}>
        <span style={{ display:'flex', alignItems:'center', gap:5, fontSize:12, color:'var(--muted)' }}>
          <Icon name="calendar" size={12} color="var(--brand)" />{post.date}
        </span>
        <span style={{ display:'flex', alignItems:'center', gap:5, fontSize:12, color:'var(--muted)' }}>
          <Icon name="clock" size={12} color="var(--brand)" />{post.read} read
        </span>
      </div>
      <h3 style={{ fontFamily:'var(--font-head)', fontWeight:700, fontSize:17, lineHeight:1.4, marginBottom:12, color:'var(--ink)' }}>{post.title}</h3>
      <p style={{ fontSize:13, color:'var(--muted)', lineHeight:1.7, marginBottom:18 }}>{post.excerpt}</p>
      <button style={{ display:'flex', alignItems:'center', gap:6, background:'none', border:'none', cursor:'pointer', color:'var(--brand)', fontWeight:700, fontSize:13, fontFamily:'var(--font-body)', padding:0 }}>
        Read Article <Icon name="arrow" size={13} color="var(--brand)" />
      </button>
    </div>
  </article>
));

const BlogPage = memo(({ setPage }) => {
  useReveal();
  const [active, setActive] = useState('All');
  const go = (id) => { setPage(id); window.scrollTo({ top:0, behavior:'smooth' }); };

  const filtered = useMemo(() => active === 'All' ? POSTS : POSTS.filter(p => p.cat === active), [active]);

  return (
    <div>
      {/* HERO */}
      <section style={{ background:'var(--ink)', paddingTop:130, paddingBottom:80, position:'relative', overflow:'hidden' }}>
        <svg style={{ position:'absolute', left:-80, top:-80, opacity:0.04, pointerEvents:'none' }} viewBox="0 0 500 500" width="500" height="500">
          <circle cx="250" cy="250" r="250" fill="var(--brand)"/>
        </svg>
        <div className="container" style={{ textAlign:'center', position:'relative', zIndex:1 }}>
          <div className="badge badge-white anim-fadeup" style={{ marginBottom:24, display:'inline-flex' }}>
            <Icon name="blog" size={14} color="#fff" /> Insights & Resources
          </div>
          <h1 className="anim-fadeup d1" style={{ fontSize:'clamp(2.4rem,5vw,4rem)', fontWeight:900, color:'#fff', lineHeight:1.05, letterSpacing:'-0.02em', marginBottom:20 }}>
            Digital Marketing<br /><span style={{ color:'var(--brand)' }}>Blog & Insights</span>
          </h1>
          <p className="anim-fadeup d2" style={{ color:'#888', fontSize:16, maxWidth:520, margin:'0 auto', lineHeight:1.75 }}>
            Expert articles on digital marketing, app development, media production, and growth strategies to help your brand win online.
          </p>
        </div>
      </section>

      {/* FEATURED */}
      <section className="section-sm" style={{ borderBottom:'1px solid var(--border)' }}>
        <div className="container">
          <div className="reveal" style={{ marginBottom:32 }}>
            <div className="section-label">Featured Article</div>
          </div>
          <div className="reveal" style={{ background:'var(--off-white)', border:'1px solid var(--border)', borderRadius:'var(--radius-lg)', overflow:'hidden', display:'grid', gridTemplateColumns:'1fr 1fr', boxShadow:'var(--shadow-lg)' }}>
            <div style={{ background:`linear-gradient(135deg, rgba(255,119,18,0.1), rgba(255,119,18,0.04))`, minHeight:320, display:'flex', alignItems:'center', justifyContent:'center' }}>
              <div style={{ textAlign:'center' }}>
                <div style={{ width:80, height:80, borderRadius:20, background:'rgba(255,119,18,0.2)', border:'2px solid rgba(255,119,18,0.3)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 16px' }}>
                  <Icon name="trending" size={36} color="var(--brand)" />
                </div>
                <div style={{ fontSize:12, padding:'5px 14px', borderRadius:100, background:'rgba(255,119,18,0.12)', color:'var(--brand)', fontWeight:700, display:'inline-block', border:'1px solid rgba(255,119,18,0.25)' }}>
                  Editor's Pick
                </div>
              </div>
            </div>
            <div style={{ padding:48, display:'flex', flexDirection:'column', justifyContent:'center' }}>
              <div style={{ display:'flex', gap:12, marginBottom:16 }}>
                <span className="badge badge-brand">E-Commerce</span>
                <span style={{ display:'flex', alignItems:'center', gap:5, fontSize:12, color:'var(--muted)' }}>
                  <Icon name="clock" size={12} color="var(--brand)" />6 min read
                </span>
              </div>
              <h2 style={{ fontFamily:'var(--font-head)', fontWeight:800, fontSize:'clamp(1.4rem,2.5vw,2rem)', lineHeight:1.3, marginBottom:16 }}>
                How to Scale Your Shopify Store with Meta Ads in 2025
              </h2>
              <p style={{ color:'var(--muted)', fontSize:14, lineHeight:1.8, marginBottom:28 }}>
                Learn the exact Meta Ads funnel strategy we used to 3x a Shopify store's revenue in 90 days — from creative to targeting to retargeting flows.
              </p>
              <button style={{ display:'flex', alignItems:'center', gap:8, background:'var(--brand)', color:'#fff', border:'none', borderRadius:10, padding:'12px 22px', fontWeight:700, fontSize:13, fontFamily:'var(--font-body)', cursor:'pointer', width:'fit-content' }}>
                Read Full Article <Icon name="arrow" size={14} color="#fff" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FILTERS + GRID */}
      <section className="section">
        <div className="container">
          {/* filter tabs */}
          <div className="reveal" style={{ display:'flex', flexWrap:'wrap', gap:8, marginBottom:48 }}>
            {CATEGORIES.map(c => (
              <button key={c} onClick={() => setActive(c)}
                style={{ padding:'8px 18px', borderRadius:100, fontSize:13, fontWeight:600, cursor:'pointer', border:'1.5px solid', transition:'all 0.2s', fontFamily:'var(--font-body)',
                  background: active === c ? 'var(--brand)' : 'transparent',
                  borderColor: active === c ? 'var(--brand)' : 'var(--border-dark)',
                  color: active === c ? '#fff' : 'var(--muted)',
                }}>
                {c}
              </button>
            ))}
          </div>

          <div className="grid-3">
            {filtered.map((p, i) => <BlogCard key={p.title} post={p} i={i} />)}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="section-sm" style={{ background:'var(--off-white)', borderTop:'1px solid var(--border)' }}>
        <div className="container" style={{ maxWidth:640 }}>
          <div className="highlight-box reveal">
            <div style={{ marginBottom:20 }}><Icon name="mail" size={36} color="rgba(255,255,255,0.85)" /></div>
            <h2 style={{ fontFamily:'var(--font-head)', fontSize:'clamp(1.6rem,3vw,2.4rem)', fontWeight:900, color:'#fff', marginBottom:12 }}>
              Stay Ahead of the Curve
            </h2>
            <p style={{ color:'rgba(255,255,255,0.75)', fontSize:15, marginBottom:32, lineHeight:1.7 }}>
              Get weekly insights on digital marketing, development, and growth — straight to your inbox.
            </p>
            <div style={{ display:'flex', gap:10, maxWidth:420, margin:'0 auto' }}>
              <input style={{ flex:1, padding:'13px 18px', borderRadius:10, border:'none', fontSize:14, fontFamily:'var(--font-body)', outline:'none', background:'rgba(255,255,255,0.15)', color:'#fff', backdropFilter:'blur(8px)' }} placeholder="your@email.com" />
              <button className="btn btn-white" style={{ flexShrink:0, padding:'13px 22px' }}>
                Subscribe <Icon name="send" size={14} color="var(--brand)" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
});

export default BlogPage;
