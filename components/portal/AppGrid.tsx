import { Suspense } from "react";
import { ArrowUpRight, Monitor, Home, Globe } from "lucide-react";
import { getPortalApps, probe, type AppStatus, type PortalApp } from "@/lib/portal/apps";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const statusLabel: Record<AppStatus, string> = {
  online: "Çevrimiçi",
  auth: "Çevrimiçi · giriş ister",
  offline: "Çevrimdışı",
  none: "Yerel",
};
const statusDot: Record<AppStatus, string> = {
  online: "bg-pos",
  auth: "bg-pos",
  offline: "bg-neg",
  none: "bg-fg-subtle",
};

async function Status({ app }: { app: PortalApp }) {
  const s = await probe(app.probe === undefined ? app.url : app.probe);
  return <StatusPill status={s} />;
}

function StatusPill({ status }: { status: AppStatus | "checking" }) {
  return (
    <span className="text-micro inline-flex h-6 items-center gap-1.5 rounded-full border border-border bg-elevated px-2.5 text-fg-muted">
      <span
        aria-hidden
        className={cn("size-1.5 rounded-full", status === "checking" ? "bg-fg-subtle" : statusDot[status])}
      />
      {status === "checking" ? "Kontrol ediliyor" : statusLabel[status]}
    </span>
  );
}

const KindIcon = { web: Globe, native: Monitor, home: Home } as const;

function AppCard({ app }: { app: PortalApp }) {
  const Icon = KindIcon[app.kind];
  return (
    <li className="flex flex-col rounded-card border border-border bg-surface p-5 shadow-card">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            aria-hidden
            className="grid size-10 place-items-center rounded-control border border-border bg-elevated"
            style={{ color: app.tint }}
          >
            <Icon className="size-[18px]" />
          </span>
          <div>
            <h2 className="text-h3">{app.name}</h2>
            <p className="text-micro text-fg-muted">{app.host}</p>
          </div>
        </div>
        <Suspense fallback={<StatusPill status="checking" />}>
          <Status app={app} />
        </Suspense>
      </div>
      <p className="text-page-desc mb-4 text-fg-muted">{app.description}</p>
      <ul className="mb-4 flex flex-wrap gap-1.5" aria-label="Teknolojiler">
        {app.stack.map((s) => (
          <li key={s} className="text-micro rounded-chip border border-border px-2 py-0.5 font-mono text-fg-muted">
            {s}
          </li>
        ))}
      </ul>
      {app.note ? <p className="mb-4 text-[13px] leading-relaxed text-fg-muted">{app.note}</p> : null}
      <div className="mt-auto flex flex-wrap gap-2">
        {app.url ? (
          <a href={app.url} target="_blank" rel="noopener noreferrer" className={buttonClasses({ size: "sm" })}>
            Aç <ArrowUpRight aria-hidden />
          </a>
        ) : null}
        {app.extra?.map((x) => (
          <a
            key={x.href}
            href={x.href}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses({ variant: "secondary", size: "sm" })}
          >
            {x.label} <ArrowUpRight aria-hidden />
          </a>
        ))}
      </div>
    </li>
  );
}

export function AppGrid() {
  const apps = getPortalApps();
  return (
    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {apps.map((a) => (
        <AppCard key={a.id} app={a} />
      ))}
    </ul>
  );
}

export function AppGridSkeleton() {
  return (
    <ul aria-hidden className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }, (_, i) => (
        <li key={i} className="h-56 rounded-card border border-border bg-surface" />
      ))}
    </ul>
  );
}
