import PageHeader from "./PageHeader";

function TableCard({
  title,
  eyebrow,
  text,
  columns,
  rows,
  renderRow,
  badge = "Live",
  actions,
  emptyMessage = "Aucune donnee disponible pour le moment.",
}) {
  return (
    <article className="panel wide">
      <PageHeader
        eyebrow={eyebrow}
        title={title}
        text={text}
        badge={badge}
        actions={actions}
      />

      <div className="table">
        <div className="table-row table-head dynamic-table">
          {columns.map((column) => (
            <span key={column}>{column}</span>
          ))}
        </div>

        {rows.length ? (
          rows.map((row) => (
            <div className="table-row dynamic-table" key={row.id}>
              {renderRow(row)}
            </div>
          ))
        ) : (
          <div className="table-empty">{emptyMessage}</div>
        )}
      </div>
    </article>
  );
}

export default TableCard;
