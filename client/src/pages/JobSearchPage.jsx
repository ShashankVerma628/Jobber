import { useEffect, useState } from "react";
import { useAppContext } from "../context/appContext";
import { JobsList, Loader } from "../components";
import { options } from "../assets/options";

const JobSearchPage = () => {
  const { getAllJobs, isLoading, allJobs, showAlert, alertType } = useAppContext();
  const [search, setSearch] = useState("");
  const [jobType, setJobType] = useState("");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    getAllJobs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (showAlert && alertType === "danger") setFailed(true);
  }, [showAlert, alertType]);

  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  const jobs = allJobs.filter((job) => {
    const text = [job.position, job.company, job.jobLocation, ...job.skills].join(" ").toLowerCase();
    return (!jobType || job.jobType === jobType) && words.every((word) => text.includes(word));
  });

  const clearFilters = () => {
    setSearch("");
    setJobType("");
  };

  return (
    <>
      <section className="search-band">
        <div className="search-band-inner">
          <h1>Find your next job</h1>
          <form className="search" role="search" onSubmit={(e) => e.preventDefault()}>
            <label className="search-text">
              Job title, skill, company or city
              <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} />
            </label>
            <label>
              Job type
              <select value={jobType} onChange={(e) => setJobType(e.target.value)}>
                <option value="">Any type</option>
                {options.map(({ id, label, value }) => (
                  <option key={id} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          </form>
        </div>
      </section>

      <div className="page">
        {allJobs.length === 0 && isLoading && <Loader text="Loading jobs…" />}
        {allJobs.length === 0 && !isLoading && (
          <div className="empty">
            <h2>{failed ? "The jobs didn't load" : "No jobs are open right now"}</h2>
            {failed && (
              <button type="button" className="btn" onClick={getAllJobs}>
                Try again
              </button>
            )}
          </div>
        )}
        {allJobs.length > 0 && (
          <p className="results-count" role="status">
            {jobs.length === 1 ? "1 job" : `${jobs.length} jobs`}
          </p>
        )}
        {jobs.length > 0 && <JobsList jobs={jobs} />}
        {allJobs.length > 0 && jobs.length === 0 && (
          <div className="empty">
            <h2>No jobs match your search</h2>
            <button type="button" className="btn" onClick={clearFilters}>
              Show all jobs
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default JobSearchPage;
