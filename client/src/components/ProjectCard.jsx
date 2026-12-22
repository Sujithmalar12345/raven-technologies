import { Link } from 'react-router-dom';
import { ArrowUpRight, Code2, FileStack, Gamepad2, Globe, LayoutDashboard, ShoppingBag, Smartphone } from 'lucide-react';

const projectIcons = {
  documents: FileStack,
  game: Gamepad2,
  website: Globe,
  mobile: Smartphone,
  storefront: ShoppingBag,
  dashboard: LayoutDashboard,
};

export default function ProjectCard({ project, index = 0 }) {
  const ProjectIcon = projectIcons[project.visual] || Code2;

  return (
    <article className="project-card reveal" style={{ '--reveal-delay': `${index * 100}ms` }}>
      <div className={`project-visual project-visual-${project.number}`} aria-hidden="true">
        <div className={`software-scene software-scene-${project.slug} software-scene-${project.visual}`}>
          <div className="software-window">
            <div className="software-toolbar"><ProjectIcon size={13} /><span /><span /><span /></div>
            <div className="software-window-body">
              <div className="software-rail"><i /><i /><i /><i /></div>
              <div className="software-screen">
                <b>{project.previewTitle}</b>
                <div className="software-screen-subtitle" />
                <div className="software-metrics"><i /><i /><i /></div>
                <div className="software-data-view">
                  <span /><span /><span /><span /><span /><span /><span />
                </div>
              </div>
            </div>
          </div>
          <span className="software-float software-float-one" />
          <span className="software-float software-float-two" />
        </div>
        <span className="project-placeholder-label">RAVEN TECHNOLOGIES</span>
        <span className="project-number">{project.number}</span>
      </div>
      <div className="project-copy">
        <div className="project-card-labels">
          <span className="project-status">{project.category.toUpperCase()}</span>
          {project.isConceptDemo && <span className="project-demo-label">DEMO CONCEPT</span>}
        </div>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <Link className="btn secondary project-view-btn" to={`/projects/${project.slug}`}>
          View project <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  );
}
