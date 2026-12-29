import { REPO_URL } from '@/lib/demo';

export function DemoBanner() {
  return (
    <p className="fixed bottom-4 right-4 z-[60] rounded-full border border-white/10 bg-slate-900 px-4 py-2 text-xs text-slate-300 shadow-xl">
      Demo, sample data only.{' '}
      <a href={REPO_URL} className="font-bold text-white underline underline-offset-2">See the code</a>
    </p>
  );
}
