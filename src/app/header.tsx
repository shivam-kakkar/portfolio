"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useRef } from "react";

function toggleTheme() {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try {
    localStorage.theme = root.dataset.theme;
  } catch {
    // The theme still works when browser storage is disabled.
  }
}

const links = ["Work", "Lab", "About", "Contact"];
export function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (menu.current?.open) menu.current.close();
        else if (!document.querySelector("dialog[open]"))
          menu.current?.showModal();
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  return (
    <header>
      <div className="wrap bar">
        <a className="logo" href="#top" aria-label="Shivam Kakkar home">
          SK<span>.</span>
        </a>
        <nav>
          {links.map((x) => (
            <a key={x} href={"#" + x.toLowerCase()}>
              {x}
            </a>
          ))}
        </nav>
        <button aria-label="Switch theme" onClick={toggleTheme}>
          <Sun size={19} />
          <Moon size={19} />
        </button>
        <button
          className="kbd"
          aria-label="Open navigation"
          onClick={() => menu.current?.showModal()}
        >
          ⌘ K
        </button>
        <dialog ref={menu} aria-label="Navigation">
          <form method="dialog">
            <button>Close ×</button>
          </form>
          <h3>Jump to</h3>
          {[...links, "Résumé", "GitHub"].map((x, i) => (
            <a
              key={x}
              onClick={() => menu.current?.close()}
              href={
                [
                  "/Shivam-Kakkar-Resume.pdf",
                  "https://github.com/shivam-kakkar",
                ][i - 4] ?? "#" + x.toLowerCase()
              }
            >
              {x} ↗
            </a>
          ))}
        </dialog>
      </div>
    </header>
  );
}
