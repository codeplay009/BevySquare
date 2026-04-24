
export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-4xl font-bold mb-4 text-zinc-900 dark:text-zinc-100">Welcome to BevySquare Assignment App</h1>
      <p className="text-lg text-zinc-700 dark:text-zinc-300 mb-8">This is the home page. Use the navigation to explore users and more features.</p>
      <a href="/users" className="px-4 py-2 rounded bg-zinc-200 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100 border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-300 dark:hover:bg-zinc-700 transition-colors">Go to Users Table</a>
    </div>
  );
}
