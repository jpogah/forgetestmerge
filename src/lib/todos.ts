import { Todo, CreateTodoInput, UpdateTodoInput } from "@/types/todo";
import { randomUUID } from "crypto";

// In-memory store (persists for the lifetime of the server process).
// Replace with a database for production use.
let todos: Todo[] = [];

export function getAllTodos(): Todo[] {
  return [...todos].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getTodoById(id: string): Todo | undefined {
  return todos.find((t) => t.id === id);
}

export function createTodo(input: CreateTodoInput): Todo {
  const now = new Date().toISOString();
  const todo: Todo = {
    id: randomUUID(),
    text: input.text,
    completed: false,
    createdAt: now,
    updatedAt: now,
  };
  todos.push(todo);
  return todo;
}

export function updateTodo(
  id: string,
  input: UpdateTodoInput
): Todo | undefined {
  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) return undefined;

  const now = new Date().toISOString();
  todos[index] = {
    ...todos[index],
    ...(input.text !== undefined && { text: input.text }),
    ...(input.completed !== undefined && { completed: input.completed }),
    updatedAt: now,
  };
  return todos[index];
}

export function deleteTodo(id: string): boolean {
  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) return false;
  todos.splice(index, 1);
  return true;
}
