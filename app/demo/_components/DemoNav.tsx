"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  { href: "/demo", label: "Today" },
  { href: "/demo/ask", label: "Ask Shiftsure" },
  { href: "/demo/plan", label: "Weekly plan" },
  { href: "/demo/standing", label: "Standing" },
  { href: "/demo/best-times", label: "Best times" },
  { href: "/demo/areas", label: "Busy areas" },
  { href: "/demo/evidence", label: "Evidence log" },
  { href: "/demo/connections", label: "Connections" },
];

export function DemoNav() {
  const path = usePathname();
  const linkClass = (active: boolean) =>
    `block whitespace-nowrap rounded-md px-3 py-2 font-semibold ${
      active ? "bg-asphalt text-paint" : "hover:bg-paint"
    }`;

  return (
    <nav aria-label="Dashboard" className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
      {ITEMS.map((item) => {
        const active = path === item.href;
        return (
          <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={linkClass(active)}>
            {item.label}
          </Link>
        );
      })}
      <Link
        href="/demo/appeal"
        aria-current={path === "/demo/appeal" ? "page" : undefined}
        className={`block whitespace-nowrap rounded-md border-2 px-3 py-[6px] font-bold lg:mt-6 ${
          path === "/demo/appeal"
            ? "border-stop bg-stop text-paint"
            : "border-stop text-stop hover:bg-stop-pale"
        }`}
      >
        I was deactivated
      </Link>
    </nav>
  );
}
