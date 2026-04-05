export default function Footer() {
  return (
    <footer className="py-8 text-center border-t border-slate-200 dark:border-slate-800 mt-20">
      <p className="text-slate-600 dark:text-slate-400 text-sm">
        &copy; {new Date().getFullYear()} Hariprasad Egala. Built with React & Tailwind CSS.
      </p>
    </footer>
  );
}
