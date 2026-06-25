function SectionTitle({ first, second }) {
  return (
    <div className="section-title">
      <h1>{first}</h1>
      <div className="ribbon">
        <span>{second}</span>
      </div>
    </div>
  );
}

export default SectionTitle;