// src/components/ContactSection.jsx
import { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { ContactCanvas3D } from '../three/SectionCanvases';
import toast from 'react-hot-toast';
import { IconMail, IconMapPin, IconClock, IconSend, IconGithub, IconLinkedin } from '../icons';

export default function ContactSection() {
  const [form, setForm]   = useState({ name:'', email:'', subject:'', message:'' });
  const [busy, setBusy]   = useState(false);

  const set = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const send = async () => {
    if (!form.name || !form.email || !form.message) { toast.error('Please fill required fields'); return; }
    setBusy(true);
    try {
      await addDoc(collection(db, 'contacts'), { ...form, read: false, createdAt: serverTimestamp() });
      toast.success("Message sent — I'll reply within 24 hours");
      setForm({ name:'', email:'', subject:'', message:'' });
    } catch { toast.error('Failed to send. Try again.'); }
    setBusy(false);
  };

  return (
    <section id="contact" className="section contact-section">
      <ContactCanvas3D />
      <div className="container section-inner">
        <div className="row mb-5">
          <div className="col-lg-8 mx-auto text-center">
            <p className="eyebrow" style={{ justifyContent: 'center' }}>Contact</p>
            <h2 className="display-title">
              Let's build something<br /><span className="grad">great together</span>
            </h2>
          </div>
        </div>

        <div className="row g-4">
          {/* Info */}
          <div className="col-lg-4">
            <div className="card-glass h-100">
              <h3 style={{ fontFamily:"'Clash Display',sans-serif", fontSize:'1.05rem', fontWeight:600, marginBottom:28 }}>
                Get In Touch
              </h3>

              {[
                { icon:<IconMail size={16}/>, label:'Email', val:'arpit@email.com', href:'mailto:arpit@email.com' },
                { icon:<IconMapPin size={16}/>, label:'Location', val:'Uttar Pradesh, India', href:null },
                { icon:<IconClock size={16}/>, label:'Response Time', val:'Within 24 hours', href:null },
              ].map((r,i) => (
                <div key={i} className="contact-info-row" style={i===2?{borderBottom:'none'}:{}}>
                  <div className="c-icon-box">{r.icon}</div>
                  <div>
                    <div className="c-info-label">{r.label}</div>
                    {r.href
                      ? <a href={r.href} className="c-info-val" style={{ textDecoration:'none', color:'var(--cyan)' }}>{r.val}</a>
                      : <div className="c-info-val">{r.val}</div>
                    }
                  </div>
                </div>
              ))}

              <div className="d-flex gap-3 mt-5">
                <a href="https://github.com/arpit6307" target="_blank" rel="noreferrer" className="social-btn"><IconGithub size={17}/></a>
                <a href="https://linkedin.com/in/arpit-singh-yadav" target="_blank" rel="noreferrer" className="social-btn"><IconLinkedin size={17}/></a>
                <a href="mailto:arpit@email.com" className="social-btn"><IconMail size={17}/></a>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="col-lg-8">
            <div className="card-glass">
              <h3 style={{ fontFamily:"'Clash Display',sans-serif", fontSize:'1.05rem', fontWeight:600, marginBottom:28 }}>
                Send a Message
              </h3>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="c-info-label" style={{ display:'block', marginBottom:6 }}>Full Name *</label>
                  <input name="name" value={form.name} onChange={set} className="contact-input" placeholder="Your name" />
                </div>
                <div className="col-md-6">
                  <label className="c-info-label" style={{ display:'block', marginBottom:6 }}>Email *</label>
                  <input name="email" type="email" value={form.email} onChange={set} className="contact-input" placeholder="you@email.com" />
                </div>
                <div className="col-12">
                  <label className="c-info-label" style={{ display:'block', marginBottom:6 }}>Subject</label>
                  <input name="subject" value={form.subject} onChange={set} className="contact-input" placeholder="Project collaboration / Freelance / etc." />
                </div>
                <div className="col-12">
                  <label className="c-info-label" style={{ display:'block', marginBottom:6 }}>Message *</label>
                  <textarea name="message" value={form.message} onChange={set} className="contact-input" rows={5} placeholder="Tell me about your project or idea..." />
                </div>
                <div className="col-12">
                  <button onClick={send} disabled={busy} className="btn-primary w-100 justify-content-center" style={{ opacity: busy?.7:1 }}>
                    {busy
                      ? <><span className="me-2" style={{ width:16,height:16,border:'2px solid rgba(255,255,255,.3)',borderTopColor:'#fff',borderRadius:'50%',display:'inline-block',animation:'spin .7s linear infinite' }} />Sending...</>
                      : <><IconSend size={15}/>Send Message</>
                    }
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
