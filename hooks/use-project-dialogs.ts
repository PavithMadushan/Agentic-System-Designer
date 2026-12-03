"use client";

import { useState } from "react";

export interface Project {
  id: string;
  name: string;
  slug: string;
  access: "owned" | "shared";
}

export type ProjectDialog =
  | { type: "create" }
  | { type: "rename"; project: Project }
  | { type: "delete"; project: Project }
  | null;

const initialProjects: Project[] = [
  { id: "atlas", name: "Atlas", slug: "atlas", access: "owned" },
  { id: "lumen", name: "Lumen", slug: "lumen", access: "owned" },
  { id: "shared-space", name: "Shared Space", slug: "shared-space", access: "shared" },
];

export function slugifyProjectName(name: string) {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function useProjectDialogs() {
  const [projects, setProjects] = useState(initialProjects);
  const [dialog, setDialog] = useState<ProjectDialog>(null);
  const [projectName, setProjectName] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const openCreateDialog = () => {
    setProjectName("");
    setDialog({ type: "create" });
  };

  const openRenameDialog = (project: Project) => {
    setProjectName(project.name);
    setDialog({ type: "rename", project });
  };

  const openDeleteDialog = (project: Project) => setDialog({ type: "delete", project });

  const closeDialog = () => {
    if (!isLoading) setDialog(null);
  };

  const submitDialog = async () => {
    if (!dialog || isLoading) return;

    setIsLoading(true);
    await new Promise((resolve) => window.setTimeout(resolve, 250));

    if (dialog.type === "create") {
      const name = projectName.trim();
      if (name) {
        setProjects((current) => [
          ...current,
          { id: `${Date.now()}`, name, slug: slugifyProjectName(name), access: "owned" },
        ]);
      }
    }

    if (dialog.type === "rename") {
      const name = projectName.trim();
      if (name) {
        setProjects((current) =>
          current.map((project) =>
            project.id === dialog.project.id
              ? { ...project, name, slug: slugifyProjectName(name) }
              : project,
          ),
        );
      }
    }

    if (dialog.type === "delete") {
      setProjects((current) => current.filter((project) => project.id !== dialog.project.id));
    }

    setIsLoading(false);
    setDialog(null);
  };

  return {
    closeDialog,
    dialog,
    isLoading,
    openCreateDialog,
    openDeleteDialog,
    openRenameDialog,
    projectName,
    projects,
    setProjectName,
    submitDialog,
  };
}
