/** Section label + heading used by every light-mode section. */
const SectionTitle = ({ text, index }) => {
  return (
    <div className="section-head" data-reveal>
      {index ? <span className="section-index">{index}</span> : <span />}
      <h2 className="section-title">{text}</h2>
    </div>
  );
};

export default SectionTitle;
