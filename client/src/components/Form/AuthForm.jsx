import FormInput from "./FormInput";
import FormButton from "./FormButton";

import { useAppContext } from "../../context/appContext";

const AuthForm = ({ handleSubmit, signUp }) => {
  const { authFormData, setAuthFormData } = useAppContext();

  const handleInputChange = (e) => {
    setAuthFormData({ ...authFormData, [e.target.name]: e.target.value });
  };
  return (
      <form className="form" onSubmit={handleSubmit}>
        {signUp && (
          <div className="form-row">
            <FormInput
              labelText="First name"
              name="firstName"
              onInputChange={handleInputChange}
              value={authFormData?.firstName}
            />
            <FormInput
              labelText="Last name"
              name="lastName"
              onInputChange={handleInputChange}
              value={authFormData?.lastName}
            />
          </div>
        )}
        <FormInput
          labelText="Email"
          name="email"
          type="email"
          onInputChange={handleInputChange}
          value={authFormData?.email}
        />
        <FormInput
          type="password"
          labelText="Password"
          name="password"
          onInputChange={handleInputChange}
          value={authFormData?.password}
        />
        <FormButton type="submit" text={signUp ? "Create account" : "Log in"} />
      </form>
  );
};

export default AuthForm;
