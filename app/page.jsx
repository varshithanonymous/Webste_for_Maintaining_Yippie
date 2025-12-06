"use client";
import { useState } from "react";
import "./globals.css";

export default function Page() {
  const [form, setForm] = useState({"name": "", "email": "", "message": ""});
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };
  
  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      
      const data = await res.json();
      
      if (data.success) {
        setDone(true);
        setForm({"name": "", "email": "", "message": ""});
      } else {
        setError("Submission failed. Please try again.");
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }
  
  return (
    <div>
      <nav className="glass" style={{position:"fixed",top:0,width:"100%",padding:"16px 0",zIndex:50,background:"rgba(102,126,234,0.9)",backdropFilter:"blur(12px)"}}>
        <div className="container" style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <h1 className="gradient-text" style={{fontSize:24,fontWeight:700}}>Webste for Maintaining Yippie</h1>
          <div style={{display:"flex",gap:24}}>
            <a href="#features" style={{color:"white",textDecoration:"none"}}>Features</a>
            <a href="#pricing" style={{color:"white",textDecoration:"none"}}>Pricing</a>
            <a href="#testimonials" style={{color:"white",textDecoration:"none"}}>Reviews</a>
            <a href="#faq" style={{color:"white",textDecoration:"none"}}>FAQ</a>
            <a href="#contact" style={{color:"white",textDecoration:"none"}}>Contact</a>
          </div>
        </div>
      </nav>

      <main style={{paddingTop:80}}>
        <section style={{textAlign:"center",padding:"120px 24px",minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center"}}>
          <div className="container">
            <h1 style={{fontSize:64,fontWeight:900,marginBottom:24,lineHeight:1.2}}>Empowering Perfect Website Performance & Maintenance</h1>
            <p style={{fontSize:24,opacity:0.9,marginBottom:40,maxWidth:800,margin:"0 auto 40px"}}>Discover expert website maintenance solutions designed to optimize, secure, and sustain peak performance in 2024 and beyond.</p>
            <button style={{padding:"16px 48px",fontSize:18,fontWeight:700,background:"rgba(255,255,255,0.3)",border:"none",borderRadius:12,cursor:"pointer",color:"white"}}>Get Started Now</button>
          </div>
        </section>

        <section id="features" className="container" style={{padding:"80px 24px"}}>
          <h2 className="gradient-text" style={{fontSize:48,textAlign:"center",marginBottom:48}}>Features</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(300px, 1fr))",gap:32}}>
            <div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>🌐</div><h3 style={{fontSize:20,marginBottom:12}}>Website Performance Optimization</h3><p style={{opacity:0.8}}>We run regular performance checks, analyze load times, and optimize server response to ensure your w</p></div>
          <div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>🔒</div><h3 style={{fontSize:20,marginBottom:12}}>Advanced Security Monitoring</h3><p style={{opacity:0.8}}>Our team provides 24/7 monitoring, vulnerability scanning, and security updates to protect your webs</p></div>
          <div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>🚀</div><h3 style={{fontSize:20,marginBottom:12}}>SEO Enhancements</h3><p style={{opacity:0.8}}>Keep your website search-friendly with on-page optimizations, updated meta tags, and keyword impleme</p></div>
          <div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>🛠️</div><h3 style={{fontSize:20,marginBottom:12}}>Routine Technical Upkeep</h3><p style={{opacity:0.8}}>We handle software updates, plugin management, and bug fixes to ensure smooth, uninterrupted website</p></div>
          <div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>📈</div><h3 style={{fontSize:20,marginBottom:12}}>Analytics and Reporting</h3><p style={{opacity:0.8}}>Receive detailed insights into website performance, user behavior, and growth opportunities through </p></div>
          <div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>🎨</div><h3 style={{fontSize:20,marginBottom:12}}>UX/UI Enhancements</h3><p style={{opacity:0.8}}>Improve navigation, design elements, and overall user experience with our tailored UX/UI updates.</p></div>
          <div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>💻</div><h3 style={{fontSize:20,marginBottom:12}}>Backup and Recovery Solutions</h3><p style={{opacity:0.8}}>Daily data backups and rapid recovery systems ensure your website stays secure from data loss.</p></div>
          <div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>🌍</div><h3 style={{fontSize:20,marginBottom:12}}>Cloud Hosting Integration</h3><p style={{opacity:0.8}}>Leverage cloud-based hosting solutions for scalability, reliability, and faster loading times.</p></div>
          </div>
        </section>

        <section id="pricing" className="container" style={{padding:"80px 24px"}}>
          <h2 className="gradient-text" style={{fontSize:48,textAlign:"center",marginBottom:48}}>Pricing</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(300px, 1fr))",gap:32}}>
            <div className="glass" style={{padding:48,textAlign:"center"}}><h3 style={{fontSize:32,marginBottom:16}}>Basic Plan</h3><div style={{fontSize:48,fontWeight:900,marginBottom:24}}>$49<span style={{fontSize:16,opacity:0.7}}>//month</span></div><ul style={{listStyle:"none",marginBottom:32,textAlign:"left"}}><li style={{padding:8}}>✓ Monthly updates</li>
<li style={{padding:8}}>✓ Performance monitoring</li>
<li style={{padding:8}}>✓ Basic backups</li>
<li style={{padding:8}}>✓ Email support</li></ul><button style={{background:"rgba(255,255,255,0.3)"}}>Get Started</button></div>
          <div className="glass" style={{padding:48,textAlign:"center"}}><h3 style={{fontSize:32,marginBottom:16}}>Pro Plan</h3><div style={{fontSize:48,fontWeight:900,marginBottom:24}}>$99<span style={{fontSize:16,opacity:0.7}}>//month</span></div><ul style={{listStyle:"none",marginBottom:32,textAlign:"left"}}><li style={{padding:8}}>✓ Weekly updates</li>
<li style={{padding:8}}>✓ Advanced security</li>
<li style={{padding:8}}>✓ Priority support</li>
<li style={{padding:8}}>✓ SEO enhancements</li></ul><button style={{background:"rgba(255,255,255,0.3)"}}>Get Started</button></div>
          <div className="glass" style={{padding:48,textAlign:"center"}}><h3 style={{fontSize:32,marginBottom:16}}>Enterprise Plan</h3><div style={{fontSize:48,fontWeight:900,marginBottom:24}}>$199<span style={{fontSize:16,opacity:0.7}}>//month</span></div><ul style={{listStyle:"none",marginBottom:32,textAlign:"left"}}><li style={{padding:8}}>✓ Daily updates</li>
<li style={{padding:8}}>✓ Custom solutions</li>
<li style={{padding:8}}>✓ Dedicated support</li>
<li style={{padding:8}}>✓ Advanced analytics</li></ul><button style={{background:"rgba(255,255,255,0.3)"}}>Get Started</button></div>
          </div>
        </section>

        <section id="testimonials" className="container" style={{padding:"80px 24px"}}>
          <h2 className="gradient-text" style={{fontSize:48,textAlign:"center",marginBottom:48}}>Testimonials</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(300px, 1fr))",gap:32}}>
            <div className="glass" style={{padding:32}}><div style={{fontSize:20,color:"#fbbf24",marginBottom:16}}>★★★★★</div><p style={{fontStyle:"italic",marginBottom:20}}>Yippie Maintenance transformed our website’s performance. The team is professional, responsive, and always delivers on time.</p><div><strong>Jane Doe</strong> - Marketing Manager</div></div>
          <div className="glass" style={{padding:32}}><div style={{fontSize:20,color:"#fbbf24",marginBottom:16}}>★★★★★</div><p style={{fontStyle:"italic",marginBottom:20}}>Since hiring Yippie Maintenance, our website remains secure, updated, and faster than ever! Highly recommend.</p><div><strong>John Smith</strong> - CEO</div></div>
          </div>
        </section>

        <section id="faq" className="container" style={{padding:"80px 24px"}}>
          <h2 className="gradient-text" style={{fontSize:48,textAlign:"center",marginBottom:48}}>FAQ</h2>
          <div>
            <div className="glass" style={{padding:24,marginBottom:16}}><h3 style={{fontSize:18,marginBottom:12}}>Why is regular website maintenance important?</h3><p style={{opacity:0.8}}>Regular maintenance ensures your website remains secure, functional, and optimized, helping you provide a seamless user experience.</p></div>
          <div className="glass" style={{padding:24,marginBottom:16}}><h3 style={{fontSize:18,marginBottom:12}}>What services are included in your plans?</h3><p style={{opacity:0.8}}>Our plans include performance optimization, security updates, backups, SEO enhancements, and more tailored to your needs.</p></div>
          </div>
        </section>

        <section id="contact" className="container" style={{padding:"80px 24px",maxWidth:600}}>
          <h2 className="gradient-text" style={{fontSize:48,textAlign:"center",marginBottom:48}}>Contact Us</h2>
          <div className="glass">
            {done ? (
              <div style={{textAlign:"center"}}>
                <h2 style={{fontSize:32,marginBottom:16}}>✓ Thank You!</h2>
                <p style={{marginBottom:24}}>We'll be in touch soon.</p>
                <button onClick={() => setDone(false)}>Submit Another</button>
              </div>
            ) : (
              <form onSubmit={submit}>
                                <div style={{marginBottom:16}}><label style={{display:"block",marginBottom:8,fontWeight:600}}>Your Name</label><input type="text" name="name" placeholder="" required={true} value={form.name} onChange={handleChange} /></div>
                <div style={{marginBottom:16}}><label style={{display:"block",marginBottom:8,fontWeight:600}}>Your Email</label><input type="email" name="email" placeholder="" required={true} value={form.email} onChange={handleChange} /></div>
                <div style={{marginBottom:16}}><label style={{display:"block",marginBottom:8,fontWeight:600}}>Your Message</label><textarea name="message" placeholder="" required={true} value={form.message} onChange={handleChange} rows="5" /></div>
                
                {error && <div style={{padding:16,background:"#ef4444",borderRadius:8,marginBottom:16,marginTop:16}}>{error}</div>}
                
                <button type="submit" disabled={loading} style={{marginTop:24,opacity:loading?0.5:1}}>
                  {loading ? "Submitting..." : "Submit"}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer className="glass" style={{padding:"48px 24px",textAlign:"center",marginTop:80}}>
        <p>© 2024 Webste for Maintaining Yippie - Built with AI</p>
      </footer>
    </div>
  );
}
