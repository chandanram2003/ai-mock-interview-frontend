import { Link } from "react-router-dom";
import { FiActivity, FiArrowRight, FiList, FiMic } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="iq-shell">
      {user ? <Navbar /> : (
        <header className="iq-header">
          <div className="iq-nav">
            <Link to="/" className="iq-brand"><span><FiActivity /></span> InterviewIQ</Link>
            <div className="iq-account">
              <Link to="/login" className="iq-cta">Sign in</Link>
              <Link to="/signup" className="iq-primary">Create account</Link>
            </div>
          </div>
        </header>
      )}
      <main className="iq-main">
        <section className="iq-hero">
          <h1>Practice for your next interview</h1>
          <p>Take a role-based mock test or answer questions about your own projects and experience.</p>
          <Link to={user ? "/dashboard" : "/signup"} className="iq-primary">
            {user ? "Open dashboard" : "Get started"} <FiArrowRight />
          </Link>
        </section>
        <section aria-labelledby="formats">
          <h2 id="formats">Practice formats</h2>
          <div className="iq-grid">
            <Link to={user ? "/mock-test" : "/login"} className="iq-card iq-practice">
              <span className="iq-tile"><FiList /></span><h3>Mock Test</h3>
              <p>Choose a role and difficulty, then answer multiple-choice questions and review your score.</p>
              <span className="iq-cta">Set up mock test <FiArrowRight /></span>
            </Link>
            <Link to={user ? "/resume-interview" : "/login"} className="iq-card iq-practice">
              <span className="iq-tile"><FiMic /></span><h3>Resume Interview</h3>
              <p>Upload a resume to practice open-ended questions. Answer aloud using your microphone.</p>
              <span className="iq-cta">Set up resume interview <FiArrowRight /></span>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
