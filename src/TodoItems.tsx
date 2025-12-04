import { useState, useRef, useEffect } from "react";
import type { TodoRule, listTypeRule } from "./App";
import { CheckIcon, UnCheckIcon } from "./Icons";

interface ListTypeBtnProps {
  todos: TodoRule[];
  setTodos: React.Dispatch<React.SetStateAction<TodoRule[]>>;
  listType: listTypeRule;
}

export default function TodoItems(props: ListTypeBtnProps) {
  const { todos, setTodos, listType } = props;

  const [itemText, setItemText] = useState<string>("");
  const editingInput = useRef<HTMLInputElement>(null);

  const getTodoList = () => {
    if (listType === "Active") {
      return todos.filter(({ status }) => !status);
    }

    if (listType === "Completed") {
      return todos.filter(({ status }) => status);
    }

    return todos;
  };

  const handleTodoStatusChange = (id: number) => {
    const targetIdx = todos.findIndex((item) => item.id === id);

    setTodos([
      ...todos.slice(0, targetIdx),
      {
        ...todos[targetIdx],
        status: !todos[targetIdx].status,
      },
      ...todos.slice(targetIdx + 1),
    ]);
  };

  const handleTodoIsEditChange = (id: number) => {
    const targetIdx = todos.findIndex((item) => item.id === id);

    setItemText(todos[targetIdx].text);
    setTodos([
      ...todos.slice(0, targetIdx),
      {
        ...todos[targetIdx],
        isEdit: !todos[targetIdx].isEdit,
      },
      ...todos.slice(targetIdx + 1),
    ]);
  };

  const handleTodoTextChange = (
    e: React.FormEvent<HTMLFormElement>,
    id: number
  ) => {
    e.preventDefault();

    const targetIdx = todos.findIndex((item) => item.id === id);

    setTodos([
      ...todos.slice(0, targetIdx),
      {
        ...todos[targetIdx],
        text: itemText,
        isEdit: !todos[targetIdx].isEdit,
      },
      ...todos.slice(targetIdx + 1),
    ]);
  };

  const handleItemTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setItemText(e.target.value);
  };

  useEffect(() => {
    if (todos.some(({ isEdit }) => isEdit)) {
      editingInput.current?.focus();
    }
  }, [todos]);

  return getTodoList().map(({ id, text, status, isEdit }) => {
    return (
      <li key={id} className="todo-items">
        <div
          onClick={() => {
            handleTodoStatusChange(id);
          }}
        >
          {status ? <CheckIcon /> : <UnCheckIcon />}
        </div>
        {isEdit ? (
          <form
            className="w-full"
            onSubmit={(e) => handleTodoTextChange(e, id)}
          >
            <input
              value={itemText}
              ref={editingInput}
              type="text"
              className="w-full indent-1"
              onChange={handleItemTextChange}
              onBlur={() => handleTodoIsEditChange(id)}
            />
          </form>
        ) : (
          <div
            className="w-full indent-1"
            onDoubleClick={() => handleTodoIsEditChange(id)}
          >
            {text}
          </div>
        )}
      </li>
    );
  });
}
