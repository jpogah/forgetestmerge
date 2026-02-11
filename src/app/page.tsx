import TodoList from "@/components/TodoList";

export default function Home() {
  return (
    <main className="mx-auto max-w-xl px-4 py-12">
      <h1 className="mb-8 text-center text-3xl font-bold">Todo App</h1>
      <TodoList />
    </main>
  );
}
