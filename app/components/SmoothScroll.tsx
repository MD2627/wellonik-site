"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

function normalizePath(path: string) {
  if (!path || path === "/") return "/";
  return path.endsWith("/") ? path.slice(0, -1) : path;
}

export function SmoothScroll() {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      const anchor = (event.target as Element | null)?.closest("a");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("mailto:") || href.startsWith("tel:") || href.includes("://")) return;

      const hashIndex = href.indexOf("#");
      if (hashIndex === -1) return;

      const rawPath = href.slice(0, hashIndex);
      const id = href.slice(hashIndex + 1);
      if (!id) return;

      const linkPath = normalizePath(rawPath || pathname);
      const currentPath = normalizePath(pathname);

      if (linkPath !== currentPath) {
        if (linkPath !== "/") return;
        event.preventDefault();
        sessionStorage.setItem("scrollTo", id);
        router.push("/");
        return;
      }

      const target = document.getElementById(id);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [pathname, router]);

  useEffect(() => {
    const id = sessionStorage.getItem("scrollTo");
    if (!id) return;

    sessionStorage.removeItem("scrollTo");
    const scroll = () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    requestAnimationFrame(() => {
      requestAnimationFrame(scroll);
    });
  }, [pathname]);

  return null;
}
