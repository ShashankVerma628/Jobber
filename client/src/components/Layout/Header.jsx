import { Link, NavLink } from "react-router-dom";
import { useAppContext } from "../../context/appContext";
import Logo from "./Logo";
import Profile from "./Profile";

const Header = () => {
  const { user } = useAppContext();
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Logo />
        <nav aria-label="Main">
          <NavLink to="/" end>
            Jobs
          </NavLink>
          <NavLink to="/why-jobber">Why Jobber</NavLink>
        </nav>
        {user ? (
          <Profile />
        ) : (
          <Link to="/login" className="btn">
            Log in
          </Link>
        )}
      </div>
    </header>
  );
};

export default Header;
