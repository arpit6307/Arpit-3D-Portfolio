// src/components/ProjectSkeleton.jsx
export default function ProjectSkeleton() {
  return (
    <div className="col-md-6 col-xl-4">
      <div className="skel-card">
        <div className="skeleton skel-img" />
        <div className="skel-body">
          <div className="skeleton skel-text wide" style={{ height: 18, marginBottom: 10 }} />
          <div className="skeleton skel-text med" />
          <div className="skeleton skel-text wide" />
          <div className="skeleton skel-text slim" style={{ marginBottom: 16 }} />
          <div className="d-flex gap-2 mb-4">
            {[1,2,3].map(i => (
              <div key={i} className="skeleton" style={{ height: 22, width: 52, borderRadius: 6 }} />
            ))}
          </div>
          <div className="d-flex gap-2">
            <div className="skeleton" style={{ flex: 1, height: 38, borderRadius: 10 }} />
            <div className="skeleton" style={{ flex: 1, height: 38, borderRadius: 10 }} />
          </div>
        </div>
      </div>
    </div>
  );
}
