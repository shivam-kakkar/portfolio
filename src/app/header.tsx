"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

function toggleTheme() {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try {
    localStorage.theme = root.dataset.theme;
  } catch {
    // The theme still works when browser storage is disabled.
  }
}

const sections = ["Overview", "Experience", "Projects", "Skills"];

export function Header() {
  const [active, setActive] = useState("Overview");
  useEffect(() => {
    const update = () => {
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      const current = sections.filter((name) => {
        const section = document.getElementById(name.toLowerCase());
        return (
          section &&
          section.getBoundingClientRect().top < window.innerHeight * 0.36
        );
      });
      setActive(atBottom ? "Skills" : (current.at(-1) ?? "Overview"));
    };
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <header>
      <div className="wrap flex items-center justify-between">
        <a className="logo" href="#overview" aria-label="Shivam Kakkar home">
          SK<span>.</span>
        </a>
        <nav className="flex items-center" aria-label="Main">
          {sections.map((name) => (
            <a
              key={name}
              href={`#${name.toLowerCase()}`}
              aria-current={active === name ? "location" : undefined}
            >
              {name}
            </a>
          ))}
          <button onClick={toggleTheme} aria-label="Toggle color theme">
            <Moon size={19} />
            <Sun size={19} />
          </button>
        </nav>
      </div>
    </header>
  );
}
