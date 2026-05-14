import React, { memo, useState, useCallback } from 'react';
import Icon from '../components/Icon';
import useReveal from '../components/useReveal';

const SERVICES_LIST = [
  'App Development','Web Development','E-Commerce / Shopify','WordPress / CMS',
  'Meta Advertising','Google Ads','Social Media Marketing','Media Production',
  'SEO & Content','UI/UX Design','Maintenance & Support','Other',
];

const ContactPage = memo(({ setPage }) => {
  useReveal();
  const [form, setForm] = useState({ name:'', email:'', phone:'', company:'', service:'', budget:'', message:'' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required';
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  };

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 2000);
  }, [form]);

  const set = (k) => (e) => setForm(prev => ({ ...prev, [k]: e.target.value }));

  return (
    <div>
      {/* HERO */}
      <section style={{ background:'var(--ink)', paddingTop:130, paddingBottom:80, position:'relative', overflow:'hidden' }}>
        <svg style={{ position:'absolute', right:-120, bottom:-120, opacity:0.04, pointerEvents:'none' }} viewBox="0 0 600 600" width="600" height="600">
          <circle cx="300" cy="300" r="300" fill="var(--brand)"/>
        </svg>
        <div className="container" style={{ textAlign:'center', position:'relative', zIndex:1 }}>
          <div className="badge badge-white anim-fadeup" style={{ marginBottom:24, display:'inline-flex' }}>
            <Icon name="send" size={14} color="#fff" /> Get In Touch
          </div>
          <h1 className="anim-fadeup d1" style={{ fontSize:'clamp(2.4rem,5vw,4rem)', fontWeight:900, color:'#fff', lineHeight:1.05, letterSpacing:'-0.02em', marginBottom:20 }}>
            Let's Build Something<br /><span style={{ color:'var(--brand)' }}>Remarkable Together</span>
          </h1>
          <p className="anim-fadeup d2" style={{ color:'#888', fontSize:16, maxWidth:520, margin:'0 auto', lineHeight:1.75 }}>
            Ready to grow your brand? Get a free strategy session and custom proposal — no commitment required.
          </p>
        </div>
      </section>

      {/* CONTACT GRID */}
      <section className="section">
        <div className="container">
          <div style={{ display:'grid', gridTemplateColumns:'1fr 2fr', gap:48, alignItems:'start' }}>

            {/* LEFT INFO */}
            <div>
              {/* contact cards */}
              <div className="reveal" style={{ display:'flex', flexDirection:'column', gap:14, marginBottom:36 }}>
                {[
                  { icon:'mail',  label:'Email Us',     val:'hello@mmediapk.com',       sub:'We reply within 4 hours' },
                  { icon:'phone', label:'Call / WhatsApp', val:'+92 300 000 0000',      sub:'Mon–Sat, 9am–7pm PKT' },
                  { icon:'pin',   label:'Office',       val:'Lahore, Punjab, Pakistan', sub:'In-person meetings available' },
                  { icon:'clock', label:'Working Hours', val:'Mon–Sat, 9am–7pm',        sub:'Pakistan Standard Time' },
                ].map(c => (
                  <div key={c.label} className="contact-info-card">
                    <div style={{ width:44, height:44, borderRadius:12, background:'var(--brand-pale)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                      <Icon name={c.icon} size={20} color="var(--brand)" />
                    </div>
                    <div>
                      <div style={{ fontSize:11, fontWeight:700, color:'var(--brand)', textTransform:'uppercase', letterSpacing:'0.07em', marginBottom:3 }}>{c.label}</div>
                      <div style={{ fontSize:14, fontWeight:600, color:'var(--ink)', marginBottom:2 }}>{c.val}</div>
                      <div style={{ fontSize:12, color:'var(--muted)' }}>{c.sub}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* social */}
              <div className="reveal" style={{ transitionDelay:'0.1s' }}>
                <div style={{ fontSize:13, fontWeight:700, marginBottom:14, color:'var(--ink)' }}>Follow Us</div>
                <div style={{ display:'flex', gap:10 }}>
                  {[{icon:'meta',label:'Facebook'},{icon:'instagram',label:'Instagram'},{icon:'linkedin',label:'LinkedIn'},{icon:'tiktok',label:'TikTok'}].map(s => (
                    <button key={s.icon} title={s.label} style={{ width:42, height:42, borderRadius:12, display:'flex', alignItems:'center', justifyContent:'center', background:'var(--off-white)', border:'1.5px solid var(--border)', color:'var(--muted)', cursor:'pointer', transition:'all 0.2s' }}
                      onMouseEnter={e=>{e.currentTarget.style.borderColor='var(--brand)';e.currentTarget.style.color='var(--brand)';e.currentTarget.style.background='var(--brand-pale)'}}
                      onMouseLeave={e=>{e.currentTarget.style.borderColor='var(--border)';e.currentTarget.style.color='var(--muted)';e.currentTarget.style.background='var(--off-white)'}}>
                      <Icon name={s.icon} size={17} color="currentColor" />
                    </button>
                  ))}
                </div>
              </div>

              {/* trust badges */}
              <div className="reveal" style={{ transitionDelay:'0.2s', marginTop:36, padding:24, borderRadius:16, background:'var(--off-white)', border:'1px solid var(--border)' }}>
                <div style={{ fontSize:13, fontWeight:700, marginBottom:16, color:'var(--ink)' }}>Why Work With Us</div>
                {['Free strategy session included','Response within 4 business hours','No long-term lock-in contracts','Senior team on every project','Transparent pricing, always'].map(t => (
                  <div key={t} style={{ display:'flex', alignItems:'center', gap:10, marginBottom:12, fontSize:13, color:'var(--muted)' }}>
                    <Icon name="check" size={14} color="var(--brand)" strokeWidth={2.5} />{t}
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT FORM */}
            <div className="reveal" style={{ transitionDelay:'0.12s' }}>
              {sent ? (
                <div style={{ textAlign:'center', padding:'80px 48px', borderRadius:'var(--radius-lg)', background:'var(--off-white)', border:'1px solid var(--border)' }}>
                  <div style={{ width:80, height:80, borderRadius:20, background:'var(--brand-pale)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 24px' }}>
                    <Icon name="check" size={36} color="var(--brand)" strokeWidth={2.5} />
                  </div>
                  <h3 style={{ fontFamily:'var(--font-head)', fontWeight:800, fontSize:'1.8rem', marginBottom:12 }}>Message Sent!</h3>
                  <p style={{ color:'var(--muted)', fontSize:15, lineHeight:1.7, maxWidth:360, margin:'0 auto 32px' }}>
                    We have received your message and will get back to you within 4 hours with a custom proposal.
                  </p>
                  <button className="btn btn-primary" onClick={() => setSent(false)}>
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ background:'var(--white)', border:'1px solid var(--border)', borderRadius:'var(--radius-lg)', padding:48, boxShadow:'var(--shadow-lg)' }} noValidate>
                  <div style={{ display:'flex', alignItems:'center', gap:14, marginBottom:36 }}>
                    <div style={{ width:48, height:48, borderRadius:14, background:'var(--brand-pale)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                      <Icon name="send" size={22} color="var(--brand)" />
                    </div>
                    <div>
                      <h2 style={{ fontFamily:'var(--font-head)', fontWeight:800, fontSize:22 }}>Send Us a Message</h2>
                      <p style={{ fontSize:13, color:'var(--muted)', marginTop:2 }}>We'll respond within 4 business hours</p>
                    </div>
                  </div>

                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
                    <div className="form-group">
                      <label className="form-label">Full Name <span style={{color:'var(--brand)'}}>*</span></label>
                      <input className="form-input" placeholder="Your full name" value={form.name} onChange={set('name')} style={{ borderColor: errors.name ? '#e55' : undefined }} />
                      {errors.name && <div style={{fontSize:12,color:'#e55',marginTop:5}}>{errors.name}</div>}
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email Address <span style={{color:'var(--brand)'}}>*</span></label>
                      <input className="form-input" type="email" placeholder="you@company.com" value={form.email} onChange={set('email')} style={{ borderColor: errors.email ? '#e55' : undefined }} />
                      {errors.email && <div style={{fontSize:12,color:'#e55',marginTop:5}}>{errors.email}</div>}
                    </div>
                  </div>

                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
                    <div className="form-group">
                      <label className="form-label">Phone / WhatsApp</label>
                      <input className="form-input" placeholder="+92 300 000 0000" value={form.phone} onChange={set('phone')} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Company Name</label>
                      <input className="form-input" placeholder="Your company" value={form.company} onChange={set('company')} />
                    </div>
                  </div>

                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
                    <div className="form-group">
                      <label className="form-label">Service Needed</label>
                      <select className="form-input" value={form.service} onChange={set('service')}>
                        <option value="">Select a service...</option>
                        {SERVICES_LIST.map(s => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Budget Range</label>
                      <select className="form-input" value={form.budget} onChange={set('budget')}>
                        <option value="">Select budget...</option>
                        <option>Under $500</option>
                        <option>$500 – $2,000</option>
                        <option>$2,000 – $5,000</option>
                        <option>$5,000 – $15,000</option>
                        <option>$15,000 – $50,000</option>
                        <option>$50,000+</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Project Details <span style={{color:'var(--brand)'}}>*</span></label>
                    <textarea className="form-input" placeholder="Tell us about your project, goals, timeline, and anything else that would help us understand your needs..." value={form.message} onChange={set('message')} style={{ borderColor: errors.message ? '#e55' : undefined }} />
                    {errors.message && <div style={{fontSize:12,color:'#e55',marginTop:5}}>{errors.message}</div>}
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width:'100%', justifyContent:'center', padding:'16px 28px', fontSize:15 }} disabled={loading}>
                    {loading ? (
                      <>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" style={{animation:'spin 0.8s linear infinite'}}>
                          <circle cx="12" cy="12" r="10" strokeOpacity="0.25"/>
                          <path d="M12 2a10 10 0 0 1 10 10" stroke="#fff"/>
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>Send Message <Icon name="send" size={16} color="#fff" /></>
                    )}
                  </button>

                  <p style={{ fontSize:12, color:'var(--muted)', textAlign:'center', marginTop:16, lineHeight:1.6 }}>
                    By submitting this form you agree to our privacy policy. We never share your data with third parties.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* MAP PLACEHOLDER */}
      <section style={{ borderTop:'1px solid var(--border)' }}>
        <div style={{ width:'100%', height:300, background:'linear-gradient(135deg, #f0f0f0, #e8e8e8)', display:'flex', alignItems:'center', justifyContent:'center', position:'relative', overflow:'hidden' }}>
          <svg width="100%" height="100%" viewBox="0 0 1200 300" style={{ position:'absolute', inset:0, opacity:0.15 }}>
            {/* simple map grid */}
            {[0,1,2,3,4,5,6,7,8,9,10,11,12].map(i=>(
              <line key={`v${i}`} x1={i*100} y1="0" x2={i*100} y2="300" stroke="#000" strokeWidth="0.5"/>
            ))}
            {[0,1,2,3].map(i=>(
              <line key={`h${i}`} x1="0" y1={i*100} x2="1200" y2={i*100} stroke="#000" strokeWidth="0.5"/>
            ))}
            <rect x="520" y="100" width="160" height="100" rx="8" fill="rgba(255,119,18,0.3)" stroke="rgba(255,119,18,0.6)" strokeWidth="1.5"/>
            <circle cx="600" cy="150" r="16" fill="var(--brand)"/>
            <polygon points="600,130 588,118 612,118" fill="var(--brand)"/>
          </svg>
          <div style={{ textAlign:'center', position:'relative', zIndex:1 }}>
            <div style={{ width:56, height:56, borderRadius:16, background:'var(--brand)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 12px', boxShadow:'0 8px 24px rgba(255,119,18,0.35)' }}>
              <Icon name="pin" size={26} color="#fff" />
            </div>
            <div style={{ fontFamily:'var(--font-head)', fontWeight:700, fontSize:18, marginBottom:4 }}>Lahore, Punjab, Pakistan</div>
            <div style={{ fontSize:13, color:'var(--muted)' }}>Serving clients in Pakistan, UAE, UK & USA</div>
          </div>
        </div>
      </section>
    </div>
  );
});

export default ContactPage;
