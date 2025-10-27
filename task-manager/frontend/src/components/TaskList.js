import React, { useState, useEffect } from "react";
import API from "../api/axiosInstance";
import AddTask from "./AddTask";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      console.error(err);
      alert("Could not fetch tasks. Make sure you're logged in.");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Your Tasks</h2>
      <AddTask onAdded={fetchTasks} />
      <ul>
        {tasks.map(t => (
          <li key={t._id}>
            <strong>{t.title}</strong> — {t.status}
          </li>
        ))}
      </ul>
    </div>
  );
}
