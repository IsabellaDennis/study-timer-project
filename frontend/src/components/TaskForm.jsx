import React, { useState } from 'react';
import axios from 'axios';

function TaskForm({ token, refreshTasks }) {
  const [title, setTitle] = useState('');

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!title) return;
    try {
      await axios.post('http://localhost:5000/api/tasks', { title }, {
        headers: { Authorization: token }
      });
      setTitle('');
      refreshTasks();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <form onSubmit={handleAddTask} style={{ marginTop: '20px' }}>
      <input
        type="text"
        placeholder="New Task"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <button type="submit">Add Task</button>
    </form>
  );
}

export default TaskForm;