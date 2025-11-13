import React from 'react';

const Task = ({ task, onDelete, onToggle }) => {
  return (
    <li className="task">
      <input type="checkbox" checked={task.done} name="done" onChange={() => onToggle(task.id)} />
      <span>{task.text}</span>
      <button onClick={() => onDelete(task.id)}>Borrar</button>
    </li>
  );
};

export default Task;
