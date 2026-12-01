import { createElement } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiActivity, FiGrid, FiList, FiMic, FiLogOut } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import ThemeSelector from "./ThemeSelector";

const pages = [
  ["/dashboard", "Overview", FiGrid],
  ["/mock-test", "Mock Test", FiList],
  ["/resume-interview", "Resume Interview", FiMic],
];

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="iq-header">
      <div className="iq-nav">
        <Link to="/" className="iq-brand"><span><FiActivity /></span> InterviewIQ</Link>
        <nav className="iq-links" aria-label="Practice navigation">
          {pages.map(([path, label, Icon]) => (
            <NavLink key={path} to={path}>{createElement(Icon)}{label}</NavLink>
          ))}
        </nav>
        <div className="iq-account">
          <ThemeSelector compact />
          <span className="iq-initial" title={user?.name}>{user?.name?.trim().charAt(0).toUpperCase() || "U"}</span>
          <button type="button" className="iq-icon-button" onClick={logout} aria-label="Log out"><FiLogOut /></button>
        </div>
      </div>
    </header>
  );
}
