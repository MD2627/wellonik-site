"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  ["Services", "#services"],
  ["Process", "#process"],
  ["Work", "#work"],
  ["Case Studies", "#case-study"],
  ["About", "#about"],
  ["Contact", "#contact"],
] as const;

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Hash targets live on the home page, so links from other routes need to travel there first.
  const resolve = (href: string) => (pathname === "/" || href === "#" ? href : `/${href}`);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <button
        className={`menu-button${open ? " is-open" : ""}`}
        aria-expanded={open}
        aria-label={open ? "Close navigation" : "Open navigation"}
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
      </button>
      <div
        className={`mobile-nav-overlay${open ? " is-open" : ""}`}
        onClick={close}
        aria-hidden={!open}
      />
      <nav
        className={`mobile-nav${open ? " is-open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!open}
      >
        {links.map(([label, href]) => (
          <a key={label} href={resolve(href)} onClick={close}>
            {label}
          </a>
        ))}
        <a className="button" href={resolve("#contact")} onClick={close}>
          Start a project <span>↗</span>
        </a>
      </nav>
    </>
  );
}
