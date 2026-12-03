"use client";

import { useState } from "react";

import { EditorNavbar } from "@/components/editor/editor-navbar";
import { ProjectSidebar } from "@/components/editor/project-sidebar";
import { Project } from "@/hooks/use-project-dialogs";

interface EditorShellProps {
  children: React.ReactNode;
  onCreateProject: () => void;
  onDeleteProject: (project: Project) => void;
  onRenameProject: (project: Project) => void;
  projects: Project[];
}

export function EditorShell({ children, onCreateProject, onDeleteProject, onRenameProject, projects }: EditorShellProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background pt-14">
      <EditorNavbar
        isSidebarOpen={isSidebarOpen}
        onSidebarToggle={() => setIsSidebarOpen((open) => !open)}
      />
      <ProjectSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onCreateProject={onCreateProject}
        onDeleteProject={onDeleteProject}
        onRenameProject={onRenameProject}
        projects={projects}
      />
      {children}
    </div>
  );
}
