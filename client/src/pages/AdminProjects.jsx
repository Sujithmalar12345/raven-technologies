import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../lib/api';

const visuals = ['documents', 'game', 'website', 'mobile', 'storefront', 'dashboard'];
const scenes = ['archive', 'document', 'game'];

function createDraft(sortOrder = 1) {
  return {
    slug: '',
    name: '',
    category: 'Web Application',
    filters: 'Web App',
    visual: 'dashboard',
    previewTitle: 'Project overview',
    scene: 'archive',
    isConceptDemo: true,
    description: '',
    focus: '',
    isActive: true,
    sortOrder,
  };
}

function toDraft(project) {
  return {
    ...project,
    filters: project.filters.join(', '),
    focus: project.focus.join('\n'),
  };
}

function slugify(value) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function projectPayload(draft) {
  return {
    slug: draft.slug,
    name: draft.name,
    category: draft.category,
    filters: draft.filters.split(',').map((item) => item.trim()).filter(Boolean),
    visual: draft.visual,
    previewTitle: draft.previewTitle,
    scene: draft.scene,
    isConceptDemo: draft.isConceptDemo,
    description: draft.description,
    focus: draft.focus.split(/\r?\n/).map((item) => item.trim()).filter(Boolean),
    isActive: draft.isActive,
    sortOrder: Number(draft.sortOrder),
  };
}

