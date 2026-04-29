import PageHeader from "./PageHeader";

function FormCard({ title, subtitle, children, badge = "Edition", actions, footer }) {
  return (
    <article className="panel form-panel">
      <PageHeader
        eyebrow="Action"
        title={title}
        text={subtitle}
        badge={badge}
        actions={actions}
      />
      <div className="form-card-body">{children}</div>
      {footer ? <div className="form-card-footer">{footer}</div> : null}
    </article>
  );
}

export default FormCard;
