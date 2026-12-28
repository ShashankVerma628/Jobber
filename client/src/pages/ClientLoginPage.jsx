import { Navigate, NavLink } from "react-router-dom";
import { AuthClientForm } from "../components";
import { useState } from "react";
import { useAppContext } from "../context/appContext";

const ClientLoginPage = () => {
  const [signUp, setSignup] = useState(false);

  const {
    authClientFormData,
    user,
    displayAlert,
    registerClient,
    loginClient,
  } = useAppContext();

  const handleSubmit = (e) => {
    e.preventDefault();

    const { firstName, lastName, email, password, company } =
      authClientFormData;

    if (signUp) {
      if (!firstName || !lastName || !email || !password || !company) {
        displayAlert();
      } else {
        const name = `${firstName} ${lastName}`;

        const newClient = {
          name,
          email,
          password,
          company,
        };

        registerClient(newClient);
      }
    } else {
      if (!email || !password) {
        displayAlert();
      } else {
        const client = {
          email,
          password,
        };

        loginClient(client);
      }
    }
  };

  if (user) {
    const home = user.userRole === "client" ? "/client/dashboard" : "/dashboard";
    return <Navigate to={home} replace />;
  }

  return (
    <div className="page auth-page">
      <h1>{signUp ? "Create your account" : "Log in"}</h1>
      <div className="role-switch">
        <NavLink to="/login">I'm looking for a job</NavLink>
        <NavLink to="/client/login">I'm hiring</NavLink>
      </div>
      <AuthClientForm handleSubmit={handleSubmit} signUp={signUp} />
      <p className="auth-switch">
        {signUp ? "Already have an account?" : "New to Jobber?"}{" "}
        <button type="button" onClick={() => setSignup((prev) => !prev)}>
          {signUp ? "Log in" : "Create an account"}
        </button>
      </p>
    </div>
  );
};

export default ClientLoginPage;
