import { createElement, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiBarChart2, FiCheckCircle, FiClock, FiList, FiMic, FiTarget, FiTrash2 } from "react-icons/fi";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";

const practiceOptions = [
  { path: "/mock-test", title: "Mock Test", description: "Choose a role and difficulty, answer multiple-choice questions and review your score.", action: "Set up mock test", icon: FiList },
  { path: "/resume-interview", title: "Resume Interview", description: "Upload your resume and practice answering questions about your skills and projects.", action: "Set up resume interview", icon: FiMic },
];

export default function Dashboard() {
  const { user } = useAuth();
  const [interviews, setInterviews] = useState(null);
  const [loadError, setLoadError] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    let active = true;
    API.get("/interview/all")
      .then(({ data }) => { if (active) setInterviews(data); })
      .catch(() => { if (active) setLoadError(true); });
    return () => { active = false; };
  }, []);

  async function deleteInterview(id) {
    if (!window.confirm("Delete this interview record?")) return;
    setDeleteError("");
    setDeleting(id);
    try {
      await API.delete(`/interview/${id}`);
      setInterviews((current) => current.filter((item) => item._id !== id));
    } catch {
      setDeleteError("Could not delete this interview. Please try again.");
    } finally {
      setDeleting(null);
    }
  }

  const scores = interviews?.filter((item) => item.status === "completed").map((item) => item.totalScore ?? 0) ?? [];
  const metrics = [
    ["Completed sessions", scores.length, FiCheckCircle],
    ["Average score", scores.length ? `${(scores.reduce((sum, score) => sum + score, 0) / scores.length).toFixed(1)} / 10` : "—", FiBarChart2],
    ["Best score", scores.length ? `${Math.max(...scores)} / 10` : "—", FiTarget],
  ];
  const firstName = user?.name?.trim().split(/\s+/)[0];

  return (
    <div className="iq-shell">
      <Navbar />
      <main className="iq-main">
        <section className="iq-hero">
          <h1>{firstName ? `Welcome, ${firstName}` : "Interview practice"}</h1>
          <p>Start a practice session or pick up where you left off.</p>
          <div className="iq-metrics">
            {metrics.map(([label, value, Icon]) => (
              <div key={label}>{createElement(Icon)}<span>{label}<strong>{interviews ? value : "—"}</strong></span></div>
            ))}
          </div>
        </section>
        <section aria-labelledby="practice-heading">
          <h2 id="practice-heading">Choose your practice</h2>
          <div className="iq-grid">
            {practiceOptions.map(({ path, title, description, action, icon: Icon }) => (
              <Link key={path} to={path} className="iq-card iq-practice">
                <span className="iq-tile">{createElement(Icon)}</span>
                <h3>{title}</h3><p>{description}</p>
                <span className="iq-cta">{action}<FiArrowRight /></span>
              </Link>
            ))}
          </div>
        </section>
        <section aria-labelledby="history-heading">
          <h2 id="history-heading">Interview history</h2>
          <div className="iq-card iq-history">
            {deleteError && <p className="iq-error" role="alert">{deleteError}</p>}
            {loadError && <p role="alert">Could not load interview history.</p>}
            {!loadError && !interviews && <p role="status">Loading interview history…</p>}
            {interviews?.length === 0 && <p className="iq-empty"><FiClock /> Your practice sessions will appear here.</p>}
            {interviews?.map((item) => {
              const completed = item.status === "completed";
              return (
                <article key={item._id} className="iq-history-row">
                  <div><h3>{item.role}</h3><p>{item.isResumeBased ? "Resume Interview" : item.difficulty} · {new Date(item.createdAt).toLocaleDateString()}</p></div>
                  <span className="iq-history-score">{completed ? `${item.totalScore ?? 0} / 10` : "In progress"}</span>
                  <Link className="iq-cta" to={`/${completed ? "report" : "interview"}/${item._id}`}>{completed ? "View report" : "Continue"} <FiArrowRight /></Link>
                  <button type="button" className="iq-icon-button" aria-label={`Delete ${item.role} session`} disabled={deleting !== null} onClick={() => deleteInterview(item._id)}><FiTrash2 /></button>
                </article>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
