import { Link } from "react-router-dom";

const IntroPage = () => (
  <div className="page text-page">
    <h1>Why Jobber</h1>
    <p className="lead">
      Jobber is a simple job board. Companies post openings, candidates apply, and both sides can see where things
      stand.
    </p>

    <h2>If you're looking for work</h2>
    <p>
      Every post shows the salary, location and job type before you open it. Save the ones you like, apply with your
      Jobber profile, and find all your applications in one place.
    </p>
    <Link className="btn" to="/">
      Browse jobs
    </Link>

    <h2>If you're hiring</h2>
    <p>
      Post a job, read the profiles of the people who apply, and accept or reject each one. You can edit or remove a
      post at any time.
    </p>
    <Link className="btn btn-plain" to="/client/login">
      Post a job
    </Link>
  </div>
);

export default IntroPage;
