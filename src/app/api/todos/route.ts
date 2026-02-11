import { NextResponse } from "next/server";
import { getAllTodos, createTodo } from "@/lib/todos";

// GET /api/todos — list all todos
export async function GET() {
  const todos = getAllTodos();
  return NextResponse.json(todos);
}

// POST /api/todos — create a new todo
export async function POST(request: Request) {
  const body = await request.json();

  if (!body.text || typeof body.text !== "string" || !body.text.trim()) {
    return NextResponse.json(
      { error: "text is required and must be a non-empty string" },
      { status: 400 }
    );
  }

  const todo = createTodo({ text: body.text.trim() });
  return NextResponse.json(todo, { status: 201 });
}
