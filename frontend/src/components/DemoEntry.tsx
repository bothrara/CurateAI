'use client';

// Replaces the sign-in and sign-up forms in the demo build. No passwords are asked for.

import { ArrowRight, Building2, Newspaper, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { homeForRole, useAuth } from '@/components/AuthProvider';
import type { AuthRole } from '@/lib/api';
import { DEMO_USERS } from '@/lib/demo';

const ROLES: Array<{ role: AuthRole; name: string; text: string; icon: typeof Newspaper }> = [
  { role: 'USER', name: 'Reader', text: 'A feed and newsletter ranked by interests. Like a story and the ranking changes.', icon: Newspaper },
  { role: 'COMPANY', name: 'Company', text: 'Daily content briefs and the topics gaining attention.', icon: Building2 },
  { role: 'ADMIN', name: 'Admin', text: 'Usage, users and everything that was generated.', icon: ShieldCheck },
];

export function DemoEntry() {
  const { login } = useAuth();
  const router = useRouter();

  const enter = async (role: AuthRole) => {
    const user = await login(DEMO_USERS[role].email, 'demo');
    router.replace(homeForRole(user.role));
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-12 bg-background">
      <div className="w-full max-w-xl space-y-6">
        <Link href="/" className="block text-center text-2xl font-bold tracking-tight gradient-text">CurateAI</Link>
        <div className="glass rounded-3xl p-8 border border-white/5 space-y-5">
          <div className="space-y-1">
            <h1 className="text-2xl font-extrabold tracking-tight">Look around as</h1>
            <p className="text-sm text-dim">No account needed. Everything you see is sample data.</p>
          </div>
          {ROLES.map(({ role, name, text, icon: Icon }) => (
            <button
              key={role}
              type="button"
              onClick={() => enter(role)}
              className="w-full flex items-center gap-4 text-left rounded-2xl border border-white/10 bg-white/[0.03] hover:border-primary/40 focus-visible:border-primary px-5 py-4 transition"
            >
              <Icon className="w-5 h-5 text-primary shrink-0" />
              <span className="flex-1">
                <span className="block font-bold">{name}</span>
                <span className="block text-sm text-dim">{text}</span>
              </span>
              <ArrowRight className="w-4 h-4 text-dim shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
