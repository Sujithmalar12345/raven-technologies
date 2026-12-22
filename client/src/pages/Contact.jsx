import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { api } from '../lib/api';
import Page3DScene from '../components/Page3DScene';
const initial = {
  name: '',
  email: '',
  phone: '',
  company: '',
  service: 'Full Stack Development',
  budget: '',
  timeline: '',
  message: '',
  website: '',
};

const serviceOptions = [
  'IT Services',
  'Full Stack Development',
  'Mobile App Development',
  'Web Design & UI/UX',
  'Digital Marketing',
  'College & Final-Year Project Support',
  'Other',
];

const budgetOptions = [
  'Below \u20B910,000',
  '\u20B910,000\u2013\u20B925,000',
  '\u20B925,000\u2013\u20B950,000',
  '\u20B950,000\u2013\u20B91,00,000',
  'Above \u20B91,00,000',
  'Not decided',
];

const nextSteps = [
  ['01', 'Share your idea', 'Describe what you want to build or improve in the enquiry form.'],
  ['02', 'We review the details', 'We use your goals and project notes to understand what support may fit.'],
  ['03', 'Plan a way forward', 'Continue the conversation with a clearer idea of possible next steps.'],
];

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [state, setState] = useState({ loading: false, error: '', success: '' });

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submit(event) {
    event.preventDefault();
    setState({ loading: true, error: '', success: '' });

    try {
      const result = await api('/enquiries', {
        method: 'POST',
        body: JSON.stringify(form),
      });
      setState({ loading: false, error: '', success: result.message });
      setForm(initial);
    } catch (error) {
      setState({ loading: false, error: error.message, success: '' });
    }
  }

  return (
    <section className="page wrap contact-layout">
      <div className="contact-intro">
        <div className="eyebrow">LET&apos;S TALK</div>
        <h1>Tell us what<br /><em>you&apos;re building.</em></h1>
        <p className="lead">Share a little about your project. Our team will review your enquiry and get back to you.</p>
        <div className="contact-note">
          <span aria-hidden="true">✳</span>
          <div><b>Build. Innovate. Grow.</b><p>Thoughtful technology for ambitious businesses.</p></div>
        </div>
        <Page3DScene variant="contact" />
      </div>

      <form className="contact-form" onSubmit={submit}>
        <div className="form-heading"><h2>Project enquiry</h2><p>Fields marked * are required.</p></div>
        <div className="form-grid">
          <label>Full name *<input name="name" value={form.name} onChange={change} required minLength="2" maxLength="100" autoComplete="name" /></label>
          <label>Email address *<input type="email" name="email" value={form.email} onChange={change} required autoComplete="email" /></label>
          <label>Phone / WhatsApp<input name="phone" value={form.phone} onChange={change} maxLength="30" /></label>
          <label>Company<input name="company" value={form.company} onChange={change} maxLength="120" /></label>
          <label>Service required *
            <select name="service" value={form.service} onChange={change} required>
              {serviceOptions.map((option) => <option key={option}>{option}</option>)}
            </select>
          </label>
          <label>Estimated budget
            <select name="budget" value={form.budget} onChange={change}>
              <option value="">Select budget</option>
              {budgetOptions.map((option) => <option key={option}>{option}</option>)}
            </select>
          </label>
          <label>Expected timeline
            <select name="timeline" value={form.timeline} onChange={change}>
              <option value="">Select timeline</option>
              {['ASAP', 'Within 1 month', '1\u20133 months', '3\u20136 months', 'Flexible'].map((option) => <option key={option}>{option}</option>)}
            </select>
          </label>
          <label className="full">Project details *
            <textarea name="message" value={form.message} onChange={change} required minLength="10" maxLength="5000" rows="5" placeholder="What would you like to build?" />
          </label>
          <label className="honeypot" aria-hidden="true">Website
            <input name="website" value={form.website} onChange={change} tabIndex="-1" autoComplete="off" />
          </label>
        </div>
        {state.error && <p className="form-error" role="alert">{state.error}</p>}
        {state.success && <p className="form-success" role="status">{state.success}</p>}
        <button className="btn primary submit-btn" disabled={state.loading}>
          {state.loading ? 'Sending...' : <>Send project enquiry <ArrowUpRight size={17} /></>}
        </button>
        <small className="privacy-note">Your information is used only to respond to this enquiry.</small>
      </form>

      <div className="contact-next-steps">
        <div className="eyebrow">A SIMPLE WAY TO GET STARTED</div>
        <h2>What happens next?</h2>
        <div className="contact-next-grid">
          {nextSteps.map(([number, title, description]) => (
            <article key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <div className="page-action-row">
          <Link className="btn secondary" to="/services">Explore services <ArrowRight size={16} /></Link>
          <Link className="btn secondary" to="/projects">Browse project examples <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>
  );
}
