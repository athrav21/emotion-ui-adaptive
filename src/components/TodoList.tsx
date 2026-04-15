import { useState } from "react";
import { CheckCircle2, Circle, ListTodo } from "lucide-react";

const initialTasks = [
  { id: 1, text: "Complete Math Assignment", done: false },
  { id: 2, text: "Read Chapter 5 — Biology", done: true },
  { id: 3, text: "Submit Lab Report", done: false },
  { id: 4, text: "Prepare for Quiz", done: false },
];

const TodoList = () => {
  const [tasks, setTasks] = useState(initialTasks);

  const toggle = (id: number) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  return (
    <div className="bg-card rounded-2xl border border-border p-6 emotion-transition shadow-sm h-full">
      <div className="flex items-center gap-2 mb-4">
        <ListTodo className="w-5 h-5 text-primary" />
        <h2 className="font-semibold text-card-foreground">To-Do List</h2>
      </div>
      <ul className="space-y-2">
        {tasks.map((task) => (
          <li
            key={task.id}
            onClick={() => toggle(task.id)}
            className="flex items-center gap-3 p-3 rounded-xl bg-muted/40 hover:bg-muted cursor-pointer emotion-transition"
          >
            {task.done ? (
              <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
            ) : (
              <Circle className="w-5 h-5 text-muted-foreground flex-shrink-0" />
            )}
            <span className={`text-sm ${task.done ? "line-through text-muted-foreground" : "text-card-foreground"}`}>
              {task.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
