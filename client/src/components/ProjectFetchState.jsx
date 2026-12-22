export default function ProjectFetchState({ loading, error, onRetry }) {
  if (loading) {
    return <p className="project-fetch-state" role="status">Loading projects...</p>;
  }

  if (error) {
    return (
      <div className="project-fetch-error" role="alert">
        <p>Project data could not be loaded: {error}</p>
        <button className="btn secondary" type="button" onClick={onRetry}>Try again</button>
      </div>
    );
  }

  return null;
}
