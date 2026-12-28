import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useAppContext } from "../../context/appContext";
import Loader from "../Layout/Loader";
import JobsList from "../JobsList";

const AllJobs = () => {
  const { isLoading, getJobs, clientJobs } = useAppContext();

  useEffect(() => {
    getJobs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <h1>Your jobs</h1>
      {clientJobs.length > 0 && <JobsList jobs={clientJobs} />}
      {clientJobs.length === 0 && isLoading && <Loader text="Loading jobs…" />}
      {clientJobs.length === 0 && !isLoading && (
        <div className="empty">
          <h2>You haven't posted a job yet</h2>
          <Link className="btn" to="/client/dashboard/add-job">
            Post a job
          </Link>
        </div>
      )}
    </>
  );
};

export default AllJobs;
