import { Link } from "react-router-dom";
import FormInput from "../Form/FormInput";
import FormButton from "../Form/FormButton";
import { useAppContext } from "../../context/appContext";
import { cleanList } from "../../utils/format";

const CandidateProfile = () => {
  const { user, displayAlert, editCandidateProfile, candidateProfileData, setCandidateProfileData } = useAppContext();

  const field = (name, labelText, props) => (
    <FormInput
      name={name}
      labelText={labelText}
      value={candidateProfileData[name]}
      onInputChange={(e) => setCandidateProfileData({ ...candidateProfileData, [name]: e.target.value })}
      {...props}
    />
  );

  const listField = (name, labelText, props) =>
    field(name, labelText, {
      onInputChange: (e) => setCandidateProfileData({ ...candidateProfileData, [name]: e.target.value.split(",") }),
      ...props,
    });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!candidateProfileData.name || !candidateProfileData.title) {
      displayAlert();
      return;
    }
    editCandidateProfile(user._id, {
      ...candidateProfileData,
      skills: cleanList(candidateProfileData.skills),
      languages: cleanList(candidateProfileData.languages),
    });
  };

  return (
    <div className="narrow">
      <h1>Profile</h1>
      <p>
        This is what companies see when you apply. <Link to={`/profile/${user._id}`}>View your profile</Link>
      </p>
      <form className="form" onSubmit={handleSubmit}>
        <div className="form-row">
          {field("name", "Full name")}
          {field("title", "Job title")}
        </div>
        {field("email", "Email", { type: "email", disabled: true })}
        {listField("skills", "Skills", { hint: "Put a comma between skills" })}
        {listField("languages", "Languages", { hint: "Put a comma between languages" })}
        <div className="form-row">
          {field("address", "Address")}
          {field("contactNumber", "Phone number", { type: "tel" })}
        </div>
        {field("githubLink", "GitHub link")}
        {field("linkedinLink", "LinkedIn link")}
        {field("twitterLink", "Twitter link")}
        <FormButton type="submit" text="Save profile" />
      </form>
    </div>
  );
};

export default CandidateProfile;
