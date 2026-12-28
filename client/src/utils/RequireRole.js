import { Navigate } from "react-router-dom";
import { useAppContext } from "../context/appContext";

const loginPaths = { candidate: "/login", client: "/client/login" };

const RequireRole = ({ role, children }) => {
  const { user, token } = useAppContext();

  if (!user || !token || user.userRole !== role) {
    return <Navigate to={loginPaths[role]} replace />;
  }

  return children;
};

export default RequireRole;
