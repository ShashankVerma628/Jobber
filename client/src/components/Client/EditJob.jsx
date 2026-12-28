import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AddJobForm from "../Form/AddJobForm";
import Loader from "../Layout/Loader";
import { useAppContext } from "../../context/appContext";
import { cleanList } from "../../utils/format";

const EditJob = () => {
  const { isLoading, jobFormData, setJobFormData, displayAlert, editJob, singleJob, getSingleJob } = useAppContext();
  const { jobId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    getSingleJob(jobId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jobId]);

  useEffect(() => {
    if (singleJob?._id === jobId) setJobFormData(singleJob);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [singleJob, jobId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { position, jobDescription, jobType, jobLocation, salary } = jobFormData;
    const skills = cleanList(jobFormData.skills);

    if (!position || !jobDescription || skills.length === 0 || !jobType || !jobLocation || !salary) {
      displayAlert();
      return;
    }

    const saved = await editJob(jobId, { position, jobDescription, skills, jobType, jobLocation, salary });
    if (saved) navigate("/client/dashboard/all-jobs");
  };

  const ready = jobFormData._id === jobId;

  return (
    <div className="narrow">
      <h1>Edit job</h1>
      {ready && <AddJobForm isEditJob handleSubmit={handleSubmit} />}
      {!ready && isLoading && <Loader text="Loading job…" />}
      {!ready && !isLoading && <p className="muted">We couldn't load this job. Go back to your jobs and try again.</p>}
    </div>
  );
};

export default EditJob;
