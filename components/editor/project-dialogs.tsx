"use client";

import { useEffect, useRef } from "react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ProjectDialog, slugifyProjectName } from "@/hooks/use-project-dialogs";

interface ProjectDialogsProps {
  dialog: ProjectDialog;
  isLoading: boolean;
  projectName: string;
  onClose: () => void;
  onNameChange: (name: string) => void;
  onSubmit: () => void;
}

export function ProjectDialogs({ dialog, isLoading, projectName, onClose, onNameChange, onSubmit }: ProjectDialogsProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (dialog?.type === "rename") inputRef.current?.focus();
  }, [dialog]);

  return (
    <Dialog open={dialog !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        {dialog?.type === "create" && (
          <form onSubmit={(event) => { event.preventDefault(); onSubmit(); }}>
            <DialogHeader>
              <DialogTitle>Create Project</DialogTitle>
              <DialogDescription>Give your new architecture workspace a name.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-2 py-4">
              <label className="text-sm font-medium" htmlFor="create-project-name">Project name</label>
              <Input id="create-project-name" autoFocus value={projectName} onChange={(event) => onNameChange(event.target.value)} placeholder="My project" ref={inputRef} />
              <p className="text-xs text-muted-foreground">Slug: {slugifyProjectName(projectName) || "project-slug"}</p>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
              <Button disabled={!projectName.trim() || isLoading} type="submit">Create Project</Button>
            </DialogFooter>
          </form>
        )}

        {dialog?.type === "rename" && (
          <form onSubmit={(event) => { event.preventDefault(); onSubmit(); }}>
            <DialogHeader>
              <DialogTitle>Rename Project</DialogTitle>
              <DialogDescription>Rename <span className="font-medium text-foreground">{dialog.project.name}</span>.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-2 py-4">
              <label className="text-sm font-medium" htmlFor="rename-project-name">Project name</label>
              <Input id="rename-project-name" value={projectName} onChange={(event) => onNameChange(event.target.value)} ref={inputRef} />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
              <Button disabled={!projectName.trim() || isLoading} type="submit">Rename Project</Button>
            </DialogFooter>
          </form>
        )}

        {dialog?.type === "delete" && (
          <form onSubmit={(event) => { event.preventDefault(); onSubmit(); }}>
            <DialogHeader>
              <DialogTitle>Delete Project</DialogTitle>
              <DialogDescription>Are you sure you want to delete <span className="font-medium text-foreground">{dialog.project.name}</span>? This action cannot be undone.</DialogDescription>
            </DialogHeader>
            <DialogFooter className="pt-4">
              <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
              <Button disabled={isLoading} type="submit" variant="destructive">Delete Project</Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
