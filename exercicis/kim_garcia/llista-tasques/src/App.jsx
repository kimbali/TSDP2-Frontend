import { useState } from 'react';
import './App.css';
import LlistaTasques from './components/LlistaTasques';

function App() {
  const [text, setText] = useState('');
  const [tasques, setTasques] = useState([]);
  console.log(tasques);

  const onSubmit = (event) => {
    event.preventDefault();
    const updatedTasks = [...tasques, { text: text, id: crypto.randomUUID(), done: false }];
    setTasques(updatedTasks);
  };

  const onDelete = (id) => {
    const updatedList = tasques.filter((task) => task.id !== id);
    setTasques(updatedList);
  };

  const onToggle = (id) => {
    const updatedTasks = tasques.map((task) =>
      task.id == id ? { ...task, done: !task.done } : task,
    );
    setTasques(updatedTasks);
  };

  return (
    <>
      <h1>Llista de tasques</h1>

      <form onSubmit={onSubmit}>
        <input
          type="text"
          onChange={(event) => setText(event.target.value)}
          value={text}
          placeholder="Afegeix el teu nom"
        />
        <button type="submit">Afegir</button>
      </form>

      <LlistaTasques tasques={tasques} onDelete={onDelete} onToggle={onToggle} />
    </>
  );
}

export default App;
