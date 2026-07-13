# Bug Report: Sidebar Tooltip Not Appearing Due to Overflow Clipping

## Context
I am building a responsive Sidebar component in React using Tailwind CSS. When the sidebar is collapsed (`isOpen === false`), I want to show a hovering Tooltip containing the item's label when the user hovers over the icon.

## The Problem
The tooltip (`absolute start-full`) is completely hidden and does not appear outside the sidebar. 

## Technical Analysis
The `<nav>` container has the class `overflow-y-auto` to handle vertical scrolling for long menus. This creates a clipping context, preventing absolute children from rendering outside the bounding box of the `<nav>` horizontally.

## Current Code
```tsx
import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { HiOutlineHome, HiOutlineViewGrid, HiOutlineCog } from "react-icons/hi";

const menuIcons: Record<string, React.ReactNode> = {
  "/": <HiOutlineHome size={20} />,
  "/categories": <HiOutlineViewGrid size={20} />,
  "/settings": <HiOutlineCog size={20} />,
};

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false); // Controlled via layout context normally
  const location = useLocation();

  const navItems = [
    { to: "/", label: "Home" },
    { to: "/categories", label: "Categories" },
    { to: "/settings", label: "Settings" },
  ];

  return (
    <aside className={`flex flex-col bg-slate-900 text-white transition-all duration-300 ${isOpen ? "w-64" : "w-16"}`}>
      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto py-2">
        {navItems.map((item) => {
          const icon = menuIcons[item.to];
          return (
            <div key={item.to} className="px-3">
              <NavLink
                to={item.to}
                className="group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-white/5"
              >
                {icon}
                {isOpen && <span>{item.label}</span>}

                {/* ❌ THIS TOOLTIP IS CLIPPED AND HIDDEN BY overflow-y-auto */}
                {!isOpen && (
                  <span className="pointer-events-none absolute start-full top-1/2 z-50 ms-2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-slate-950 px-3 py-1.5 text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    {item.label}
                  </span>
                )}
              </NavLink>
            </div>
          );
        })}
      </nav>
    </aside>
  );
}