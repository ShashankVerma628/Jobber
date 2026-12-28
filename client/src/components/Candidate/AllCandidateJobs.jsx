import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useAppContext } from "../../context/appContext";
import Loader from "../Layout/Loader";
import JobsList from "../JobsList";

const AllCandidateJobs = () => {
  const { isLoading, user, getCandidateJobs, candidateJobs } = useAppContext();

  useEffect(() => {
    getCandidateJobs(user._id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <h1>Applications</h1>
      {candidateJobs.length > 0 && <JobsList jobs={candidateJobs} />}
      {candidateJobs.length === 0 && isLoading && <Loader text="Loading jobs…" />}
      {candidateJobs.length === 0 && !isLoading && (
        <div className="empty">
          <h2>No applications waiting for a reply</h2>
          <Link className="btn" to="/">
            Browse jobs
          </Link>
        </div>
      )}
    </>
  );
};

export default AllCandidateJobs;
