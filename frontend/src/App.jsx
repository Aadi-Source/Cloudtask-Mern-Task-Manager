import React from "react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Activity, AlertCircle, ArrowUpRight, Check, CheckCircle2, Circle, Clock3, Cloud, Filter, LayoutDashboard, ListTodo, Plus, RefreshCw, Search, SlidersHorizontal, Trash2, Pencil, CalendarDays } from "lucide-react";
import { taskApi } from "./services/api";
import TaskModal from "./components/TaskModal";

const statuses = ["All", "Pending", "In Progress", "Completed"];
const dateLabel = value => value ? new Date(value).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }) : "No due date";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");
  const [modalTask, setModalTask] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const loadTasks = useCallback(async () => {
    setLoading(true); setError("");
    try { const result = await taskApi.list({ search, status, priority }); setTasks(result.data); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }, [search, status, priority]);

  useEffect(() => { const timer = setTimeout(loadTasks, 250); return () => clearTimeout(timer); }, [loadTasks]);

  const stats = useMemo(() => ({
    total: tasks.length,
    completed: tasks.filter(t => t.status === "Completed").length,
    progress: tasks.filter(t => t.status === "In Progress").length,
    pending: tasks.filter(t => t.status === "Pending").length
  }), [tasks]);

  async function saveTask(data) {
    setSaving(true);
    try {
      if (modalTask) await taskApi.update(modalTask._id, data);
      else await taskApi.create(data);
      setModalOpen(false); setModalTask(null); await loadTasks();
    } finally { setSaving(false); }
  }

  async function deleteTask(task) {
    if (!window.confirm(`Delete "${task.title}"? This cannot be undone.`)) return;
    try { await taskApi.remove(task._id); await loadTasks(); }
    catch (err) { setError(err.message); }
  }

  async function cycleStatus(task) {
    const next = task.status === "Pending" ? "In Progress" : task.status === "In Progress" ? "Completed" : "Pending";
    try { await taskApi.update(task._id, { status: next }); await loadTasks(); }
    catch (err) { setError(err.message); }
  }

  const openCreate = () => { setModalTask(null); setModalOpen(true); };
  const openEdit = task => { setModalTask(task); setModalOpen(true); };

  return <div className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#"><span className="brand-mark"><Cloud size={21}/></span><span>cloudtask<span className="brand-dot">.</span></span></a>
      <div className="workspace-label">WORKSPACE</div>
      <div className="nav-item active"><LayoutDashboard size={18}/> Overview</div>
      <div className="nav-item"><ListTodo size={18}/> My tasks <span className="nav-count">{stats.total}</span></div>
      <div className="sidebar-bottom"><div className="profile-avatar">A</div><div className="profile-copy"><strong>My workspace</strong><span>Personal plan</span></div><span className="online-dot"/></div>
    </aside>

    <main className="main-content">
      <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <strong>Overview</strong></div><div className="topbar-right"><span className="live-indicator"><span/> All changes synced</span><div className="top-avatar">A</div></div></header>
      <section className="page-content">
        <div className="welcome-row"><div><div className="eyebrow">MONDAY MOTIVATION, EVERY DAY</div><h1>Your work, <span>in focus.</span></h1><p className="subtitle">A little progress each day adds up to big results.</p></div><button className="button button-primary" onClick={openCreate}><Plus size={17}/> New task</button></div>

        <section className="stats-grid">
          <Stat icon={<ListTodo/>} label="Total tasks" value={stats.total} tone="purple" note="Matching current filters"/>
          <Stat icon={<Clock3/>} label="In progress" value={stats.progress} tone="blue" note="Keep the momentum"/>
          <Stat icon={<CheckCircle2/>} label="Completed" value={stats.completed} tone="green" note="Nice work!"/>
          <Stat icon={<Circle/>} label="Pending" value={stats.pending} tone="orange" note="Ready when you are"/>
        </section>

        <section className="task-panel">
          <div className="panel-heading"><div><h2>Task overview</h2><p>Manage your priorities and keep moving forward.</p></div><button className="icon-button refresh-button" onClick={loadTasks} title="Refresh tasks"><RefreshCw size={17}/></button></div>
          <div className="toolbar"><div className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search tasks..." aria-label="Search tasks"/></div><div className="filter-controls"><div className="select-wrap"><Filter size={15}/><select value={priority} onChange={e => setPriority(e.target.value)} aria-label="Filter priority"><option value="All">All priorities</option><option>High</option><option>Medium</option><option>Low</option></select></div><div className="select-wrap"><SlidersHorizontal size={15}/><select value={status} onChange={e => setStatus(e.target.value)} aria-label="Filter status">{statuses.map(s => <option key={s}>{s}</option>)}</select></div></div></div>
          <div className="tabs">{statuses.map(s => <button key={s} onClick={() => setStatus(s)} className={`tab ${status === s ? "selected" : ""}`}>{s}{s === "All" && <span>{stats.total}</span>}</button>)}</div>
          {error && <div className="error-banner"><AlertCircle size={17}/><span>{error}</span><button onClick={loadTasks}>Retry</button></div>}
          {loading ? <div className="loading-state"><span className="spinner"/> Loading your tasks...</div> : tasks.length === 0 ? <div className="empty-state"><div className="empty-icon"><Check size={25}/></div><h3>{search || status !== "All" || priority !== "All" ? "No matching tasks" : "Your canvas is clear"}</h3><p>{search || status !== "All" || priority !== "All" ? "Try changing your search or filters." : "Create your first task and make today count."}</p>{!search && status === "All" && priority === "All" && <button className="button button-primary" onClick={openCreate}><Plus size={16}/> Create first task</button>}</div> : <div className="task-list">{tasks.map(task => <article className="task-row" key={task._id}><button className={`status-check ${task.status === "Completed" ? "is-done" : ""}`} onClick={() => cycleStatus(task)} title="Change task status">{task.status === "Completed" ? <Check size={16}/> : <span/>}</button><div className="task-main"><h3 className={task.status === "Completed" ? "completed-title" : ""}>{task.title}</h3>{task.description && <p>{task.description}</p>}<div className="task-meta"><span className={`priority priority-${task.priority.toLowerCase()}`}><i/>{task.priority} priority</span><span className="due-date"><CalendarDays size={13}/>{dateLabel(task.dueDate)}</span></div></div><span className={`status-pill status-${task.status.toLowerCase().replace(" ", "-")}`}>{task.status}</span><div className="task-actions"><button className="icon-button" onClick={() => openEdit(task)} title="Edit task"><Pencil size={15}/></button><button className="icon-button delete-button" onClick={() => deleteTask(task)} title="Delete task"><Trash2 size={15}/></button></div></article>)}</div>}
          <div className="panel-footer"><span>Showing {tasks.length} task{tasks.length === 1 ? "" : "s"}</span><span><Activity size={14}/> Stay consistent. You've got this.</span></div>
        </section>
        <footer className="page-footer">Made for focused work <span>·</span> CloudTask</footer>
      </section>
    </main>
    {modalOpen && <TaskModal task={modalTask} onClose={() => setModalOpen(false)} onSave={saveTask} saving={saving}/>}
  </div>;
}

function Stat({ icon, label, value, tone, note }) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-note">{note}</div><ArrowUpRight className="stat-arrow" size={17}/></div>;
}
