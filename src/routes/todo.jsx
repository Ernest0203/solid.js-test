import { createSignal } from "solid-js";

function Todo() {
  const [tasks, setTasks] = createSignal([]);
  const [text, setText] = createSignal("");

  const addTask = () => {
    if (text().trim() === "") return;
    setTasks([...tasks(), { id: Date.now(), text: text() }]);
    setText("");
  };
  
  const removeTask = (id) => {
    setTasks(tasks().filter((t) => t.id !== id));
  };

  return (
    <div style={{ padding: "20px", "font-family": "sans-serif" }}>
      <h2>Solid.js ToDo</h2>

      <input
        value={text()}
        onInput={(e) => setText(e.target.value)}
        placeholder="New task"
      />
      <button onClick={addTask}>Add</button>

      <ul>
        {tasks().map((t) => (
          <li>
            {t.text}
            <button onClick={() => removeTask(t.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;
