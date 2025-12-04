import { useState } from "react";
import TodoItems from "./TodoItems";
import ListTypeBtn from "./ListTypeBtn";
import "./App.css";

export interface TodoRule {
  id: number;
  text: string;
  status: boolean;
  isEdit: boolean;
}

export type listTypeRule = "All" | "Active" | "Completed";

function App() {
  const [todos, setTodos] = useState<TodoRule[]>([]);
  const [todoText, setTodoText] = useState<string>("");
  const [listType, setListType] = useState<listTypeRule>("All");

  const handleTodoTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTodoText(e.target.value);
  };

  const handleTodoAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setTodos([
      ...todos,
      {
        id: todos.length,
        text: todoText,
        status: false,
        isEdit: false,
      },
    ]);
    setTodoText("");
  };

  return (
    <div className="container">
      <h2 className="title">Todos</h2>
      <div className="my-5">
        <form className="mb-5" onSubmit={handleTodoAdd}>
          <input
            value={todoText}
            className="todo-input"
            type="text"
            placeholder="What needs to be done"
            onChange={handleTodoTextChange}
          />
        </form>
        <ul>
          <TodoItems todos={todos} setTodos={setTodos} listType={listType} />
        </ul>
      </div>
      <footer className="flex gap-2 justify-end">
        <ListTypeBtn type="All" listType={listType} onClick={setListType} />
        <ListTypeBtn type="Active" listType={listType} onClick={setListType} />
        <ListTypeBtn
          type="Completed"
          listType={listType}
          onClick={setListType}
        />
      </footer>
    </div>
  );
}

export default App;
