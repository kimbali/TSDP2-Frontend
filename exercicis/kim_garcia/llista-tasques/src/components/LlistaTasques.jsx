import React from 'react';
import Task from './Task';

const LlistaTasques = ({ tasques, onDelete, onToggle }) => {
  if (tasques.length === 0) {
    return <p>No hi han tasques</p>;
  }
  return (
    <div>
      <ul>
        {tasques.map((task) => (
          <Task key={task.id} task={task} onDelete={onDelete} onToggle={onToggle} />
        ))}
      </ul>
    </div>
  );
};

export default LlistaTasques;
