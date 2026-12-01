import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiArrowRight, FiFileText, FiList, FiMic, FiUploadCloud, FiX } from "react-icons/fi";
import API from "../api/axios";
import Navbar from "../components/Navbar";

const roles = ["Frontend Developer", "Backend Developer", "Full Stack Developer", "HR Interview", "DSA"];
const maxResumeSize = 10 * 1024 * 1024;

export default function PracticeSetup({ resumeBased = false }) {
  const navigate = useNavigate();
  const fileInput = useRef(null);
  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [role, setRole] = useState(roles[0]);
  const [customRole, setCustomRole] = useState("");
  const [difficulty, setDifficulty] = useState("Medium");
  const [questionCount, setQuestionCount] = useState(resumeBased ? 5 : 10);
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState("");
  const title = resumeBased ? "Resume Interview" : "Mock Test";

  function selectFile(selected) {
    if (!selected) return;
    setError("");
    if (!/\.(pdf|docx)$/i.test(selected.name) || selected.size === 0 || selected.size > maxResumeSize) {
      setFile(null);
      setError("Choose a non-empty PDF or DOCX file up to 10 MB.");
      return;
    }
    setFile(selected);
  }

  async function startSession(event) {
    event.preventDefault();
    if (starting) return;
    const targetRole = role === "custom" ? customRole.trim() : role;
    if (resumeBased ? !file : !targetRole) {
      setError(resumeBased ? "Upload your resume to continue." : "Enter the role you want to practice.");
      return;
    }

    setError("");
    setStarting(true);
    try {
      let response;
      if (resumeBased) {
        const form = new FormData();
        form.append("resume", file);
        form.append("questionCount", questionCount);
        form.append("mode", "open-ended");
        response = await API.post("/interview/start-resume", form);
      } else {
        response = await API.post("/interview/start", { role: targetRole, difficulty, questionCount, mode: "mcq" });
      }
      navigate(`/interview/${response.data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Could not start your session. Please try again.");
    } finally {
      setStarting(false);
    }
  }

  return (
    <div className="iq-shell">
      <Navbar />
      <main className="iq-main">
        <Link to="/dashboard" className="iq-back"><FiArrowLeft /> Overview</Link>
        <header className="iq-page-title">
          <h1>{title}</h1>
          <p>{resumeBased ? "Practice open-ended questions based on your own experience." : "Build a multiple-choice test around the role you’re preparing for."}</p>
        </header>
        <div className="iq-setup">
          <form className="iq-card iq-form" onSubmit={startSession} aria-busy={starting}>
            <fieldset disabled={starting}>
              {resumeBased ? (
                <>
                  <legend>Upload your resume</legend>
                  <input ref={fileInput} type="file" accept=".pdf,.docx" hidden onChange={(event) => {
                    selectFile(event.target.files[0]);
                    event.target.value = "";
                  }} />
                  <div className={`iq-drop ${dragging ? "iq-dragging" : ""}`}
                    onDragOver={(event) => { event.preventDefault(); if (!starting) setDragging(true); }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={(event) => {
                      event.preventDefault();
                      setDragging(false);
                      if (!starting) selectFile(event.dataTransfer.files[0]);
                    }}>
                    {file ? <FiFileText /> : <FiUploadCloud />}
                    <strong>{file?.name || "Drag and drop your resume here"}</strong>
                    <p>{file ? `${(file.size / 1024).toFixed(1)} KB` : "PDF or DOCX · Up to 10 MB"}</p>
                    <div className="iq-file-actions">
                      <button type="button" className="iq-secondary" onClick={() => fileInput.current.click()}>{file ? "Replace file" : "Browse files"}</button>
                      {file && <button type="button" className="iq-icon-button" aria-label="Remove resume" onClick={() => { setFile(null); setError(""); }}><FiX /></button>}
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <legend>Configure your test</legend>
                  <label>Target role<select value={role} onChange={(event) => setRole(event.target.value)}>
                    {roles.map((option) => <option key={option}>{option}</option>)}
                    <option value="custom">Custom role</option>
                  </select></label>
                  {role === "custom" && <label>Custom role<input required value={customRole} onChange={(event) => setCustomRole(event.target.value)} placeholder="e.g. Java Backend Developer" /></label>}
                  <label>Difficulty<select value={difficulty} onChange={(event) => setDifficulty(event.target.value)}>
                    {["Easy", "Medium", "Hard"].map((option) => <option key={option}>{option}</option>)}
                  </select></label>
                </>
              )}
              <label>Number of questions<select value={questionCount} onChange={(event) => setQuestionCount(Number(event.target.value))}>
                {[5, 10, 15].map((count) => <option key={count} value={count}>{count} questions</option>)}
              </select></label>
            </fieldset>
            {error && <p className="iq-error" role="alert">{error}</p>}
            <button type="submit" className="iq-primary" disabled={starting}>
              {starting ? "Preparing questions…" : `Start ${title.toLowerCase()}`}{!starting && <FiArrowRight />}
            </button>
          </form>
          <aside className="iq-card iq-details">
            <span className="iq-tile">{resumeBased ? <FiMic /> : <FiList />}</span>
            <h2>What to expect</h2>
            <ul>
              {resumeBased ? <>
                <li>Questions about the skills and projects on your resume.</li>
                <li>Allow microphone access to answer aloud.</li>
                <li>Review feedback after the session.</li>
              </> : <>
                <li>Four answer options per question.</li>
                <li>Questions matched to your role and difficulty.</li>
                <li>Review your score and feedback after the test.</li>
              </>}
            </ul>
          </aside>
        </div>
      </main>
    </div>
  );
}
