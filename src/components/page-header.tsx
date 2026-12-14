import type { ReactNode } from "react";

export function PageHeader({ title, children, aside }: { title: string; children?: ReactNode; aside?: ReactNode }) {
  return (
    <header className="mb-6 flex items-end justify-between gap-4">
      <div className="min-w-0">
        <h1 className="text-[2rem] font-extrabold leading-none tracking-[-0.035em] md:text-[2.5rem]">{title}</h1>
        {children && <div className="mt-2.5 max-w-prose text-mute">{children}</div>}
      </div>
      {aside}
    </header>
  );
}

export function EmptyState({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mt-10 max-w-[30rem]">
      <h2 className="text-xl font-bold tracking-tight">{title}</h2>
      <p className="mt-1.5 text-mute">{children}</p>
      {action && <div className="mt-5 flex flex-wrap gap-3">{action}</div>}
    </div>
  );
}
