import { Link } from "react-router-dom";
import { useAppContext } from "../context/appContext";
import { cleanList, postedOn } from "../utils/format";
import JobFacts from "./JobFacts";

const JobHeadline = ({ job }) => {
  const { user, deleteJob } = useAppContext();
  const isOwner = user?.userRole === "client" && user._id === job.createdBy;

  const handleDelete = () => {
    if (window.confirm(`Delete "${job.position}"? This can't be undone.`)) {
      deleteJob(job._id);
    }
  };

  return (
    <li className="job-row">
      <div className="job-row-main">
        <h2>
          <Link to={`/jobs/${job._id}`}>{job.position}</Link>
        </h2>
        <p className="company">{job.company}</p>
        <JobFacts job={job} />
        <p className="job-skills">{cleanList(job.skills).join(", ")}</p>
      </div>
      <div className="job-row-side">
        <p className="salary">{job.salary}</p>
        <p className="posted">Posted {postedOn(job.createdAt)}</p>
        {isOwner && (
          <div className="job-row-actions">
            <Link to={`/client/dashboard/edit-job/${job._id}`}>Edit</Link>
            <button type="button" onClick={handleDelete}>
              Delete
            </button>
          </div>
        )}
      </div>
    </li>
  );
};

export default JobHeadline;
