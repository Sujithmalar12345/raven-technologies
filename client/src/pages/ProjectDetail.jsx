import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import Page3DScene from '../components/Page3DScene';
import ProjectFetchState from '../components/ProjectFetchState';
import { useProjects } from '../lib/useProjects';

export default function ProjectDetail() {
  const { slug } = useParams();
  const { projects, loading, error, reload } = useProjects();
  const project = projects.find((item) => item.slug === slug);

  if (loading || error) {
    return (
      <section className="page wrap project-detail">
        <ProjectFetchState loading={loading} error={error} onRetry={reload} />
      </section>
    );
  }

  if (!project) return <Navigate to="/projects" replace />;

  return (
    <section className="page wrap project-detail">
      <Link className="project-back-link" to="/projects"><ArrowLeft size={16} /> Back to projects</Link>
      <div className="eyebrow">{project.category}</div>
      <h1>{project.name}</h1>
      <p className="lead narrow">{project.description}</p>
      {project.isConceptDemo && (
        <p className="project-concept-note">Illustrative portfolio concept, not a completed client delivery.</p>
      )}

      <div className={`project-detail-art project-detail-art-${project.visual}`} aria-hidden="true">
        <span>{project.number}</span>
        <Page3DScene variant={project.scene} />
        <small>RAVEN TECHNOLOGIES</small>
      </div>

      <div className="project-detail-grid">
        <article>
          <div className="eyebrow">OVERVIEW</div>
          <h2>About this project</h2>
          <p>{project.description}</p>
        </article>
        <article>
          <div className="eyebrow">PROJECT FOCUS</div>
          <h2>Designed around the idea</h2>
          <ul>{project.focus.map((item) => <li key={item}><Check size={16} />{item}</li>)}</ul>
        </article>
      </div>

      <div className="project-detail-cta">
        <div><h2>Have a similar idea?</h2><p>Tell us what you’re planning and we’ll help you explore the next steps.</p></div>
        <div className="page-action-row">
          <Link className="btn primary" to="/contact">Discuss your project <ArrowUpRight size={18} /></Link>
          <Link className="btn secondary" to="/projects">Browse all projects <ArrowRight size={17} /></Link>
        </div>
      </div>
    </section>
  );
}
