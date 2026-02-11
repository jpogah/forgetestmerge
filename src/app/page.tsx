export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <h1 className="text-4xl font-bold tracking-tight">
        Welcome to My App
      </h1>
      <p className="mt-4 max-w-lg text-center text-lg text-gray-600 dark:text-gray-400">
        Built with Next.js, TypeScript, and Tailwind CSS. Edit{" "}
        <code className="rounded bg-gray-100 px-2 py-1 font-mono text-sm dark:bg-gray-800">
          src/app/page.tsx
        </code>{" "}
        to get started.
      </p>
    </div>
  );
}
