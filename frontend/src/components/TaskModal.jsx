import React, { useEffect, useState } from "react";
import { X, Save } from "lucide-react";
import "../styles.css";
const empty = { title: "", description: "", priority: "Medium", status: "Pending", dueDate: "" };

export default function TaskModal({ task, onClose, onSave, saving }) {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");

  useEffect(() => {
    setForm(task ? {
      title: task.title || "", description: task.description || "",
      priority: task.priority || "Medium", status: task.status || "Pending",
      dueDate: task.dueDate ? new Date(task.dueDate).toISOString().slice(0, 10) : ""
    } : empty);
  }, [task]);

  function change(event) {
    setForm(current => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    if (form.title.trim().length < 2) return setError("Enter a title with at least 2 characters.");
    setError("");
    try { await onSave({ ...form, title: form.title.trim(), dueDate: form.dueDate || null }); }
    catch (err) { setError(err.message); }
  }

  return <div className="modal-backdrop" onMouseDown={event => event.target === event.currentTarget && onClose()}>
    <form className="modal" onSubmit={submit}>
      <div className="modal-heading"><div><span className="eyebrow">TASK DETAILS</span><h2>{task ? "Edit task" : "Create a task"}</h2></div><button type="button" className="icon-button" onClick={onClose} aria-label="Close"><X size={19}/></button></div>
      <label>Task title<input autoFocus name="title" value={form.title} onChange={change} maxLength="100" placeholder="e.g. Prepare project demo" required /></label>
      <label>Description<textarea name="description" value={form.description} onChange={change} maxLength="500" rows="3" placeholder="Add a few details..." /></label>
      <div className="form-row">
        <label>Priority<select name="priority" value={form.priority} onChange={change}><option>Low</option><option>Medium</option><option>High</option></select></label>
        <label>Status<select name="status" value={form.status} onChange={change}><option>Pending</option><option>In Progress</option><option>Completed</option></select></label>
      </div>
      <label>Due date<input type="date" name="dueDate" value={form.dueDate} onChange={change}/></label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="modal-actions"><button type="button" className="button button-quiet" onClick={onClose}>Cancel</button><button className="button button-primary" disabled={saving}>{saving ? "Saving..." : task ? "Save changes" : "Create task"}</button></div>
    </form>
  </div>;
}
