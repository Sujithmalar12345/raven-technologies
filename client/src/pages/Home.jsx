import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Code2,
  Compass,
  GraduationCap,
  Headset,
  Layers,
  Megaphone,
  PanelsTopLeft,
  Rocket,
  ShieldCheck,
  Smartphone,
  Workflow,
} from 'lucide-react';
import ProjectCard from '../components/ProjectCard';
import ProjectFetchState from '../components/ProjectFetchState';
import { useProjects } from '../lib/useProjects';

const services = [
  {
    name: 'Full Stack Development',
    description: 'Custom websites, portals, APIs and business applications designed around your workflows.',
    details: ['Responsive web applications', 'Backend APIs and integrations', 'Database planning and implementation'],
    tools: ['React', 'Node.js', 'PostgreSQL'],
    Icon: Code2,
  },
  {
    name: 'Web Design & UI/UX',
    description: 'Clear, accessible interfaces that make complex products easier to understand and use.',
    details: ['User flows and wireframes', 'Responsive interface design', 'Design systems and accessibility'],
    tools: ['UI/UX', 'Prototyping', 'Design systems'],
    Icon: PanelsTopLeft,
  },
  {
    name: 'Mobile App Development',
    description: 'Mobile-first product experiences shaped around your users and business requirements.',
    details: ['Product planning and prototypes', 'Cross-platform app development', 'Testing and release preparation'],
    tools: ['Android', 'iOS', 'React Native'],
    Icon: Smartphone,
  },
  {
    name: 'IT Services',
    description: 'Practical technology guidance to connect your tools and make everyday work more reliable.',
    details: ['System and workflow reviews', 'Third-party service integrations', 'Technical support and improvements'],
    tools: ['Integrations', 'Automation', 'Support'],
    Icon: Workflow,
  },
  {
    name: 'Digital Marketing',
    description: 'A considered digital foundation to help the right people find and understand your business.',
    details: ['Technical SEO foundations', 'Content and campaign planning', 'Performance measurement setup'],
    tools: ['SEO', 'Content', 'Analytics'],
    Icon: Megaphone,
  },
  {
    name: 'College & Final-Year Project Support',
    description: 'Learning-focused technical guidance for student projects and early-stage product ideas.',
    details: ['Project scoping and architecture', 'Prototype and code guidance', 'Documentation and presentation support'],
    tools: ['Mentoring', 'Prototyping', 'Documentation'],
    Icon: GraduationCap,
  },
];

const focusAreas = [
  'Custom websites and business applications',
  'Cross-platform mobile experiences',
  'Accessible interfaces and design systems',
  'Scalable APIs, integrations and data',
  'Performance and SEO foundations',
];

const steps = [
  ['01', 'Discover', 'We learn about your goals, users and the problem you want to solve.'],
  ['02', 'Shape', 'We turn the best ideas into a clear plan, design and delivery roadmap.'],
  ['03', 'Build', 'We develop, test and refine your solution with you at every step.'],
  ['04', 'Grow', 'We help you launch confidently and keep improving as you scale.'],
];

const principles = [
  [Compass, 'Clarity first', 'A shared understanding of your goals keeps every decision focused.'],
  [Layers, 'Built to last', 'Thoughtful design and dependable engineering give your product room to grow.'],
  [Rocket, 'Progress together', 'Regular collaboration means fewer surprises and better outcomes.'],
];

const solutionRows = [
  ['Business website', 'You need a clear online presence and a way for customers to reach you.', 'Brand-aligned pages, responsive layouts and enquiry flows.'],
  ['Web application', 'Your team or customers need a digital tool for a specific workflow.', 'Product screens, application logic, data and integrations.'],
  ['Mobile application', 'Your idea is best experienced on a phone or tablet.', 'Mobile user flows, platform planning and app development.'],
];

