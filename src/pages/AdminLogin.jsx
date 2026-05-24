import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, useTheme } from '../context/index.jsx';
import toast from 'react-hot-toast';
import { IconMail, IconLock, IconEye, IconEyeOff, IconSun, IconMoon } from '../icons/index.jsx';

export default function AdminLogin() {
  const { login }        = useAuth();
  const { dark, toggle } = useTheme();
  const navigate         = useNavigate();
  const [email, setEmail]       = useState('');
  const [pass,  setPass]        = useState('');
  const [show,  setShow]        = useState(false);
  const [busy,  setBusy]        = useState(false);

  const handleLogin = async () => {
    if (!email || !pass) { toast.error('Enter email and password'); return; }
    setBusy(true);
    try {
      await login(email, pass);
      toast.success('Welcome back, Admin!');
      navigate('/admin');
    } catch {
      toast.error('Invalid credentials. Please try again.');
    }
    setBusy(false);
  };

  return (
    <div className="login-wrap">
      {/* background glow orbs */}
      <div style={{
        position:'absolute',top:-200,right:-200,width:500,height:500,borderRadius:'50%',
        background:'radial-gradient(circle,rgba(99,199,255,0.07),transparent 60%)',pointerEvents:'none',
      }}/>
      <div style={{
        position:'absolute',bottom:-150,left:-150,width:400,height:400,borderRadius:'50%',
        background:'radial-gradient(circle,rgba(167,139,250,0.07),transparent 60%)',pointerEvents:'none',
      }}/>

      <div className="login-card">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-start mb-5">
          <div>
            <div style={{
              fontFamily:"'Clash Display',sans-serif",fontSize:'1.7rem',fontWeight:700,
              background:'var(--grad)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text',
              marginBottom:4,
            }}>
              Admin Panel
            </div>
            <p style={{fontSize:'.8rem',color:'var(--text-3)',margin:0}}>
              Sign in to manage your portfolio
            </p>
          </div>
          <button onClick={toggle} style={{background:'none',border:'1px solid var(--border)',borderRadius:10,padding:'8px 10px',color:'var(--text-2)',cursor:'pointer'}}>
            {dark ? <IconSun size={16}/> : <IconMoon size={16}/>}
          </button>
        </div>

        {/* Email field */}
        <div style={{marginBottom:18}}>
          <label style={{fontSize:'.75rem',color:'var(--text-2)',marginBottom:6,display:'block',letterSpacing:'.04em',textTransform:'uppercase'}}>
            Email Address
          </label>
          <div style={{position:'relative'}}>
            <span style={{position:'absolute',left:14,top:'50%',transform:'translateY(-50%)',color:'var(--text-3)',pointerEvents:'none'}}>
              <IconMail size={15}/>
            </span>
            <input
              type="email" value={email} onChange={e=>setEmail(e.target.value)}
              onKeyDown={e=>e.key==='Enter'&&handleLogin()}
              className="admin-input" style={{paddingLeft:40}}
              placeholder="admin@yoursite.com"
            />
          </div>
        </div>

        {/* Password field */}
        <div style={{marginBottom:32}}>
          <label style={{fontSize:'.75rem',color:'var(--text-2)',marginBottom:6,display:'block',letterSpacing:'.04em',textTransform:'uppercase'}}>
            Password
          </label>
          <div style={{position:'relative'}}>
            <span style={{position:'absolute',left:14,top:'50%',transform:'translateY(-50%)',color:'var(--text-3)',pointerEvents:'none'}}>
              <IconLock size={15}/>
            </span>
            <input
              type={show?'text':'password'} value={pass} onChange={e=>setPass(e.target.value)}
              onKeyDown={e=>e.key==='Enter'&&handleLogin()}
              className="admin-input" style={{paddingLeft:40,paddingRight:44}}
              placeholder="••••••••••"
            />
            <button onClick={()=>setShow(!show)} style={{position:'absolute',right:14,top:'50%',transform:'translateY(-50%)',background:'none',border:'none',color:'var(--text-3)',cursor:'pointer',padding:0,display:'flex'}}>
              {show?<IconEyeOff size={15}/>:<IconEye size={15}/>}
            </button>
          </div>
        </div>

        <button
          onClick={handleLogin} disabled={busy}
          className="btn-primary" style={{width:'100%',justifyContent:'center',opacity:busy?.7:1,padding:'14px 0'}}
        >
          {busy
            ? <><span style={{width:16,height:16,border:'2px solid rgba(255,255,255,.3)',borderTopColor:'#fff',borderRadius:'50%',display:'inline-block',animation:'spin .7s linear infinite',marginRight:8}}/>Signing in...</>
            : 'Sign in to Dashboard'
          }
        </button>

        <div style={{textAlign:'center',marginTop:24}}>
          <a href="/" style={{fontSize:'.8rem',color:'var(--text-3)',textDecoration:'none'}}>
            ← Back to Portfolio
          </a>
        </div>

        {/* hint */}
        <div style={{marginTop:28,padding:'14px 16px',background:'var(--surface)',border:'1px solid var(--border)',borderRadius:12}}>
          <p style={{fontSize:'.72rem',color:'var(--text-3)',margin:0,lineHeight:1.6}}>
            <strong style={{color:'var(--text-2)'}}>Setup:</strong> Create an admin user in Firebase Console →
            Authentication → Email/Password → Add User, then paste your Firebase config in <code style={{color:'var(--cyan)'}}>src/firebase.js</code>
          </p>
        </div>
      </div>
    </div>
  );
}
