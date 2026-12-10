"use client";
import { useState, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
const links = [["Work", "/#work"], ["Services", "/#services"], ["Studio", "/#studio"]] as const;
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
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}<span className="menu-label">Menu</span>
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
      </nav>
      <Link className="mast-contact" href="/contact/" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={17} aria-hidden="true" /></Link>
    </div>
  );
}
