export default function Footer() {
  return (
    <footer className="border-t border-brand-soft bg-white py-6 text-center text-sm text-ink/70">
      <div className="mx-auto max-w-6xl px-4">
        © {new Date().getFullYear()}{" "}
        <span className="font-semibold text-brand-primary">EventTickets</span>.
        All rights reserved.
      </div>
    </footer>
  );
}
