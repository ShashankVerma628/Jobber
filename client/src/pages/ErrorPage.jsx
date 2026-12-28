import { Link } from "react-router-dom";

const ErrorPage = () => (
  <div className="page empty">
    <h1>Page not found</h1>
    <p>The link may be old, or the address may have a typo.</p>
    <Link className="btn" to="/">
      See all jobs
    </Link>
  </div>
);

export default ErrorPage;
