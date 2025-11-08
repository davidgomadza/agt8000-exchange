import { Workflow } from 'lucide-react';

export function Header() {
  return (
    <header className="flex items-center justify-between border-b bg-card px-4 py-3 sm:px-6">
      <div className="flex items-center gap-3">
        <Workflow className="h-6 w-6 text-primary" />
        <h1 className="text-lg font-semibold tracking-tight md:text-xl">
          AGT8000 Exchange
        </h1>
      </div>
    </header>
  );
}
