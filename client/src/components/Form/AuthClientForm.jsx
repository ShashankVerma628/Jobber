import FormInput from "./FormInput";
import FormButton from "./FormButton";

import { useAppContext } from "../../context/appContext";

const AuthClientForm = ({ handleSubmit, signUp }) => {
  const { authClientFormData, setAuthClientFormData } = useAppContext();

  const handleInputChange = (e) => {
    setAuthClientFormData({
      ...authClientFormData,
      [e.target.name]: e.target.value,
    });
  };
  return (
      <form className="form" onSubmit={handleSubmit}>
        {signUp && (
          <div className="form-row">
            <FormInput
              labelText="First name"
              name="firstName"
              onInputChange={handleInputChange}
              value={authClientFormData?.firstName}
            />
            <FormInput
              labelText="Last name"
              name="lastName"
              onInputChange={handleInputChange}
              value={authClientFormData?.lastName}
            />
          </div>
        )}
        <FormInput
          labelText="Email"
          name="email"
          type="email"
          onInputChange={handleInputChange}
          value={authClientFormData?.email}
        />
        <FormInput
          type="password"
          labelText="Password"
          name="password"
          onInputChange={handleInputChange}
          value={authClientFormData?.password}
        />
        {signUp && (
          <FormInput
            labelText="Company name"
            name="company"
            type="text"
            onInputChange={handleInputChange}
            value={authClientFormData?.company}
          />
        )}
        <FormButton type="submit" text={signUp ? "Create account" : "Log in"} />
      </form>
  );
};

export default AuthClientForm;
