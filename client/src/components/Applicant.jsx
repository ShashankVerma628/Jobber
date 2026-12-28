import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAppContext } from "../context/appContext";

const Applicant = ({ applicantId, jobId, showButton }) => {
  const { isLoading, getApplicant, acceptCandidate, rejectCandidate } = useAppContext();
  const [applicant, setApplicant] = useState(undefined);

  useEffect(() => {
    let current = true;
    getApplicant(applicantId).then((details) => current && setApplicant(details));
    return () => {
      current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [applicantId]);

  if (applicant === undefined) return <li className="applicant muted">Loading applicant…</li>;
  if (applicant === null) return <li className="applicant muted">This applicant's details could not be loaded.</li>;

  return (
    <li className="applicant">
      <div>
        <Link to={`/profile/${applicantId}`}>{applicant.name}</Link>
        <p className="muted">{applicant.title}</p>
      </div>
      {showButton && (
        <div className="applicant-actions">
          <button
            type="button"
            className="btn"
            disabled={isLoading}
            onClick={() => acceptCandidate(jobId, applicantId)}
          >
            Accept
          </button>
          <button
            type="button"
            className="btn btn-plain"
            disabled={isLoading}
            onClick={() => rejectCandidate(jobId, applicantId)}
          >
            Reject
          </button>
        </div>
      )}
    </li>
  );
};

export default Applicant;
