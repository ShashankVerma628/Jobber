import { Outlet } from "react-router-dom";
import { DashboardNav } from "../components";
import { candidateNavLinks } from "../assets/NavLinks";

const CandidateSharedLayout = () => (
  <div className="page">
    <DashboardNav navlinks={candidateNavLinks} />
    <Outlet />
  </div>
);

export default CandidateSharedLayout;
