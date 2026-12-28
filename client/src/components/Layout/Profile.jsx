import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FaAngleDown } from "react-icons/fa";
import { useAppContext } from "../../context/appContext";

const Profile = () => {
  const { user, logoutUser } = useAppContext();
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const isClient = user?.userRole === "client";

  useEffect(() => {
    if (!open) return;
    const closeOutside = (e) => {
      if (!menuRef.current?.contains(e.target)) setOpen(false);
    };
    const closeOnEscape = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <div className="account" ref={menuRef}>
      <button
        type="button"
        className="account-button"
        aria-expanded={open}
        aria-label={`Account menu for ${user?.name}`}
        onClick={() => setOpen(!open)}
      >
        <span className="account-name">{user?.name}</span>
        <FaAngleDown aria-hidden="true" />
      </button>
      {open && (
        <div className="account-menu">
          <Link to={isClient ? "/client/dashboard" : "/dashboard"} onClick={() => setOpen(false)}>
            Dashboard
          </Link>
          {!isClient && (
            <Link to="/dashboard/profile" onClick={() => setOpen(false)}>
              Profile
            </Link>
          )}
          <button type="button" onClick={logoutUser}>
            Log out
          </button>
        </div>
      )}
    </div>
  );
};

export default Profile;
