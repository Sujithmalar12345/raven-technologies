import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import ProjectCard from '../components/ProjectCard';
import Page3DScene from '../components/Page3DScene';
import ProjectFetchState from '../components/ProjectFetchState';
import { useProjects } from '../lib/useProjects';

const categories = ['All', 'Demo Projects', 'Featured', 'Freelance', 'Web App', 'Mobile', 'Design', 'E-Commerce'];

export default function ProjectArchive() {
  const [activeCategory, setActiveCategory] = useState('All');
  const { projects, loading, error, reload } = useProjects();
  const visibleProjects = projects.filter((project) => (
    activeCategory === 'All'
    || (activeCategory === 'Demo Projects'
      ? project.isConceptDemo
      : project.filters.includes(activeCategory))
  ));

  return (
    <section className="page wrap project-archive">
      <div className="project-archive-intro">
        <div>
          <div className="eyebrow">SHOWCASE</div>
          <h1>All <em>Projects</em></h1>
          <p className="lead narrow">A comprehensive archive of design works, mobile apps, e-commerce storefronts, and full-stack software interfaces.</p>
          <div className="page-action-row">
            <Link className="btn primary" to="/contact">Discuss your project <ArrowUpRight size={17} /></Link>
            <Link className="btn secondary" to="/services">Explore services <ArrowUpRight size={17} /></Link>
          </div>
        </div>
        <Page3DScene variant="archive" />
      </div>

      <div className="project-filters" aria-label="Filter projects by category">
        {categories.map((category) => {
          const count = category === 'All'
            ? projects.length
            : category === 'Demo Projects'
              ? projects.filter((project) => project.isConceptDemo).length
              : projects.filter((project) => project.filters.includes(category)).length;

          return (
            <button
              className={activeCategory === category ? 'project-filter active' : 'project-filter'}
              type="button"
              aria-pressed={activeCategory === category}
              key={category}
              onClick={() => setActiveCategory(category)}
            >
              {category}<span className="project-filter-count" aria-label={`${count} projects`}>{count}</span>
            </button>
          );
        })}
      </div>

      <ProjectFetchState loading={loading} error={error} onRetry={reload} />
      {!loading && !error && (
        <p className="project-results" aria-live="polite">
          {visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}
          {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
        </p>
      )}

      {!loading && !error && visibleProjects.length > 0 ? (
        <div className="project-grid archive-grid">
          {visibleProjects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
        </div>
      ) : !loading && !error ? (
        <div className="project-empty-state">
          <h2>More projects coming soon</h2>
          <p>There are no projects in this category yet. Browse all projects or contact us about your idea.</p>
          <button className="btn secondary" type="button" onClick={() => setActiveCategory('All')}>Show all projects</button>
          <Link className="text-link" to="/contact">Start a project</Link>
        </div>
      ) : null}
      <aside className="page-cta-panel project-archive-cta">
        <div>
          <div className="eyebrow">HAVE A DIFFERENT IDEA?</div>
          <h2>Let’s shape a solution around your needs.</h2>
          <p>Share the challenge you’re working on and we’ll help you explore a useful direction.</p>
        </div>
        <Link className="btn primary" to="/contact">Tell us about it <ArrowUpRight size={17} /></Link>
      </aside>
    </section>
  );
}
