"use client";

import { useState, type ReactNode } from "react";
import Background from "./Background";
import CommandPalette from "./CommandPalette";
import CursorGlow from "./CursorGlow";
import Nav from "./Nav";

export default function Shell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Background />
      <CursorGlow />
      <Nav onOpenPalette={() => setOpen(true)} />
      <CommandPalette open={open} setOpen={setOpen} />
      <main className="relative z-10">{children}</main>
    </>
  );
}
