function PageHeader({ eyebrow, title, text, badge, actions, compact = false }) {
  return (
    <div className={`panel-header ${compact ? "compact" : ""}`}>
      <div className="panel-heading">
        <p className="eyebrow">{eyebrow}</p>
        <div className="panel-title-row">
          <h3>{title}</h3>
          {badge ? <span className="header-badge">{badge}</span> : null}
        </div>
      </div>
      <div className="panel-header-side">
        {text ? <p className="section-text">{text}</p> : null}
        {actions ? <div className="panel-actions">{actions}</div> : null}
      </div>
    </div>
  );
}

export default PageHeader;
