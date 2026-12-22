import { Link } from 'react-router-dom';
import Page3DScene from '../components/Page3DScene';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

const items = [
  { title: 'IT Services', description: 'Technology consulting, integrations and ongoing support.', focus: ['Workflow reviews', 'Tool integrations', 'Technical support'] },
  { title: 'Full Stack Development', description: 'Custom websites, portals, APIs and business applications.', focus: ['Web platforms', 'Backend APIs', 'Database planning'] },
  { title: 'Mobile App Development', description: 'Mobile-first products for Android and iOS.', focus: ['Product planning', 'Cross-platform apps', 'Release preparation'] },
  { title: 'Web Design & UI/UX', description: 'Accessible, responsive interfaces and design systems.', focus: ['User flows', 'Responsive layouts', 'Design systems'] },
  { title: 'Digital Marketing', description: 'SEO foundations, content strategy and campaign support.', focus: ['Technical SEO', 'Content planning', 'Analytics setup'] },
  { title: 'College & Final-Year Project Support', description: 'Learning-focused mentoring, prototypes and technical guidance.', focus: ['Project scoping', 'Architecture guidance', 'Documentation'] },
];

export default function Services() {
  return (
    <section className="page wrap service-page">
      <div className="service-page-intro">
        <div>
          <div className="eyebrow">OUR CAPABILITIES</div>
          <h1>Services built around<br /><em>your next big step.</em></h1>
          <p className="lead narrow">Practical digital services for startups, small businesses and established teams. Choose a starting point and we’ll help shape the right scope with you.</p>
          <div className="page-action-row">
            <Link className="btn primary" to="/contact">Discuss your needs <ArrowUpRight size={17} /></Link>
            <Link className="btn secondary" to="/projects">See project examples <ArrowUpRight size={17} /></Link>
          </div>
        </div>
        <Page3DScene variant="services" />
      </div>
      <div className="service-list">
        {items.map(({ title, description, focus }, index) => (
          <article key={title}>
            <span>0{index + 1}</span>
            <div className="service-row-content">
              <h2>{title}</h2>
              <p>{description}</p>
              <ul className="service-focus-list">{focus.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
            <Link className="service-enquire-link" to="/contact" aria-label={`Enquire about ${title}`}>
              Enquire <ArrowRight size={16} />
            </Link>
          </article>
        ))}
      </div>
      <aside className="page-cta-panel">
        <div>
          <div className="eyebrow">NOT SURE WHERE TO START?</div>
          <h2>Let’s find the right next step.</h2>
          <p>Tell us what you want to improve or build. We’ll help you explore a practical way forward.</p>
        </div>
        <div className="page-action-row">
          <Link className="btn primary" to="/contact">Start a conversation <ArrowUpRight size={17} /></Link>
          <Link className="btn secondary" to="/">Back to home <ArrowUpRight size={17} /></Link>
        </div>
      </aside>
    </section>
  );
}
