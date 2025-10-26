import Link from "next/link";
import { Terminal } from "lucide-react";

export function Header() {
  return (
    <header className="glass-effect border-b border-border/50 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center px-6 py-4">
        <Link href="/" className="flex items-center gap-3 group">
          <Terminal className="w-6 h-6 text-accent group-hover:scale-110 transition-transform" />
          <span className="text-xl font-bold font-mono">
            <span className="text-accent">Cloud</span>
            <span className="text-gray-300">&</span>
            <span className="text-pink-400">DevOps</span>
          </span>
        </Link>
        <nav>
          <span className="text-sm font-mono text-gray-400">
            <span className="text-emerald-400">learner@portal</span>
            <span className="text-gray-500">:</span>
            <span className="text-pink-400">~</span>
            <span className="text-gray-500">$</span>
          </span>
        </nav>
      </div>
    </header>
  );
}
