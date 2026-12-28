import FormInput from "./FormInput";
import FormButton from "./FormButton";
import FormSelect from "./FormSelect";
import { options } from "../../assets/options";
import { useAppContext } from "../../context/appContext";

const AddJobForm = ({ handleSubmit, isEditJob }) => {
  const { jobFormData, setJobFormData } = useAppContext();

  const handleInputChange = (e) => {
    setJobFormData({ ...jobFormData, [e.target.name]: e.target.value });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <FormInput
        labelText="Job title"
        name="position"
        onInputChange={handleInputChange}
        value={jobFormData.position}
      />
      <div className="form-row">
        <FormInput
          labelText="Location"
          name="jobLocation"
          placeholderText="Bengaluru, India"
          onInputChange={handleInputChange}
          value={jobFormData.jobLocation}
        />
        <FormSelect
          label="Job type"
          name="jobType"
          options={options}
          onChange={handleInputChange}
          value={jobFormData.jobType}
        />
      </div>
      <FormInput
        labelText="Salary"
        name="salary"
        placeholderText={isEditJob ? undefined : "9-12"}
        hint={isEditJob ? undefined : "In lakh rupees per year"}
        onInputChange={handleInputChange}
        value={jobFormData.salary}
      />
      <FormInput
        labelText="Skills"
        name="skills"
        placeholderText="React, CSS, Node"
        hint="Put a comma between skills"
        onInputChange={(e) => setJobFormData({ ...jobFormData, skills: e.target.value.split(",") })}
        value={jobFormData.skills}
      />
      <div className="field">
        <label htmlFor="jobDescription">About the job</label>
        <textarea
          id="jobDescription"
          name="jobDescription"
          rows="9"
          onChange={handleInputChange}
          value={jobFormData.jobDescription}
        />
      </div>
      <FormButton type="submit" text={isEditJob ? "Save changes" : "Post job"} />
    </form>
  );
};

export default AddJobForm;
