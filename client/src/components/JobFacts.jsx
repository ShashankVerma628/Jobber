import { FaBriefcase, FaMapMarkerAlt } from "react-icons/fa";
import { jobTypeLabel } from "../utils/format";

const JobFacts = ({ job }) => (
  <ul className="job-facts">
    <li>
      <FaMapMarkerAlt aria-hidden="true" />
      {job.jobLocation}
    </li>
    <li>
      <FaBriefcase aria-hidden="true" />
      {jobTypeLabel(job.jobType)}
    </li>
  </ul>
);

export default JobFacts;
