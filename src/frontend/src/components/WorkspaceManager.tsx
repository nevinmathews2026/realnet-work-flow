import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  useAddWorkspace,
  useDeleteWorkspace,
  useWorkspaces,
} from "@/hooks/useBackend";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";
import { Layers, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function WorkspaceManager() {
  const [name, setName] = useState("");
  const { preferences, setPreferences } = useAppStore();
  const { data: workspaces = [] } = useWorkspaces();
  const addWs = useAddWorkspace();
  const deleteWs = useDeleteWorkspace();

  const handleCreate = async () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    try {
      await addWs.mutateAsync({ name: trimmed, toolLayout: [] });
      setName("");
      toast.success(`Workspace "${trimmed}" created`);
    } catch {
      toast.error("Failed to create workspace");
    }
  };

  const handleDelete = async (id: bigint, wsName: string) => {
    try {
      await deleteWs.mutateAsync(id);
      toast.success(`Workspace "${wsName}" deleted`);
    } catch {
      toast.error("Failed to delete workspace");
    }
  };

  return (
    <div>
      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
        Workspaces
      </p>
      {/* Create */}
      <div className="flex gap-2 mb-3">
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New workspace name"
          onKeyDown={(e) => e.key === "Enter" && handleCreate()}
          className="h-8 text-sm"
          data-ocid="workspace.name_input"
        />
        <Button
          type="button"
          size="sm"
          onClick={handleCreate}
          disabled={!name.trim() || addWs.isPending}
          data-ocid="workspace.create_button"
        >
          <Plus className="h-3.5 w-3.5" />
        </Button>
      </div>
      {/* List */}
      <div className="flex flex-col gap-1.5" data-ocid="workspace.list">
        {workspaces.length === 0 && (
          <p
            className="text-xs text-muted-foreground italic py-2 text-center"
            data-ocid="workspace.empty_state"
          >
            No saved workspaces yet
          </p>
        )}
        {workspaces.map((ws, i) => (
          <div
            key={String(ws.id)}
            className={cn(
              "flex items-center gap-2 rounded-lg px-3 py-2 border text-sm transition-smooth",
              preferences.activeWorkspace === ws.name
                ? "border-primary bg-primary/10 text-primary"
                : "border-border bg-muted/30 text-foreground hover:bg-muted/50",
            )}
            data-ocid={`workspace.item.${i + 1}`}
          >
            <Layers className="h-3.5 w-3.5 shrink-0" />
            <button
              type="button"
              className="flex-1 text-left truncate"
              onClick={() => setPreferences({ activeWorkspace: ws.name })}
              data-ocid={`workspace.activate_button.${i + 1}`}
            >
              {ws.name}
            </button>
            <button
              type="button"
              onClick={() => handleDelete(ws.id, ws.name)}
              className="text-muted-foreground hover:text-destructive transition-smooth"
              aria-label={`Delete workspace ${ws.name}`}
              data-ocid={`workspace.delete_button.${i + 1}`}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
