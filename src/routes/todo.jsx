import { createSignal } from "solid-js";

let debounceTimer;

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

  const editTask = (id, newText) => {
    if (debounceTimer) clearTimeout(debounceTimer);

    debounceTimer = setTimeout(() => {
      const index = tasks().findIndex(t => t.id === id);
      if (index !== -1) {
        const newTasks = [...tasks()];
        newTasks[index] = { ...newTasks[index], text: newText };
        setTasks(newTasks);
      }
    }, 300);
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
        <For each={tasks()}>
          {(t) => (
            <li>
              <input
                value={t.text}
                onInput={(e) => editTask(t.id, e.target.value)}
              />
              <button onClick={() => removeTask(t.id)}>❌</button>
            </li>
          )}
        </For>
      </ul>
    </div>
  );
}

export default Todo;
