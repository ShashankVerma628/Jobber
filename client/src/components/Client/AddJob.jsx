import { useEffect } from "react";
import AddJobForm from "../Form/AddJobForm";
import { useAppContext } from "../../context/appContext";
import { cleanList } from "../../utils/format";

const AddJob = () => {
  const { jobFormData, displayAlert, addJob, clearJobForm } = useAppContext();

  useEffect(() => {
    // Leftovers from a job that was opened for editing
    if (jobFormData._id) clearJobForm();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const { position, jobDescription, jobType, jobLocation, salary } = jobFormData;
    const skills = cleanList(jobFormData.skills);

    if (!position || !jobDescription || skills.length === 0 || !jobType || !jobLocation || !salary) {
      displayAlert();
      return;
    }

    addJob({ position, jobDescription, skills, jobType, jobLocation, salary: `${salary} Lakh/Year INR` });
  };

  return (
    <div className="narrow">
      <h1>Post a job</h1>
      <AddJobForm handleSubmit={handleSubmit} />
    </div>
  );
};

export default AddJob;