export default function AdminProjects() {
  const [projects, setProjects] = useState([]);
  const [draft, setDraft] = useState(createDraft());
  const [editingSlug, setEditingSlug] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const loadProjects = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await api('/projects/admin');
      setProjects(response.projects);
    } catch (requestError) {
      setError(requestError.message);
      if (/authentication|session/i.test(requestError.message)) {
        localStorage.removeItem('raven_admin_token');
        navigate('/admin/login');
      }
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    void loadProjects();
  }, [loadProjects]);

  function changeDraft(event) {
    const { name, value, type, checked } = event.target;
    setDraft((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
      ...(name === 'name' && !editingSlug ? { slug: slugify(value) } : {}),
    }));
    setError('');
    setSuccess('');
  }

  function startNewProject() {
    const nextOrder = projects.reduce((max, project) => Math.max(max, project.sortOrder), 0) + 1;
    setDraft(createDraft(nextOrder));
    setEditingSlug('');
    setError('');
    setSuccess('');
  }

  function startEditing(project) {
    setDraft(toDraft(project));
    setEditingSlug(project.slug);
    setError('');
    setSuccess('');
  }

  async function saveProject(event) {
    event.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');
    const isEditing = Boolean(editingSlug);

    try {
      await api(isEditing ? `/projects/${encodeURIComponent(editingSlug)}` : '/projects', {
        method: isEditing ? 'PUT' : 'POST',
        body: JSON.stringify(projectPayload(draft)),
      });
      setSuccess(isEditing ? 'Project updated.' : 'Project added.');
      setEditingSlug('');
      setDraft(createDraft(projects.reduce((max, project) => Math.max(max, project.sortOrder), 0) + 1));
      await loadProjects();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  async function togglePublished(project) {
    setError('');
    setSuccess('');
    const { number, updatedAt, ...projectData } = project;
    try {
      await api(`/projects/${encodeURIComponent(project.slug)}`, {
        method: 'PUT',
        body: JSON.stringify({ ...projectData, isActive: !project.isActive }),
      });
      setSuccess(project.isActive ? 'Project hidden from the site.' : 'Project published.');
      await loadProjects();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function deleteProject(project) {
    if (!window.confirm(`Permanently delete "${project.name}"?`)) return;
    setError('');
    setSuccess('');
    try {
      await api(`/projects/${encodeURIComponent(project.slug)}`, { method: 'DELETE' });
      if (editingSlug === project.slug) startNewProject();
      setSuccess('Project deleted.');
      await loadProjects();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  return (
    <section className="admin-page wrap admin-projects-page">
      <header className="admin-top">
        <div>
          <div className="eyebrow">RAVEN CONTROL ROOM</div>
          <h1>Manage projects</h1>
          <p>Update project details and choose which examples appear on the public site.</p>
        </div>
        <div className="admin-top-actions">
          <Link className="btn secondary" to="/admin">View enquiries</Link>
          <button className="btn secondary" type="button" onClick={() => {
            localStorage.removeItem('raven_admin_token');
            navigate('/admin/login');
          }}>Sign out</button>
        </div>
      </header>

      {error && <p className="form-error" role="alert">{error}</p>}
      {success && <p className="form-success" role="status">{success}</p>}

      <div className="admin-projects-layout">
        <form className="project-admin-form" onSubmit={saveProject}>
          <div className="project-admin-form-heading">
            <div>
              <div className="eyebrow">{editingSlug ? 'EDIT PROJECT' : 'ADD A PROJECT'}</div>
              <h2>{editingSlug ? 'Update project details' : 'Create a project entry'}</h2>
            </div>
            {editingSlug && <button className="text-action" type="button" onClick={startNewProject}>Cancel edit</button>}
          </div>

          <div className="project-admin-grid">
            <label>Project name
              <input name="name" value={draft.name} onChange={changeDraft} required minLength="2" maxLength="120" />
            </label>
            <label>URL slug
              <input name="slug" value={draft.slug} onChange={changeDraft} required pattern="[a-z0-9]+(-[a-z0-9]+)*" maxLength="120" />
            </label>
            <label>Category
              <input name="category" value={draft.category} onChange={changeDraft} required minLength="2" maxLength="80" />
            </label>
            <label>Card preview title
              <input name="previewTitle" value={draft.previewTitle} onChange={changeDraft} required minLength="2" maxLength="120" />
            </label>
            <label>Project visual
              <select name="visual" value={draft.visual} onChange={changeDraft}>
                {visuals.map((visual) => <option key={visual} value={visual}>{visual}</option>)}
              </select>
            </label>
            <label>Detail-page scene
              <select name="scene" value={draft.scene} onChange={changeDraft}>
                {scenes.map((scene) => <option key={scene} value={scene}>{scene}</option>)}
              </select>
            </label>
            <label>Filters (comma separated)
              <input name="filters" value={draft.filters} onChange={changeDraft} placeholder="Featured, Web App" required />
            </label>
            <label>Display order
              <input name="sortOrder" type="number" value={draft.sortOrder} onChange={changeDraft} required min="1" max="999" />
            </label>
            <label className="project-admin-description">Description
              <textarea name="description" value={draft.description} onChange={changeDraft} required minLength="20" maxLength="1000" rows="3" />
            </label>
            <label className="project-admin-description">Project focus (one item per line)
              <textarea name="focus" value={draft.focus} onChange={changeDraft} required rows="3" placeholder={'Responsive layouts\nClear user flows'} />
            </label>
          </div>

          <div className="project-admin-checkboxes">
            <label><input name="isConceptDemo" type="checkbox" checked={draft.isConceptDemo} onChange={changeDraft} />Label as a concept demo</label>
            <label><input name="isActive" type="checkbox" checked={draft.isActive} onChange={changeDraft} />Publish on the public site</label>
          </div>
          <button className="btn primary" type="submit" disabled={saving}>
            {saving ? 'Saving...' : editingSlug ? 'Save project changes' : 'Add project'}
          </button>
        </form>

        <section className="project-admin-list" aria-labelledby="project-list-title">
          <div className="project-admin-list-heading">
            <div><div className="eyebrow">PORTFOLIO DATA</div><h2 id="project-list-title">Projects ({projects.length})</h2></div>
            <button className="btn secondary" type="button" onClick={startNewProject}>Add new</button>
          </div>
          {loading && <p role="status">Loading projects...</p>}
          {!loading && !projects.length && <p>No project records yet. Add the first one using the form.</p>}
          <div className="project-admin-items">
            {!loading && projects.map((project) => (
              <article className="project-admin-item" key={project.slug}>
                <div className="project-admin-item-copy">
                  <div className="project-admin-tags">
                    <span>{project.category}</span>
                    <span>{project.isActive ? 'Published' : 'Hidden'}</span>
                    {project.isConceptDemo && <span>Demo concept</span>}
                  </div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <small>{project.filters.join(' · ')}</small>
                </div>
                <div className="project-admin-item-actions">
                  <button className="btn secondary" type="button" onClick={() => startEditing(project)}>Edit</button>
                  <button className="btn secondary" type="button" onClick={() => togglePublished(project)}>{project.isActive ? 'Hide' : 'Publish'}</button>
                  <button className="text-action" type="button" onClick={() => deleteProject(project)}>Delete</button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
