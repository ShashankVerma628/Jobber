import { useNavigate } from "react-router-dom";
import { FaBookmark, FaRegBookmark } from "react-icons/fa";
import { useAppContext } from "../context/appContext";
import { cleanList, postedOn } from "../utils/format";
import Applicant from "./Applicant";
import ClientDetails from "./ClientDetails";
import JobFacts from "./JobFacts";

const JobDetails = ({ job }) => {
  const { user, isLoading, applyForJob, saveJob } = useAppContext();
  const navigate = useNavigate();

  const isClient = user?.userRole === "client";
  const isOwner = isClient && user._id === job.createdBy;
  const isSaved = job.likes?.includes(user?._id);
  const isAccepted = job.acceptedCandidates?.includes(user?._id);
  const isApplied = isAccepted || job.applicants?.includes(user?._id);

  // Some older posts were saved with "\n" typed out as text
  const description = job.jobDescription.split("\\n").join("\n");

  const asCandidate = (action) => () => {
    if (user) action(job._id);
    else navigate("/login");
  };

  let applyText = "Apply for this job";
  if (isAccepted) applyText = "You were accepted";
  else if (isApplied) applyText = "Application sent";

  return (
    <div className="job-details">
      <article>
        <h1>{job.position}</h1>
        <p className="company">{job.company}</p>
        <JobFacts job={job} />

        <h2>About the job</h2>
        <p className="job-description">{description}</p>

        <h2>Skills</h2>
        <ul className="skills">
          {cleanList(job.skills).map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>

        {isOwner && (
          <>
            <h2>Applicants</h2>
            {job.applicants.length === 0 && <p className="muted">No one is waiting for a reply.</p>}
            <ul className="applicants">
              {job.applicants.map((id) => (
                <Applicant key={id} applicantId={id} jobId={job._id} showButton />
              ))}
            </ul>

            <h2>Accepted</h2>
            {job.acceptedCandidates.length === 0 && <p className="muted">You haven't accepted anyone yet.</p>}
            <ul className="applicants">
              {job.acceptedCandidates.map((id) => (
                <Applicant key={id} applicantId={id} jobId={job._id} />
              ))}
            </ul>
          </>
        )}
      </article>

      <aside>
        <p className="salary">{job.salary}</p>
        <p className="posted">Posted {postedOn(job.createdAt)}</p>
        {!isClient && (
          <div className="job-actions">
            <button
              type="button"
              className="btn"
              disabled={isApplied || isLoading}
              onClick={asCandidate(applyForJob)}
            >
              {applyText}
            </button>
            <button
              type="button"
              className="btn btn-plain"
              aria-pressed={Boolean(isSaved)}
              disabled={isLoading}
              onClick={asCandidate(saveJob)}
            >
              {isSaved ? <FaBookmark aria-hidden="true" /> : <FaRegBookmark aria-hidden="true" />}
              {isSaved ? "Saved" : "Save"}
            </button>
          </div>
        )}
        <ClientDetails />
      </aside>
    </div>
  );
};

export default JobDetails;
