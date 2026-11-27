import { useEffect, useMemo, useState } from "react";
import "./styles.css";
import roadmap from "./roadmap.json";

const STORAGE_KEY = "dsa-45-day-progress-v1";
function loadProgress() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); }
  catch { return {}; }
}
export default function App() {
  const [progress, setProgress] = useState(loadProgress);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [expanded, setExpanded] = useState([1]);
  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); }, [progress]);

  const allQuestions = roadmap.flatMap(d => d.questions.map(q => ({...q, day:d.day, topic:d.topic})));
  const total = allQuestions.length;
  const completed = allQuestions.filter(q => progress[q.id]).length;
  const percent = Math.round(completed / total * 100);
  const filteredDays = useMemo(() => roadmap.map(day => ({
    ...day,
    questions: day.questions.filter(q => {
      const matchSearch = `${q.title} ${day.topic} day ${day.day}`.toLowerCase().includes(search.toLowerCase());
      const matchFilter = filter === "all" || (filter === "done" ? !!progress[q.id] : !progress[q.id]);
      return matchSearch && matchFilter;
    })
  })).filter(d => d.questions.length), [search, filter, progress]);

  function toggle(id) {
    setProgress(prev => ({...prev, [id]: !prev[id]}));
  }
  function toggleDay(day) {
    setExpanded(prev => prev.includes(day) ? prev.filter(x => x !== day) : [...prev, day]);
  }
  function markDay(day) {
    const ids = day.questions.map(q => q.id);
    const allDone = ids.every(id => progress[id]);
    setProgress(prev => {
      const next = {...prev};
      ids.forEach(id => { next[id] = !allDone; });
      return next;
    });
  }
  function reset() {
    if (window.confirm("Reset all 135 question checkboxes? This cannot be undone.")) setProgress({});
  }
  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#"><span className="brand-mark">DS</span><span>DSA<span className="brand-light">TRACK</span></span></a>
      <span className="top-pill"><span className="status-dot"/> 45 DAY CHALLENGE</span>
    </header>
    <main>
      <section className="hero">
        <div className="eyebrow">YOUR INTERVIEW PREP, ORGANIZED</div>
        <h1>Build your DSA<br/><span>problem-solving muscle.</span></h1>
        <p className="hero-copy">135 carefully organized practice problems. One focused day at a time.</p>
        <div className="hero-meta"><span>45 days</span><i/> <span>3 questions / day</span><i/> <span>Medium-focused</span></div>
      </section>
      <section className="stats-grid">
        <div className="stat-card progress-card">
          <div className="stat-label">OVERALL PROGRESS</div>
          <div className="progress-row"><strong>{percent}%</strong><span>{completed} of {total} solved</span></div>
          <div className="progress-track"><div className="progress-fill" style={{width:`${percent}%`}}/></div>
          <div className="progress-foot"><span>Keep your streak going</span><span>{total-completed} remaining</span></div>
        </div>
        <div className="stat-card">
          <div className="stat-label">DAYS COMPLETED</div>
          <div className="stat-number">{roadmap.filter(d=>d.questions.every(q=>progress[q.id])).length}<span> / 45</span></div>
          <div className="stat-caption">Every day is a step forward.</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">QUESTIONS DONE</div>
          <div className="stat-number">{completed}<span> / 135</span></div>
          <div className="stat-caption">Practice. Review. Repeat.</div>
        </div>
      </section>
      <section className="practice-section">
        <div className="section-heading">
          <div><div className="eyebrow">THE ROADMAP</div><h2>Your daily practice</h2></div>
          <button className="reset-btn" onClick={reset}>Reset progress ↺</button>
        </div>
        <div className="toolbar">
          <div className="search-wrap"><span className="search-icon">⌕</span><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search questions or topics..." aria-label="Search questions"/></div>
          <div className="filter-tabs">
            {["all","todo","done"].map(f=><button key={f} className={filter===f?"active":""} onClick={()=>setFilter(f)}>{f==="all"?"All":f==="todo"?"To do":"Solved"}</button>)}
          </div>
        </div>
        <div className="day-list">
          {filteredDays.map(day => {
            const done = day.questions.filter(q=>progress[q.id]).length;
            const isOpen = expanded.includes(day.day) || search.length>0 || filter!=="all";
            return <article className={`day-card ${isOpen?"open":""}`} key={day.day}>
              <button className="day-header" onClick={()=>toggleDay(day.day)} aria-expanded={isOpen}>
                <div className="day-number">{String(day.day).padStart(2,"0")}</div>
                <div className="day-info"><h3>Day {day.day} <span>{day.topic}</span></h3><div className="day-progress-line"><div className="mini-track"><div style={{width:`${done/3*100}%`}}/></div><small>{done}/3 complete</small></div></div>
                <div className="day-header-actions"><button className="complete-day" onClick={e=>{e.stopPropagation();markDay(day)}}>{day.questions.every(q=>progress[q.id])?"Uncheck day":"Complete day"}</button><span className="chevron">{isOpen?"−":"+"}</span></div>
              </button>
              {isOpen && <div className="question-list">{day.questions.map((q,idx)=><div className={`question-row ${progress[q.id]?"is-done":""}`} key={q.id}>
                <label className="check-label"><input type="checkbox" checked={!!progress[q.id]} onChange={()=>toggle(q.id)} aria-label={`Mark ${q.title} solved`}/><span className="custom-check"/></label>
                <span className="question-index">{String(idx+1).padStart(2,"0")}</span>
                <a className="question-title" href={q.url} target="_blank" rel="noreferrer">{q.title}<span className="external">↗</span></a>
                <span className="difficulty">MEDIUM</span>
              </div>)}</div>}
            </article>
          })}
          {filteredDays.length===0 && <div className="empty-state"><div>⌕</div><h3>No questions found</h3><p>Try another search or filter.</p></div>}
        </div>
      </section>
      <footer><div className="footer-brand">DSA<span>TRACK</span></div><p>Your consistency is your competitive advantage.</p><a href="https://leetcode.com/problemset/" target="_blank" rel="noreferrer">Practice on LeetCode ↗</a></footer>
    </main>
  </div>;
}
