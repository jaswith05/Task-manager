import React, { useState } from "react";
import API from "../api/axiosInstance";

export default function AddTask({ onAdded }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/tasks", { title, description });
      setTitle("");
      setDescription("");
      if (onAdded) onAdded();
    } catch (err) {
      alert("Could not add task");
    }
  };

  return (
    <form onSubmit={submit} style={{ marginBottom: 20 }}>
      <div>
        <input placeholder="Task title" value={title} onChange={e=>setTitle(e.target.value)} required />
      </div>
      <div>
        <input placeholder="Description (optional)" value={description} onChange={e=>setDescription(e.target.value)} />
      </div>
      <button type="submit">Add Task</button>
    </form>
  );
}
