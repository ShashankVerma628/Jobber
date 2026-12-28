import { NavLink } from "react-router-dom";

const DashboardNav = ({ navlinks }) => (
  <nav className="dashboard-nav" aria-label="Dashboard">
    {navlinks.map(({ id, text, path, end }) => (
      <NavLink key={id} to={path} end={end}>
        {text}
      </NavLink>
    ))}
  </nav>
);

export default DashboardNav;