export default function Home() {
  const { projects, loading: projectsLoading, error: projectsError, reload: reloadProjects } = useProjects();

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [projects.length]);

  return (
    <>
      <section className="hero home-hero home-wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span /> DIGITAL SOLUTIONS STUDIO</div>
          <h1>We build digital solutions that <em>move business forward.</em></h1>
          <p className="lead">From powerful websites to custom applications, we help startups and growing businesses turn ambitious ideas into reliable digital products.</p>
          <div className="hero-actions">
            <Link className="btn primary" to="/contact">Discuss your project <ArrowUpRight size={18} /></Link>
            <Link className="btn secondary" to="/services">Explore services</Link>
          </div>
          <div className="trust-line"><ShieldCheck size={17} /> Thoughtful engineering. Transparent collaboration. Real outcomes.</div>
        </div>
        <div className="hero-product-scene" role="img" aria-label="Three-dimensional software dashboard and mobile application mockups">
          <div className="hero-scene-halo" />
          <div className="hero-scene-ring hero-scene-ring-one" />
          <div className="hero-scene-ring hero-scene-ring-two" />
          <div className="hero-laptop">
            <div className="hero-laptop-screen">
              <div className="hero-app-toolbar"><span className="hero-app-logo">R</span><b>RAVEN STUDIO</b><i /><i /><i /></div>
              <div className="hero-app-workspace">
                <div className="hero-app-rail"><i /><i /><i /><i /><i /></div>
                <div className="hero-app-content">
                  <div className="hero-app-heading"><b>Project overview</b><span>Workspace</span></div>
                  <div className="hero-app-summary">
                    <div><small>PLANNING</small><i /></div>
                    <div><small>DESIGN</small><i /></div>
                    <div><small>DEVELOPMENT</small><i /></div>
                  </div>
                  <div className="hero-app-chart-panel">
                    <div className="hero-app-chart-title"><b>Product activity</b><span>Overview</span></div>
                    <div className="hero-app-chart"><span /><span /><span /><span /><span /><span /><span /><span /></div>
                  </div>
                  <div className="hero-app-rows"><i /><i /><i /></div>
                </div>
              </div>
            </div>
            <div className="hero-laptop-base" />
          </div>
          <div className="hero-scene-badge"><i /> WEB + MOBILE</div>
          <div className="hero-phone">
            <div className="hero-phone-screen">
              <span className="hero-phone-notch" />
              <div className="hero-phone-brand"><span>R</span><i /></div>
              <div className="hero-phone-title" />
              <div className="hero-phone-card"><i /><span /><span /></div>
              <div className="hero-phone-bars"><i /><i /><i /><i /><i /></div>
              <div className="hero-phone-nav"><i /><i /><i /></div>
            </div>
          </div>
          <div className="hero-scene-cube"><i /><i /><i /></div>
          <div className="hero-scene-caption"><span>R</span><div><b>Digital products</b><small>Designed for real workflows</small></div></div>
        </div>
      </section>

      <div className="capability-strip" aria-label="Our capabilities">
        <div className="capability-track">
          {['Strategy', 'Design', 'Web development', 'Mobile apps', 'Digital growth', 'Strategy', 'Design', 'Web development', 'Mobile apps', 'Digital growth'].map((item, index) => (
            <span key={`${item}-${index}`}><i />{item}</span>
          ))}
        </div>
      </div>

      <section className="section section-muted approach-section">
        <div className="home-wrap approach-layout">
          <div className="approach-copy reveal">
            <div className="eyebrow">OUR APPROACH</div>
            <h2>We engineer your<br /><em>digital next step.</em></h2>
            <p>We see software development as a long-term investment in how your business works and grows. Raven brings thoughtful design and practical engineering together to turn your goals into dependable digital products.</p>
            <Link className="text-link" to="/about">Explore about Raven <ArrowRight size={16} /></Link>
            <div className="purpose-grid">
              <article><span>OUR VISION</span><h3>Technology that creates lasting value.</h3><p>Help ambitious teams use digital tools to move forward with clarity and confidence.</p></article>
              <article><span>OUR MISSION</span><h3>Build with purpose and care.</h3><p>Deliver useful, reliable digital products through clear communication and thoughtful engineering.</p></article>
            </div>
          </div>
          <div className="focus-panel reveal">
            <div className="focus-heading"><Blocks size={20} /><span>PERFORMANCE FOCUS AREAS</span></div>
            <ul>{focusAreas.map((area, index) => <li key={area}><span>0{index + 1}</span>{area}</li>)}</ul>
            <div className="focus-note"><Headset size={18} /><span>Collaborative support from planning through launch.</span></div>
          </div>
        </div>
      </section>

      <section className="section services-section" id="services">
        <div className="home-wrap">
          <div className="section-head reveal">
            <div><div className="eyebrow">OUR SERVICES</div><h2>What we offer,<br /><em>built around you.</em></h2></div>
            <p>Comprehensive digital services from early planning to launch, shaped to fit your goals and scope.</p>
          </div>
          <div className="detailed-service-grid">
            {services.map(({ name, description, details, tools, Icon }, index) => (
              <article className="detailed-service-card reveal" style={{ '--reveal-delay': `${index * 70}ms` }} key={name}>
                <div className="detailed-service-top"><div className="service-icon"><Icon /></div><span>0{index + 1}</span></div>
                <h3>{name}</h3>
                <p className="detailed-service-description">{description}</p>
                <ul>{details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                <div className="service-tags">{tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
                <Link className="btn secondary service-contact-link" to="/contact">
                  Discuss this service <ArrowUpRight size={16} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted comparison-section">
        <div className="home-wrap">
          <div className="section-head reveal">
            <div><div className="eyebrow">FIND YOUR STARTING POINT</div><h2>Choose a solution<br /><em>that fits your goal.</em></h2></div>
            <p>Every project is different. Here are a few common starting points to help frame the conversation.</p>
          </div>
          <div className="comparison-table-wrap reveal">
            <table className="solution-table">
              <thead><tr><th scope="col">Solution</th><th scope="col">A good fit when</th><th scope="col">What we can shape</th></tr></thead>
              <tbody>
                {solutionRows.map(([solution, fit, scope]) => (
                  <tr key={solution}>
                    <th scope="row">{solution}</th>
                    <td data-label="A good fit when">{fit}</td>
                    <td data-label="What we can shape">{scope}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="student-section">
        <div className="home-wrap student-panel reveal">
          <div className="student-icon"><GraduationCap size={25} /></div>
          <div className="student-copy">
            <div className="eyebrow">FOR STUDENTS</div>
            <h2>Building a college or final-year project?</h2>
            <p>Get learning-focused guidance with project scoping, architecture, prototypes and documentation—so you can understand and present the work with confidence.</p>
          </div>
          <Link className="btn secondary student-link" to="/contact">Discuss your project <ArrowUpRight size={17} /></Link>
        </div>
      </section>

      <section className="section section-muted projects-section" id="projects">
        <div className="home-wrap">
          <div className="section-head reveal">
            <div><div className="eyebrow">SELECTED WORK</div><h2>Projects that turn<br /><em>ideas into impact.</em></h2></div>
            <p>Explore document tracking, multiplayer games, business websites, mobile apps, storefronts, booking tools, and inventory dashboards—each project page shares its focus and potential features.</p>
          </div>
          <ProjectFetchState loading={projectsLoading} error={projectsError} onRetry={reloadProjects} />
          {!projectsLoading && !projectsError && projects.length > 0 && (
            <div className="project-grid">
              {projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
            </div>
          )}
          {!projectsLoading && !projectsError && projects.length === 0 && <p className="project-fetch-state">No projects are published yet.</p>}
          <div className="projects-view-all"><Link className="text-link" to="/projects">Explore all projects <ArrowRight size={16} /></Link></div>
        </div>
      </section>

      <section className="section process-section">
        <div className="home-wrap">
          <div className="section-head reveal">
            <div><div className="eyebrow">HOW WE WORK</div><h2>From first idea<br /><em>to what’s next.</em></h2></div>
            <p>A clear, collaborative process helps turn complex challenges into useful digital products.</p>
          </div>
          <div className="process-grid">
            {steps.map(([number, title, description], index) => (
              <article className="process-card reveal" style={{ '--reveal-delay': `${index * 100}ms` }} key={number}>
                <span className="process-number">{number}</span>
                <div className="process-connector" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted principles-section">
        <div className="home-wrap principles-layout">
          <div className="principles-intro reveal">
            <div className="eyebrow">A BETTER WAY TO BUILD</div>
            <h2>Good work starts<br />with <em>good partnership.</em></h2>
            <p>Technology should make the next step easier. We bring the right people and practical thinking together to make that happen.</p>
            <Link className="text-link" to="/about">Get to know us <ArrowRight size={16} /></Link>
          </div>
          <div className="principle-list">
            {principles.map(([Icon, title, description], index) => (
              <article className="principle-card reveal" style={{ '--reveal-delay': `${index * 100}ms` }} key={title}>
                <div className="service-icon"><Icon /></div>
                <div><h3>{title}</h3><p>{description}</p></div>
                <span className="principle-index">0{index + 1}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta home-wrap reveal">
        <div><div className="eyebrow">HAVE A PROJECT IN MIND?</div><h2>Let’s make something<br /><em>meaningful together.</em></h2><p>Tell us what you’re planning. We’d love to hear about it.</p></div>
        <Link className="btn primary" to="/contact">Start a conversation <ArrowUpRight /></Link>
      </section>
    </>
  );
}
