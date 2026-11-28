"use client";
import { useState, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { links } from "@/config/site";
import { Button } from "@/components/ui/button";
export function Nav() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  return (
    <div
      className="nav-wrap"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <button
        ref={trigger}
        className="menu"
        aria-expanded={open}
        aria-controls="main-nav"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}Menu
      </button>
      <nav id="main-nav" data-open={open} aria-label="Main navigation">
        {links.map(([name, href]) => (
          <Link
            key={href}
            href={href}
            aria-current={path === href ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {name}
          </Link>
        ))}
        <Button asChild>
          <Link href="/contact/" onClick={() => setOpen(false)}>
            Discuss your project
          </Link>
        </Button>
      </nav>
    </div>
  );
}
