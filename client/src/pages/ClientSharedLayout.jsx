import { Outlet } from "react-router-dom";
import { DashboardNav } from "../components";
import { clientNavLinks } from "../assets/NavLinks";

const ClientSharedLayout = () => (
  <div className="page">
    <DashboardNav navlinks={clientNavLinks} />
    <Outlet />
  </div>
);

export default ClientSharedLayout;
