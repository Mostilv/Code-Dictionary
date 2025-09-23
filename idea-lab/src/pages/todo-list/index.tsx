import { useState } from 'react'

interface Task {
  id: number;
  text: string;
  done: boolean;
}

function TodoApp() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    if (!input.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: input, done: false }]);
    setInput("");
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div>
      <input value={input} onChange={e => setInput(e.target.value)} />
      <button onClick={addTask}>添加</button>
      <ul>
        {tasks.map(t => (
          <li key={t.id} onClick={() => toggleTask(t.id)} style={{textDecoration: t.done ? "line-through" : "none"}}>
            {t.text}
            <button onClick={() => deleteTask(t.id)}>删除</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp