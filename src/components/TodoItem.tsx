"use client";

import { useState } from "react";
import { Todo } from "@/types/todo";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string, completed: boolean) => void;
  onUpdate: (id: string, text: string) => void;
  onDelete: (id: string) => void;
}

export default function TodoItem({
  todo,
  onToggle,
  onUpdate,
  onDelete,
}: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  function handleSave() {
    const trimmed = editText.trim();
    if (!trimmed) return;
    onUpdate(todo.id, trimmed);
    setEditing(false);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") {
      setEditText(todo.text);
      setEditing(false);
    }
  }

  return (
    <li className="flex items-center gap-3 rounded-lg border border-gray-200 px-4 py-3 dark:border-gray-700">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id, !todo.completed)}
        className="h-4 w-4 shrink-0 rounded border-gray-300 accent-blue-600"
      />

      {editing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          autoFocus
          className="flex-1 rounded border border-blue-400 px-2 py-1 text-sm
                     focus:outline-none dark:bg-gray-800 dark:text-gray-100"
        />
      ) : (
        <span
          onDoubleClick={() => setEditing(true)}
          className={`flex-1 text-sm select-none ${
            todo.completed
              ? "text-gray-400 line-through dark:text-gray-500"
              : "text-gray-900 dark:text-gray-100"
          }`}
        >
          {todo.text}
        </span>
      )}

      <button
        onClick={() => setEditing(true)}
        className="shrink-0 text-xs text-gray-400 hover:text-blue-500"
        title="Edit"
      >
        Edit
      </button>
      <button
        onClick={() => onDelete(todo.id)}
        className="shrink-0 text-xs text-gray-400 hover:text-red-500"
        title="Delete"
      >
        Delete
      </button>
    </li>
  );
}
