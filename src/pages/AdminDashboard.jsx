import { useState, useEffect, useRef } from 'react';
import {
  collection, addDoc, deleteDoc, doc, updateDoc,
  onSnapshot, query, orderBy, serverTimestamp,
  getDoc, setDoc,
} from 'firebase/firestore';
import { db } from '../firebase.js';
import { useAuth, useTheme } from '../context/index.jsx';
import { uploadImage } from '../cloudinary.js';
import toast from 'react-hot-toast';
import {
  IconHome, IconBriefcase, IconMessage, IconSettings, IconUser,
  IconLogout, IconPlus, IconTrash, IconEdit, IconStar,
  IconMenu, IconClose, IconSun, IconMoon, IconEye,
  IconUpload, IconCheck, IconCode,
} from '../icons/index.jsx';

/* ─── sidebar nav items ─── */
const NAV = [
  { id:'overview',  icon:<IconHome size={16}/>,      label:'Overview'    },
  { id:'projects',  icon:<IconBriefcase size={16}/>,  label:'Projects'    },
  { id:'messages',  icon:<IconMessage size={16}/>,    label:'Messages'    },
  { id:'photo',     icon:<IconUser size={16}/>,       label:'Hero Photo'  },
  { id:'setup',     icon:<IconSettings size={16}/>,   label:'Setup Guide' },
];

