import Link from "next/link";
import { BookOpen } from "lucide-react";
import AuthButton from "./auth-button";

export default function Header() {
  return (
    <header className="border-b border-border bg-surface/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <BookOpen className="w-5 h-5 text-accent" />
          <h1 className="text-lg font-semibold text-text-primary">Quran Journal</h1>
        </Link>
        <AuthButton />
      </div>
    </header>
  );
}
