const Loader = ({ text = "Loading…" }) => (
  <div className="loader" role="status">
    <span className="loader-ring" />
    {text}
  </div>
);

export default Loader;
