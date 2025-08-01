import { Blocks } from 'lucide-react';

export function Logo() {
  return (
    <div className="mb-6 flex items-center justify-center gap-2">
      <Blocks className="h-8 w-8 text-primary" />
      <h1 className="text-2xl font-bold text-primary">ADMIN PAGE</h1>
    </div>
  );
}
