import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useAppContext } from "../context/appContext";
import { JobDetails, Loader } from "../components";

const JobDetailsPage = () => {
  const { isLoading, singleJob, getSingleJob, getClientDetails } = useAppContext();
  const { jobId } = useParams();
  const [requested, setRequested] = useState(false);

  const job = singleJob?._id === jobId ? singleJob : null;
  const clientId = job?.createdBy;

  useEffect(() => {
    getSingleJob(jobId);
    setRequested(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jobId]);

  useEffect(() => {
    if (clientId) getClientDetails(clientId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clientId]);

  return (
    <div className="page">
      <Link to="/" className="back-link">
        All jobs
      </Link>
      {job && <JobDetails job={job} />}
      {!job && (isLoading || !requested) && <Loader text="Loading job…" />}
      {!job && !isLoading && requested && (
        <div className="empty">
          <h1>We couldn't open this job</h1>
          <p>It may have been removed. The other open jobs are still listed.</p>
        </div>
      )}
    </div>
  );
};

export default JobDetailsPage;
