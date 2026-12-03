"use client";

import { Plus } from "lucide-react";

import { EditorShell } from "@/components/editor/editor-shell";
import { ProjectDialogs } from "@/components/editor/project-dialogs";
import { Button } from "@/components/ui/button";
import { useProjectDialogs } from "@/hooks/use-project-dialogs";

export default function EditorPage() {
  return <ProjectWorkspace />;
}

function ProjectWorkspace() {
  const projectDialogs = useProjectDialogs();

  return (
    <>
      <EditorShell
        onCreateProject={projectDialogs.openCreateDialog}
        onDeleteProject={projectDialogs.openDeleteDialog}
        onRenameProject={projectDialogs.openRenameDialog}
        projects={projectDialogs.projects}
      >
        <main className="flex min-h-[calc(100vh-3.5rem)] items-center justify-center px-6">
          <div className="flex max-w-md flex-col items-center text-center">
            <h1 className="text-2xl font-semibold tracking-tight">Create a project or open an existing one</h1>
            <p className="mt-3 text-sm text-muted-foreground">Start a new architecture workspace, or choose a project from the sidebar.</p>
            <Button className="mt-6" onClick={projectDialogs.openCreateDialog} type="button">
              <Plus aria-hidden="true" className="size-4" />
              New Project
            </Button>
          </div>
        </main>
      </EditorShell>
      <ProjectDialogs
        dialog={projectDialogs.dialog}
        isLoading={projectDialogs.isLoading}
        onClose={projectDialogs.closeDialog}
        onNameChange={projectDialogs.setProjectName}
        onSubmit={projectDialogs.submitDialog}
        projectName={projectDialogs.projectName}
      />
    </>
  );
}
