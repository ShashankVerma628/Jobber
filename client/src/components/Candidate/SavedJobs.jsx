import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useAppContext } from "../../context/appContext";
import Loader from "../Layout/Loader";
import JobsList from "../JobsList";

const SavedJobs = () => {
  const { isLoading, user, getSavedJobs, savedJobs } = useAppContext();

  useEffect(() => {
    getSavedJobs(user._id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <h1>Saved jobs</h1>
      {savedJobs.length > 0 && <JobsList jobs={savedJobs} />}
      {savedJobs.length === 0 && isLoading && <Loader text="Loading jobs…" />}
      {savedJobs.length === 0 && !isLoading && (
        <div className="empty">
          <h2>You haven't saved any jobs yet</h2>
          <Link className="btn" to="/">
            Browse jobs
          </Link>
        </div>
      )}
    </>
  );
};

export default SavedJobs;
