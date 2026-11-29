"use client";

import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { UserButton } from "@clerk/nextjs";

import { Button } from "@/components/ui/button";

interface EditorNavbarProps {
  isSidebarOpen: boolean;
  onSidebarToggle: () => void;
}

export function EditorNavbar({
  isSidebarOpen,
  onSidebarToggle,
}: EditorNavbarProps) {
  const SidebarIcon = isSidebarOpen ? PanelLeftClose : PanelLeftOpen;

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-14 border-b border-border bg-background">
      <div className="grid h-full grid-cols-3 items-center px-3">
        <div className="flex items-center">
          <Button
            aria-label={isSidebarOpen ? "Close projects sidebar" : "Open projects sidebar"}
            aria-expanded={isSidebarOpen}
            className="text-muted-foreground"
            onClick={onSidebarToggle}
            size="icon"
            variant="ghost"
          >
            <SidebarIcon aria-hidden="true" className="size-4" />
          </Button>
        </div>

        <div className="text-center text-sm font-medium">Ghost AI</div>

        <div className="flex justify-self-end">
          <UserButton />
        </div>
      </div>
    </header>
  );
}
