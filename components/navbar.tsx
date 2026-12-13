"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation } from "@/lib/site";
export default function Navbar() {
  const pathname = usePathname();
  const normalized = pathname.endsWith("/") ? pathname : pathname + "/";
  const path = normalized.startsWith("/projects/")
    ? normalized.replace("/projects/", "/games/")
    : normalized === "/about/"
      ? "/studio/"
      : normalized;
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        document.getElementById("menu-toggle")?.focus();
      }
    }
    if (open) document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open]);
  return (
    <>
      <header className="topbar">
        <Link className="brand" href="/" aria-label="NovaHelm Studios home">
          <img src="/logo.svg" alt="NovaHelm Studios" width="178" height="52" />
        </Link>
        <span className="header-note">
          INDEPENDENT WORLDS. LASTING IMPRESSIONS.
        </span>
        <Link className="header-contact" href="/contact/">
          LET’S TALK <span aria-hidden="true">↗</span>
        </Link>
        <button
          id="menu-toggle"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? "CLOSE −" : "MENU +"}
        </button>
      </header>
      <aside className={`sidebar ${open ? "is-open" : ""}`}>
        <div className="rail-label">
          EXPLORE NOVAHELM <span aria-hidden="true">⌁</span>
        </div>
        <nav id="primary-navigation" aria-label="Primary">
          {navigation.map((item, i) => {
            const active =
              item.href === "/" ? path === "/" : path.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`menu-item ${active ? "active" : ""}`}
              >
                <span className="nav-index">0{i + 1}</span>
                <span>{item.name}</span>
                <span className="nav-arrow" aria-hidden="true">
                  ↗
                </span>
              </Link>
            );
          })}
        </nav>
        <div className="rail-bottom">
          <span className="status">
            <i /> INDEPENDENT GAME STUDIO
          </span>
          <p>
            Built in Pakistan.
            <br />
            Made to be explored.
          </p>
          <Link href="/press/">
            PRESS RESOURCES <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </aside>
    </>
  );
}
