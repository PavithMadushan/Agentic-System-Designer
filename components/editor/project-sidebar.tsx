"use client";

import { Plus, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

interface ProjectSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

function EmptyProjectsState() {
  return (
    <div className="flex min-h-40 items-center justify-center px-5 text-center text-sm text-muted-foreground">
      No projects yet
    </div>
  );
}

export function ProjectSidebar({ isOpen, onClose }: ProjectSidebarProps) {
  return (
    <>
      <button
        aria-label="Close projects sidebar"
        aria-hidden={!isOpen}
        className={`fixed inset-x-0 bottom-0 top-14 z-30 bg-black/40 transition-opacity duration-200 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
        tabIndex={isOpen ? 0 : -1}
      />

      <aside
        aria-label="Projects"
        aria-hidden={!isOpen}
        className={`fixed bottom-0 left-0 top-14 z-30 flex w-[min(20rem,calc(100vw-2rem))] flex-col border-r border-border bg-background shadow-xl transition-transform duration-200 ease-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-border px-4">
          <h2 className="text-sm font-semibold">Projects</h2>
          <Button
            aria-label="Close projects sidebar"
            onClick={onClose}
            size="icon"
            variant="ghost"
          >
            <X aria-hidden="true" className="size-4" />
          </Button>
        </div>

        <Tabs className="flex min-h-0 flex-1 flex-col px-4 pt-4" defaultValue="my-projects">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="my-projects">My Projects</TabsTrigger>
            <TabsTrigger value="shared">Shared</TabsTrigger>
          </TabsList>
          <TabsContent className="flex-1" value="my-projects">
            <EmptyProjectsState />
          </TabsContent>
          <TabsContent className="flex-1" value="shared">
            <EmptyProjectsState />
          </TabsContent>
        </Tabs>

        <div className="shrink-0 border-t border-border p-4">
          <Button className="w-full">
            <Plus aria-hidden="true" className="size-4" />
            New Project
          </Button>
        </div>
      </aside>
    </>
  );
}
