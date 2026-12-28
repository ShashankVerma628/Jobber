import JobHeadline from "./JobHeadline";

const JobsList = ({ jobs }) => (
  <ul className="jobs-list">
    {jobs.map((job) => (
      <JobHeadline key={job._id} job={job} />
    ))}
  </ul>
);

export default JobsList;