export default function AdminDashboard() {
  const { logout, user } = useAuth();
  const { dark, toggle } = useTheme();
  const [tab,  setTab]  = useState('overview');
  const [open, setOpen] = useState(false);

  const handleLogout = async () => { await logout(); toast.success('Logged out'); };

  return (
    <div className="admin-wrap">
      {/* Mobile overlay */}
      {open && (
        <div onClick={()=>setOpen(false)} style={{position:'fixed',inset:0,background:'rgba(0,0,0,.6)',zIndex:190}}/>
      )}

      {/* ── Sidebar ── */}
      <aside className={`admin-side ${open?'open':''}`}>
        <div className="admin-side-logo">
          <span style={{opacity:.4,fontWeight:400}}>⚡</span> Admin Panel
        </div>

        <nav style={{flex:1}}>
          {NAV.map(n=>(
            <button key={n.id} onClick={()=>{setTab(n.id);setOpen(false);}}
              className={`admin-nav-btn ${tab===n.id?'active':''}`}>
              {n.icon} {n.label}
            </button>
          ))}
        </nav>

        <div style={{borderTop:'1px solid var(--border)',paddingTop:16,marginTop:16}}>
          <div style={{fontSize:'.7rem',color:'var(--text-3)',marginBottom:8,paddingLeft:8,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>
            {user?.email}
          </div>
          <button onClick={handleLogout} className="admin-nav-btn" style={{color:'#f87171',width:'100%'}}>
            <IconLogout size={16}/> Sign Out
          </button>
        </div>
      </aside>

      {/* ── Main ── */}
      <main className="admin-main">
        {/* Topbar */}
        <div className="admin-topbar">
          <div className="d-flex align-items-center gap-3">
            <button className="d-lg-none btn-icon" onClick={()=>setOpen(true)}><IconMenu size={16}/></button>
            <div>
              <div className="admin-page-title">{NAV.find(n=>n.id===tab)?.label}</div>
              <div className="admin-page-sub">Welcome back, Admin</div>
            </div>
          </div>
          <div className="d-flex align-items-center gap-3">
            <button onClick={toggle} className="btn-icon">
              {dark?<IconSun size={15}/>:<IconMoon size={15}/>}
            </button>
            <a href="/" target="_blank" rel="noreferrer"
              style={{display:'flex',alignItems:'center',gap:6,background:'var(--surface)',border:'1px solid var(--border)',borderRadius:10,padding:'8px 14px',color:'var(--text-2)',textDecoration:'none',fontSize:'.8rem',cursor:'pointer'}}>
              <IconEye size={14}/> View Site
            </a>
          </div>
        </div>

        {/* Panels */}
        {tab==='overview' && <OverviewPanel/>}
        {tab==='projects' && <ProjectsPanel/>}
        {tab==='messages' && <MessagesPanel/>}
        {tab==='photo'    && <PhotoPanel/>}
        {tab==='setup'    && <SetupPanel/>}
      </main>
    </div>
  );
}

/* ══════════════════════ OVERVIEW ══════════════════════ */
function OverviewPanel() {
  const [counts, setCounts] = useState({projects:0,messages:0,unread:0});

  useEffect(()=>{
    const u1 = onSnapshot(collection(db,'projects'), s=>setCounts(c=>({...c,projects:s.size})));
    const u2 = onSnapshot(collection(db,'contacts'), s=>{
      const unread = s.docs.filter(d=>!d.data().read).length;
      setCounts(c=>({...c,messages:s.size,unread}));
    });
    return ()=>{u1();u2();};
  },[]);

  const stats = [
    {label:'Total Projects', val:counts.projects, color:'#63c7ff', icon:<IconBriefcase size={20}/>},
    {label:'Messages',       val:counts.messages,  color:'#a78bfa', icon:<IconMessage size={20}/>},
    {label:'Unread',         val:counts.unread,    color:'#fbbf24', icon:<IconMessage size={20}/>},
    {label:'Status',         val:'Live',           color:'#34d399', icon:<IconEye size={20}/>},
  ];

  return (
    <div>
      <div className="row g-4 mb-5">
        {stats.map(s=>(
          <div key={s.label} className="col-sm-6 col-xl-3">
            <div className="admin-stat-card">
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <div className="admin-stat-lbl">{s.label}</div>
                  <div className="admin-stat-num" style={{color:s.color}}>{s.val}</div>
                </div>
                <div style={{color:s.color,opacity:.6}}>{s.icon}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card-glass">
        <h3 style={{fontFamily:"'Clash Display',sans-serif",fontSize:'1rem',fontWeight:600,marginBottom:16}}>
          Quick Start
        </h3>
        <p style={{fontSize:'.88rem',color:'var(--text-2)',lineHeight:1.8}}>
          Use the sidebar to manage your portfolio content. Add projects, view contact messages,
          update your hero photo, and follow the setup checklist to connect Firebase and Cloudinary.
        </p>
      </div>
    </div>
  );
}

/* ══════════════════════ PROJECTS ══════════════════════ */
const EMPTY_PROJ = {title:'',description:'',techStack:'',liveUrl:'',githubUrl:'',imageUrl:'',highlighted:false};

function ProjectsPanel() {
  const [projects, setProjects] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editId,   setEditId]   = useState(null);
  const [form,     setForm]     = useState(EMPTY_PROJ);
  const [imgBusy,  setImgBusy]  = useState(false);
  const fileRef = useRef();

  useEffect(()=>{
    const q = query(collection(db,'projects'),orderBy('createdAt','desc'));
    const unsub = onSnapshot(q, snap=>{
      setProjects(snap.docs.map(d=>({id:d.id,...d.data()})));
      setLoading(false);
    }, ()=>setLoading(false));
    return unsub;
  },[]);

  const openAdd  = ()=>{ setForm(EMPTY_PROJ); setEditId(null); setFormOpen(true); };
  const openEdit = p  =>{ setForm({...p, techStack:Array.isArray(p.techStack)?p.techStack.join(', '):p.techStack||''}); setEditId(p.id); setFormOpen(true); };
  const closeForm = ()=>{ setFormOpen(false); setEditId(null); };

  const handleImgUpload = async e=>{
    const f=e.target.files[0]; if(!f)return;
    setImgBusy(true);
    try{
      const r = await uploadImage(f,'portfolio/projects');
      setForm(v=>({...v,imageUrl:r.url}));
      toast.success('Image uploaded');
    }catch{ toast.error('Image upload failed — check Cloudinary config'); }
    setImgBusy(false);
  };

  const save = async ()=>{
    if(!form.title||!form.description){toast.error('Title and description required');return;}
    const data = {
      ...form,
      techStack: form.techStack.split(',').map(t=>t.trim()).filter(Boolean),
      updatedAt: serverTimestamp(),
    };
    try{
      if(editId){
        await updateDoc(doc(db,'projects',editId),data);
        toast.success('Project updated');
      } else {
        await addDoc(collection(db,'projects'),{...data,createdAt:serverTimestamp()});
        toast.success('Project added');
      }
      closeForm();
    }catch{ toast.error('Save failed'); }
  };

  const del = async id=>{
    if(!confirm('Delete this project?'))return;
    await deleteDoc(doc(db,'projects',id));
    toast.success('Deleted');
  };

  const toggleFeatured = async (id,cur)=>{
    await updateDoc(doc(db,'projects',id),{highlighted:!cur});
    toast.success(!cur?'Marked as featured':'Removed from featured');
  };

  const inp = (name,val) => setForm(f=>({...f,[name]:val}));

  return (
    <div>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <p style={{color:'var(--text-2)',marginBottom:0,fontSize:'.88rem'}}>
          {projects.length} projects total
        </p>
        <button className="btn-primary" style={{padding:'10px 20px',fontSize:'.82rem'}} onClick={openAdd}>
          <IconPlus size={14}/> Add Project
        </button>
      </div>

      {/* Form */}
      {formOpen && (
        <div className="card-glass mb-4">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 style={{fontFamily:"'Clash Display',sans-serif",fontSize:'.95rem',fontWeight:600,marginBottom:0}}>
              {editId?'Edit Project':'New Project'}
            </h3>
            <button className="btn-icon" onClick={closeForm}><IconClose size={15}/></button>
          </div>

          <div className="row g-3">
            <div className="col-md-6">
              <label className="admin-label">Project Title *</label>
              <input value={form.title} onChange={e=>inp('title',e.target.value)} className="admin-input" placeholder="My Awesome Project"/>
            </div>
            <div className="col-md-6">
              <label className="admin-label">Tech Stack (comma-separated)</label>
              <input value={form.techStack} onChange={e=>inp('techStack',e.target.value)} className="admin-input" placeholder="React, Firebase, Node.js"/>
            </div>
            <div className="col-12">
              <label className="admin-label">Description *</label>
              <textarea value={form.description} onChange={e=>inp('description',e.target.value)} className="admin-input" rows={3} placeholder="What does this project do?"/>
            </div>
            <div className="col-md-6">
              <label className="admin-label">Live URL</label>
              <input value={form.liveUrl} onChange={e=>inp('liveUrl',e.target.value)} className="admin-input" placeholder="https://yourproject.vercel.app"/>
            </div>
            <div className="col-md-6">
              <label className="admin-label">GitHub URL</label>
              <input value={form.githubUrl} onChange={e=>inp('githubUrl',e.target.value)} className="admin-input" placeholder="https://github.com/arpit6307/..."/>
            </div>
            <div className="col-12">
              <label className="admin-label">Project Image</label>
              <div className="d-flex gap-3 align-items-center flex-wrap">
                <input value={form.imageUrl} onChange={e=>inp('imageUrl',e.target.value)} className="admin-input" style={{flex:1,minWidth:200}} placeholder="Paste Cloudinary/image URL here"/>
                <input type="file" ref={fileRef} accept="image/*" onChange={handleImgUpload} style={{display:'none'}}/>
                <button onClick={()=>fileRef.current?.click()} disabled={imgBusy} className="btn-ghost" style={{padding:'11px 18px',whiteSpace:'nowrap',fontSize:'.82rem'}}>
                  <IconUpload size={14}/> {imgBusy?'Uploading…':'Upload'}
                </button>
              </div>
              {form.imageUrl && (
                <img src={form.imageUrl} alt="preview" style={{marginTop:10,height:72,borderRadius:10,border:'1px solid var(--border)',objectFit:'cover'}}/>
              )}
            </div>
            <div className="col-12">
              <label style={{display:'flex',alignItems:'center',gap:10,cursor:'pointer',fontSize:'.85rem',color:'var(--text-2)'}}>
                <input type="checkbox" checked={form.highlighted} onChange={e=>inp('highlighted',e.target.checked)}/>
                Mark as Featured / Highlighted
              </label>
            </div>
            <div className="col-12 d-flex gap-3 flex-wrap">
              <button onClick={save} className="btn-primary" style={{padding:'11px 24px',fontSize:'.85rem'}}>
                <IconCheck size={14}/> {editId?'Update Project':'Add Project'}
              </button>
              <button onClick={closeForm} className="btn-ghost" style={{padding:'11px 24px',fontSize:'.85rem'}}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Table */}
      {loading ? (
        <div style={{textAlign:'center',padding:'60px 0'}}>
          <div style={{width:32,height:32,border:'2px solid var(--border)',borderTopColor:'var(--cyan)',borderRadius:'50%',animation:'spin .7s linear infinite',margin:'0 auto'}}/>
        </div>
      ) : (
        <div className="admin-table-wrap">
          <table className="table admin-table">
            <thead>
              <tr>
                <th>Project</th>
                <th>Tech Stack</th>
                <th>Featured</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {projects.length===0 && (
                <tr><td colSpan={4} style={{textAlign:'center',color:'var(--text-3)',padding:'40px 0'}}>No projects yet. Add your first project!</td></tr>
              )}
              {projects.map(p=>(
                <tr key={p.id}>
                  <td>
                    <div className="d-flex align-items-center gap-3">
                      {p.imageUrl && <img src={p.imageUrl} alt={p.title} style={{width:40,height:40,borderRadius:8,objectFit:'cover',border:'1px solid var(--border)'}}/>}
                      <div>
                        <div style={{fontWeight:600,fontSize:'.88rem'}}>{p.title}</div>
                        <div style={{fontSize:'.72rem',color:'var(--text-3)'}}>{p.description?.slice(0,55)}{p.description?.length>55?'…':''}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="d-flex flex-wrap gap-1">
                      {(p.techStack||[]).slice(0,3).map(t=>(
                        <span key={t} style={{background:'var(--surface-2)',border:'1px solid var(--border)',borderRadius:6,padding:'2px 8px',fontSize:'.65rem',fontFamily:"'JetBrains Mono',monospace",color:'var(--text-2)'}}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td>
                    <button onClick={()=>toggleFeatured(p.id,p.highlighted)} style={{background:p.highlighted?'var(--cyan-dim)':'transparent',border:`1px solid ${p.highlighted?'var(--border-hi)':'var(--border)'}`,borderRadius:8,padding:'5px 12px',cursor:'pointer',color:p.highlighted?'var(--cyan)':'var(--text-3)',fontSize:'.75rem',display:'flex',alignItems:'center',gap:5}}>
                      <IconStar size={11}/>{p.highlighted?'Featured':'Normal'}
                    </button>
                  </td>
                  <td>
                    <div className="d-flex gap-2">
                      <button className="btn-icon" onClick={()=>openEdit(p)} title="Edit"><IconEdit size={14}/></button>
                      <button className="btn-icon danger" onClick={()=>del(p.id)} title="Delete"><IconTrash size={14}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/* ══════════════════════ MESSAGES ══════════════════════ */
function MessagesPanel() {
  const [msgs,    setMsgs]    = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    const q = query(collection(db,'contacts'),orderBy('createdAt','desc'));
    const unsub = onSnapshot(q,snap=>{
      setMsgs(snap.docs.map(d=>({id:d.id,...d.data()})));
      setLoading(false);
    },()=>setLoading(false));
    return unsub;
  },[]);

  const markRead = async id=>{
    await updateDoc(doc(db,'contacts',id),{read:true});
  };
  const del = async id=>{
    if(!confirm('Delete this message?'))return;
    await deleteDoc(doc(db,'contacts',id));
    toast.success('Deleted');
  };
  const fmt = ts=>{
    if(!ts) return '—';
    const d = ts.toDate?ts.toDate():new Date(ts);
    return d.toLocaleString('en-IN',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
  };

  const unread = msgs.filter(m=>!m.read).length;

  return (
    <div>
      <p style={{color:'var(--text-2)',marginBottom:20,fontSize:'.88rem'}}>
        {unread} unread · {msgs.length} total
      </p>

      {loading ? (
        <div style={{textAlign:'center',padding:'60px 0'}}>
          <div style={{width:32,height:32,border:'2px solid var(--border)',borderTopColor:'var(--cyan)',borderRadius:'50%',animation:'spin .7s linear infinite',margin:'0 auto'}}/>
        </div>
      ) : msgs.length===0 ? (
        <div className="card-glass" style={{textAlign:'center',padding:'60px 20px'}}>
          <IconMessage size={40} style={{color:'var(--text-3)',marginBottom:16}}/>
          <p style={{color:'var(--text-3)',margin:0}}>No messages yet. Share your portfolio!</p>
        </div>
      ) : (
        <div className="d-flex flex-column gap-3">
          {msgs.map(m=>(
            <div key={m.id} className="card-glass" style={{borderLeft:`3px solid ${!m.read?'var(--cyan)':'transparent'}`}}>
              <div className="d-flex justify-content-between align-items-start flex-wrap gap-3">
                <div style={{flex:1,minWidth:0}}>
                  <div className="d-flex align-items-center gap-3 flex-wrap mb-2">
                    <span style={{fontFamily:"'Clash Display',sans-serif",fontWeight:600,fontSize:'.95rem'}}>{m.name}</span>
                    <a href={`mailto:${m.email}`} style={{fontSize:'.78rem',color:'var(--cyan)',textDecoration:'none'}}>{m.email}</a>
                    {!m.read && <span className="badge-unread">New</span>}
                  </div>
                  {m.subject && <p style={{fontSize:'.78rem',color:'var(--text-2)',marginBottom:6}}>Subject: <strong>{m.subject}</strong></p>}
                  <p style={{fontSize:'.88rem',color:'var(--text)',lineHeight:1.7,marginBottom:8}}>{m.message}</p>
                  <p style={{fontSize:'.7rem',color:'var(--text-3)',marginBottom:0,fontFamily:"'JetBrains Mono',monospace"}}>{fmt(m.createdAt)}</p>
                </div>
                <div className="d-flex gap-2 flex-shrink-0">
                  {!m.read && (
                    <button onClick={()=>markRead(m.id)} style={{background:'var(--cyan-dim)',border:'1px solid var(--border-hi)',borderRadius:8,padding:'6px 12px',cursor:'pointer',color:'var(--cyan)',fontSize:'.75rem',whiteSpace:'nowrap'}}>
                      Mark Read
                    </button>
                  )}
                  <a href={`mailto:${m.email}`} style={{background:'rgba(52,211,153,0.1)',border:'1px solid rgba(52,211,153,0.3)',borderRadius:8,padding:'6px 12px',color:'#34d399',fontSize:'.75rem',textDecoration:'none',display:'flex',alignItems:'center',gap:5}}>
                    <IconMail size={13}/> Reply
                  </a>
                  <button className="btn-icon danger" onClick={()=>del(m.id)} title="Delete"><IconTrash size={14}/></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ══════════════════════ HERO PHOTO ══════════════════════ */
function PhotoPanel() {
  const [photo,     setPhoto]     = useState('');
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef();

  useEffect(()=>{
    getDoc(doc(db,'settings','portfolio'))
      .then(s=>{ if(s.exists())setPhoto(s.data().heroPhoto||''); })
      .catch(()=>{});
  },[]);

  const upload = async e=>{
    const f=e.target.files[0]; if(!f)return;
    setUploading(true);
    try{
      const r = await uploadImage(f,'portfolio/hero');
      await setDoc(doc(db,'settings','portfolio'),{heroPhoto:r.url},{merge:true});
      setPhoto(r.url);
      toast.success('Hero photo updated! Refresh your portfolio to see it.');
    }catch{ toast.error('Upload failed. Check your Cloudinary config.'); }
    setUploading(false);
  };

  return (
    <div>
      <div className="card-glass" style={{maxWidth:520}}>
        <h3 style={{fontFamily:"'Clash Display',sans-serif",fontSize:'1rem',fontWeight:600,marginBottom:20}}>
          Update Hero Photo
        </h3>

        <div style={{marginBottom:24}}>
          {photo ? (
            <>
              <p style={{fontSize:'.75rem',color:'var(--text-3)',marginBottom:10,textTransform:'uppercase',letterSpacing:'.08em'}}>Current Photo</p>
              <img src={photo} alt="hero" style={{width:120,height:120,borderRadius:'50%',objectFit:'cover',border:'3px solid var(--border-hi)'}}/>
            </>
          ) : (
            <div style={{width:120,height:120,borderRadius:'50%',background:'var(--surface)',border:'2px dashed var(--border-hi)',display:'flex',alignItems:'center',justifyContent:'center'}}>
              <IconUser size={40} style={{color:'var(--text-3)'}}/>
            </div>
          )}
        </div>

        <p style={{fontSize:'.85rem',color:'var(--text-2)',marginBottom:20,lineHeight:1.7}}>
          Upload a high-quality square photo (min 400×400px). It will be stored in Cloudinary
          and displayed in the hero section. The URL is saved in Firestore automatically.
        </p>

        <input type="file" ref={fileRef} accept="image/*" onChange={upload} style={{display:'none'}}/>
        <button onClick={()=>fileRef.current?.click()} disabled={uploading} className="btn-primary">
          <IconUpload size={15}/> {uploading?'Uploading to Cloudinary…':'Choose & Upload Photo'}
        </button>
      </div>
    </div>
  );
}

/* ══════════════════════ SETUP GUIDE ══════════════════════ */
function SetupPanel() {
  const steps = [
    { done:false, text:'Copy Firebase config into src/firebase.js',             code:'apiKey, authDomain, projectId…' },
    { done:false, text:'Enable Firestore Database in Firebase Console',          code:'Firebase Console → Firestore Database → Create' },
    { done:false, text:'Enable Email/Password Authentication',                   code:'Firebase Console → Authentication → Sign-in method' },
    { done:false, text:'Create your admin user in Firebase Auth',               code:'Authentication → Users → Add User' },
    { done:false, text:'Set Cloudinary credentials in src/cloudinary.js',       code:'CLOUD_NAME + UPLOAD_PRESET (unsigned)' },
    { done:false, text:'Update email/social links in ContactSection & Footer',  code:'arpit@email.com → your real email' },
    { done:false, text:'Add resume PDF to /public folder',                       code:'public/Arpit_Resume.pdf' },
    { done:false, text:'Update education/skills in component files',             code:'EducationSection.jsx, AboutSection.jsx' },
    { done:false, text:'Deploy: npm run build → Vercel / Firebase Hosting',     code:'npm run build' },
  ];

  return (
    <div className="row g-4">
      <div className="col-lg-7">
        <div className="card-glass">
          <h3 style={{fontFamily:"'Clash Display',sans-serif",fontSize:'1rem',fontWeight:600,marginBottom:20}}>
            Setup Checklist
          </h3>
          <div className="d-flex flex-column gap-3">
            {steps.map((s,i)=>(
              <div key={i} style={{display:'flex',gap:14,alignItems:'flex-start',paddingBottom:14,borderBottom:'1px solid var(--border)'}}>
                <div style={{width:24,height:24,borderRadius:8,background:'var(--surface)',border:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,marginTop:1}}>
                  <span style={{fontSize:'.72rem',color:'var(--text-3)',fontFamily:"'JetBrains Mono',monospace"}}>{String(i+1).padStart(2,'0')}</span>
                </div>
                <div>
                  <p style={{fontSize:'.88rem',marginBottom:3}}>{s.text}</p>
                  <code style={{fontSize:'.72rem',color:'var(--cyan)',fontFamily:"'JetBrains Mono',monospace"}}>{s.code}</code>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="col-lg-5">
        <div className="card-glass">
          <h3 style={{fontFamily:"'Clash Display',sans-serif",fontSize:'1rem',fontWeight:600,marginBottom:20}}>
            Firestore Schema
          </h3>
          <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:'.75rem',lineHeight:2.2}}>
            <div style={{color:'var(--cyan)'}}>📁 projects/&#123;id&#125;</div>
            {['title','description','techStack[ ]','liveUrl','githubUrl','imageUrl','highlighted','createdAt'].map(f=>(
              <div key={f} style={{paddingLeft:20,color:'var(--text-3)'}}>— {f}</div>
            ))}
            <div style={{color:'var(--violet)',marginTop:8}}>📁 contacts/&#123;id&#125;</div>
            {['name','email','subject','message','read','createdAt'].map(f=>(
              <div key={f} style={{paddingLeft:20,color:'var(--text-3)'}}>— {f}</div>
            ))}
            <div style={{color:'#34d399',marginTop:8}}>📁 settings/portfolio</div>
            <div style={{paddingLeft:20,color:'var(--text-3)'}}>— heroPhoto (Cloudinary URL)</div>
          </div>
        </div>

        <div className="card-glass mt-4">
          <h3 style={{fontFamily:"'Clash Display',sans-serif",fontSize:'1rem',fontWeight:600,marginBottom:16}}>
            Run Commands
          </h3>
          {['npm install','npm run dev','npm run build'].map(cmd=>(
            <div key={cmd} style={{background:'var(--bg)',border:'1px solid var(--border)',borderRadius:10,padding:'10px 14px',marginBottom:8,fontFamily:"'JetBrains Mono',monospace",fontSize:'.8rem',color:'var(--cyan)',display:'flex',alignItems:'center',gap:10}}>
              <span style={{color:'var(--text-3)'}}>$</span> {cmd}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
