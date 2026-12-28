import { Navigate, NavLink } from "react-router-dom";
import { AuthForm } from "../components";
import { useState } from "react";
import { useAppContext } from "../context/appContext";

const LoginPage = () => {
  const [signUp, setSignup] = useState(false);

  const {
    displayAlert,
    registerCandidate,
    user,
    authFormData,
    loginCandidate,
  } = useAppContext();

  const handleSubmit = (e) => {
    e.preventDefault();

    const { firstName, lastName, email, password } = authFormData;

    if (signUp) {
      if (!firstName || !lastName || !email || !password) {
        displayAlert();
      } else {
        const name = `${firstName} ${lastName}`;

        const newCandidate = {
          name,
          email,
          password,
        };

        registerCandidate(newCandidate);
      }
    } else {
      if (!email || !password) {
        displayAlert();
      } else {
        const candidate = {
          email,
          password,
        };

        loginCandidate(candidate);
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
      <AuthForm handleSubmit={handleSubmit} signUp={signUp} />
      <p className="auth-switch">
        {signUp ? "Already have an account?" : "New to Jobber?"}{" "}
        <button type="button" onClick={() => setSignup((prev) => !prev)}>
          {signUp ? "Log in" : "Create an account"}
        </button>
      </p>
    </div>
  );
};

export default LoginPage;
