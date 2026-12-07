export default function DashboardLoading() {
  return (
    <div className="dashboard-page dashboard-loading" role="status" aria-live="polite">
      <p className="dashboard-loading-label">Loading your dashboard and published marks…</p>
      <div className="dashboard-loading-heading" aria-hidden="true">
        <span className="dashboard-loading-bar dashboard-loading-title" />
        <span className="dashboard-loading-bar dashboard-loading-copy" />
      </div>
      <div className="dashboard-stat-grid" aria-hidden="true">
        {Array.from({ length: 4 }, (_, index) => (
          <div className="dashboard-loading-stat" key={index}>
            <span className="dashboard-loading-bar dashboard-loading-stat-label" />
            <span className="dashboard-loading-bar dashboard-loading-stat-value" />
            <span className="dashboard-loading-bar dashboard-loading-stat-detail" />
          </div>
        ))}
      </div>
      <div className="dashboard-loading-panel" aria-hidden="true">
        <span className="dashboard-loading-bar dashboard-loading-stat-label" />
        <span className="dashboard-loading-bar dashboard-loading-copy" />
      </div>
    </div>
  );
}
