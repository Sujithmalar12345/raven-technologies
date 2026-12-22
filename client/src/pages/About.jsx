import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Code2,
  GraduationCap,
  Headset,
  Megaphone,
  PanelsTopLeft,
  Smartphone,
} from 'lucide-react';
import Page3DScene from '../components/Page3DScene';

const services = [
  ['IT Services', 'Technology guidance, integrations and practical support.', Headset],
  ['Full Stack Development', 'Websites, APIs and business applications built around your needs.', Code2],
  ['Mobile App Development', 'Mobile-first products for Android and iOS.', Smartphone],
  ['Web Design | UI/UX', 'Clear, responsive interfaces designed for real people.', PanelsTopLeft],
  ['Digital Marketing', 'Digital foundations that help customers discover your business.', Megaphone],
  ['College & Final-Year Projects', 'Learning-focused technical guidance and project support.', GraduationCap],
];

const principles = [
  ['Business-first thinking', 'We begin with your goals and choose technology to support them.'],
  ['Thoughtful engineering', 'We value dependable, maintainable solutions built with care.'],
  ['Clear partnership', 'Open communication and visible progress at every step.'],
  ['Ready for what’s next', 'We help shape digital products that can adapt as your business grows.'],
];

export default function About() {
  return (
    <div className="about-page">
      <section className="about-masthead">
        <Page3DScene variant="about" />
        <div className="wrap">
          <div className="eyebrow">ABOUT RAVEN TECHNOLOGIES</div>
          <div className="about-title-grid">
            <h1>Digital foundations<br />for <em>business growth.</em></h1>
            <div className="about-title-aside">
              <span className="about-aside-index">A DIFFERENT KIND OF TECH PARTNER</span>
              <p>We bring technology, design and practical thinking together to help businesses move forward.</p>
              <div className="page-action-row">
                <Link className="btn primary" to="/contact">Start a conversation <ArrowUpRight size={17} /></Link>
                <Link className="btn secondary" to="/services">Explore services <ArrowUpRight size={17} /></Link>
              </div>
            </div>
          </div>
          <div className="about-masthead-footer">
            <span>IT SERVICES&nbsp; / &nbsp;SOFTWARE&nbsp; / &nbsp;DESIGN&nbsp; / &nbsp;GROWTH</span>
            <span>BUILD · INNOVATE · GROW</span>
          </div>
        </div>
      </section>

      <section className="about-manifesto wrap">
        <div className="about-section-index"><span>01</span><span>OUR PERSPECTIVE</span></div>
        <div className="about-manifesto-content">
          <h2>Technology should do more than work.<br /><em>It should move your business forward.</em></h2>
          <div className="about-manifesto-copy">
            <p>Every business has different challenges and opportunities. We take time to understand what you’re working toward, then help shape a practical solution that fits your people, processes and customers.</p>
            <p>Our work brings engineering, design and digital strategy together—so your technology can help you serve customers, work efficiently and keep growing.</p>
          </div>
        </div>
      </section>

      <section className="about-capabilities">
        <div className="wrap about-capabilities-layout">
          <div className="about-capability-heading">
            <div className="about-section-index"><span>02</span><span>WHAT WE DO</span></div>
            <h2>One partner.<br /><em>Many ways forward.</em></h2>
            <p>Find the right expertise for the stage your business is at today—and where you want to take it next.</p>
            <Link className="text-link" to="/services">Explore all services <ArrowUpRight size={17} /></Link>
          </div>
          <div className="about-service-list">
            {services.map(([name, description, Icon], index) => (
              <article className="about-service-row" key={name}>
                <span className="about-service-index">0{index + 1}</span>
                <div className="about-service-icon"><Icon size={20} /></div>
                <div className="about-service-copy"><h3>{name}</h3><p>{description}</p></div>
                <Link to="/contact" aria-label={`Discuss ${name}`}><ArrowUpRight size={18} /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-principles wrap">
        <div className="about-section-index"><span>03</span><span>WHAT DRIVES US</span></div>
        <div className="about-principles-main">
          <h2>Good work comes<br />from <em>good principles.</em></h2>
          <div className="about-principles-list">
            {principles.map(([title, description], index) => (
              <article className="about-principle-row" key={title}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-journey wrap">
        <div className="about-section-index"><span>04</span><span>HOW WE WORK</span></div>
        <div className="about-journey-content">
          <div className="eyebrow">A CLEAR PATH FORWARD</div>
          <h2>From first conversation<br /><em>to a confident next step.</em></h2>
          <p>We keep the process collaborative, with shared priorities and clear decisions at each stage.</p>
          <div className="about-journey-grid">
            <article><span>01</span><h3>Understand</h3><p>We learn about your goals, users and current challenges.</p></article>
            <article><span>02</span><h3>Plan</h3><p>We shape the right scope, approach and useful milestones together.</p></article>
            <article><span>03</span><h3>Build and refine</h3><p>We create, review and improve the solution around your needs.</p></article>
          </div>
          <div className="page-action-row">
            <Link className="btn primary" to="/contact">Talk through an idea <ArrowUpRight size={17} /></Link>
            <Link className="btn secondary" to="/projects">View project examples <ArrowUpRight size={17} /></Link>
          </div>
        </div>
      </section>

      <section className="about-contact-band">
        <div className="wrap about-contact-content">
          <div>
            <div className="eyebrow">LET’S BUILD SOMETHING USEFUL</div>
            <h2>Ready for your<br /><em>next step?</em></h2>
            <p>Tell us what your business is working toward. We’ll help you explore the right digital solution.</p>
          </div>
          <Link className="btn primary" to="/contact">DM us to build with us <ArrowUpRight size={18} /></Link>
        </div>
      </section>
    </div>
  );
}
