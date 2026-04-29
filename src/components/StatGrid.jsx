function StatGrid({ items }) {
  return (
    <section className="stats-grid">
      {items.map((stat) => (
        <article className="stat-card" key={stat.label}>
          <div className="stat-card-top">
            <p>{stat.label}</p>
            <span>{stat.delta}</span>
          </div>
          <h3>{stat.value}</h3>
          <small>{stat.detail}</small>
        </article>
      ))}
    </section>
  );
}

export default StatGrid;
