// src/components/ProjectsSection.jsx
import { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { ProjectsCanvas3D } from '../three/SectionCanvases';
import ProjectSkeleton from './ProjectSkeleton';
import { IconExternalLink, IconGithub, IconStar, IconArrowRight } from '../icons';

const DEMO = [
  { id:'1', title:'E-Commerce Platform', description:'Full-stack shopping platform with real-time inventory, Stripe payments, admin panel, and order tracking. Built with React and Node.js.',
    techStack:['React','Node.js','MongoDB','Stripe'], imageUrl:'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80',
    liveUrl:'https://github.com/arpit6307', githubUrl:'https://github.com/arpit6307', highlighted:true },
  { id:'2', title:'3D Portfolio Website', description:'Personal portfolio featuring Three.js 3D animations, custom cursor, Firebase backend, Cloudinary CDN, and admin dashboard.',
    techStack:['React','Three.js','Firebase','Vite'], imageUrl:'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&q=80',
    liveUrl:'https://github.com/arpit6307', githubUrl:'https://github.com/arpit6307', highlighted:true },
  { id:'3', title:'Real-Time Chat App', description:'WebSocket-based chat application with rooms, media sharing, Firebase Firestore, and Google OAuth integration.',
    techStack:['React','Firebase','Socket.io','Bootstrap'], imageUrl:'https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=600&q=80',
    liveUrl:'https://github.com/arpit6307', githubUrl:'https://github.com/arpit6307', highlighted:false },
  { id:'4', title:'Task Management App', description:'Kanban-style project management with drag-and-drop, team collaboration, analytics dashboard, and real-time sync.',
    techStack:['React','Redux','Node.js','PostgreSQL'], imageUrl:'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&q=80',
    liveUrl:'https://github.com/arpit6307', githubUrl:'https://github.com/arpit6307', highlighted:false },
  { id:'5', title:'Weather Intelligence', description:'AI-powered weather dashboard with location detection, animated charts, 7-day forecasts, and weather alerts.',
    techStack:['React','OpenWeather API','Chart.js','TailwindCSS'], imageUrl:'https://images.unsplash.com/photo-1504608524841-42584120d693?w=600&q=80',
    liveUrl:'https://github.com/arpit6307', githubUrl:'https://github.com/arpit6307', highlighted:false },
  { id:'6', title:'Blog CMS Platform', description:'Headless CMS with rich text editor, SEO optimization, image upload via Cloudinary, user roles, and comment system.',
    techStack:['React','Firebase','Cloudinary','GSAP'], imageUrl:'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&q=80',
    liveUrl:'https://github.com/arpit6307', githubUrl:'https://github.com/arpit6307', highlighted:false },
];

export default function ProjectsSection() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [showAll, setShowAll]   = useState(false);

  useEffect(() => {
    try {
      const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'));
      const unsub = onSnapshot(q, snap => {
        const data = snap.docs.map(d => ({ id: d.id, ...d.data() }));
        setProjects(data.length > 0 ? data : DEMO);
        setLoading(false);
      }, () => { setProjects(DEMO); setLoading(false); });
      return unsub;
    } catch { setProjects(DEMO); setLoading(false); }
  }, []);

  const list = showAll ? projects : projects.slice(0, 6);

  return (
    <section id="projects" className="section projects-section">
      <ProjectsCanvas3D />
      <div className="container section-inner">
        <div className="row mb-5">
          <div className="col-lg-8 mx-auto text-center">
            <p className="eyebrow" style={{ justifyContent: 'center' }}>Portfolio</p>
            <h2 className="display-title">
              Featured <span className="grad">Projects</span>
            </h2>
            <p className="lead-text mx-auto">
              A selection of products I've engineered — from full-stack applications
              to immersive 3D experiences.
            </p>
          </div>
        </div>

        <div className="row g-4">
          {loading
            ? [1,2,3,4,5,6].map(i => <ProjectSkeleton key={i} />)
            : list.map(p => (
              <div key={p.id} className="col-md-6 col-xl-4">
                <div className="proj-card">
                  <div className="proj-img-wrap">
                    <img
                      src={p.imageUrl || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80'}
                      alt={p.title}
                      className="proj-img"
                      loading="lazy"
                    />
                    <div className="proj-img-overlay" />
                    {p.highlighted && (
                      <span className="proj-featured-badge">
                        <IconStar size={9} /> Featured
                      </span>
                    )}
                  </div>
                  <div className="proj-body">
                    <h3 className="proj-title">{p.title}</h3>
                    <p className="proj-desc">{p.description}</p>
                    <div className="proj-tags">
                      {(p.techStack || []).map(t => <span key={t} className="proj-tag">{t}</span>)}
                    </div>
                    <div className="proj-actions">
                      <a href={p.liveUrl || '#'} target="_blank" rel="noreferrer" className="proj-btn-live">
                        <IconExternalLink size={13} /> Live Demo
                      </a>
                      <a href={p.githubUrl || 'https://github.com/arpit6307'} target="_blank" rel="noreferrer" className="proj-btn-code">
                        <IconGithub size={13} /> View Code
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))
          }
        </div>

        {!loading && projects.length > 6 && (
          <div className="text-center mt-5">
            <button className="view-all-btn" onClick={() => setShowAll(v => !v)}>
              {showAll ? 'Show Less' : `View All ${projects.length} Projects`}
              <IconArrowRight size={16} style={{ transform: showAll ? 'rotate(180deg)' : 'none', transition: 'transform .3s' }} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
