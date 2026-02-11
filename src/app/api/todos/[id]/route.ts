import { NextResponse } from "next/server";
import { getTodoById, updateTodo, deleteTodo } from "@/lib/todos";

// GET /api/todos/:id — read a single todo
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const todo = getTodoById(id);
  if (!todo) {
    return NextResponse.json({ error: "Todo not found" }, { status: 404 });
  }
  return NextResponse.json(todo);
}

// PUT /api/todos/:id — update a todo's text and/or completion status
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();

  if (body.text !== undefined && (typeof body.text !== "string" || !body.text.trim())) {
    return NextResponse.json(
      { error: "text must be a non-empty string" },
      { status: 400 }
    );
  }

  const updated = updateTodo(id, {
    text: body.text?.trim(),
    completed: body.completed,
  });

  if (!updated) {
    return NextResponse.json({ error: "Todo not found" }, { status: 404 });
  }

  return NextResponse.json(updated);
}

// DELETE /api/todos/:id — delete a todo
export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const deleted = deleteTodo(id);
  if (!deleted) {
    return NextResponse.json({ error: "Todo not found" }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}
