import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useAppContext } from "../../context/appContext";
import Loader from "../Layout/Loader";
import Stats from "../Stats";

const ClientStats = () => {
  const { isLoading, getJobs, clientJobs, clientJobsCount, totalApplicantsCount, totalAcceptedApplicantsCount } =
    useAppContext();

  useEffect(() => {
    getJobs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isLoading && clientJobs.length === 0) return <Loader />;

  return (
    <>
      <h1>Overview</h1>
      <dl className="stats">
        <Stats text="Jobs posted" value={clientJobsCount} />
        <Stats text="Waiting for a reply" value={totalApplicantsCount} />
        <Stats text="Accepted" value={totalAcceptedApplicantsCount} />
      </dl>

      {clientJobs.length === 0 ? (
        <div className="empty">
          <h2>You haven't posted a job yet</h2>
          <Link className="btn" to="/client/dashboard/add-job">
            Post a job
          </Link>
        </div>
      ) : (
        <table className="jobs-table">
          <thead>
            <tr>
              <th scope="col">Job</th>
              <th scope="col">Waiting</th>
              <th scope="col">Accepted</th>
            </tr>
          </thead>
          <tbody>
            {clientJobs.map((job) => (
              <tr key={job._id}>
                <td>
                  <Link to={`/jobs/${job._id}`}>{job.position}</Link>
                </td>
                <td>{job.applicants.length}</td>
                <td>{job.acceptedCandidates.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
};

export default ClientStats;
