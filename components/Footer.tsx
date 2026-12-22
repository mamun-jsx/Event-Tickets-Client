export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 py-6 text-center text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
      <div className="mx-auto max-w-6xl px-4">
        © {new Date().getFullYear()} EventTickets. All rights reserved.
      </div>
    </footer>
  );
}
