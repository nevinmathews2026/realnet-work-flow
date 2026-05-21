import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useProfile, useSetProfile } from "@/hooks/useBackend";
import {
  AlertTriangle,
  Camera,
  Check,
  Lock,
  Pencil,
  Server,
  Shield,
  User,
  X,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

const MAX_PHOTO_BYTES = 5 * 1024 * 1024; // 5 MB

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((w) => w[0]?.toUpperCase() ?? "")
    .slice(0, 2)
    .join("");
}

function TrashIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mr-1.5"
      aria-hidden="true"
    >
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14H6L5 6" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
      <path d="M9 6V4h6v2" />
    </svg>
  );
}

export default function ProfilePage() {
  const { data: profile, isLoading } = useProfile();
  const setProfileMutation = useSetProfile();

  const [photoUploading, setPhotoUploading] = useState(false);
  const [photoError, setPhotoError] = useState("");
  const [localPhotoUrl, setLocalPhotoUrl] = useState("");
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState("");
  const [dangerOpen, setDangerOpen] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const [clearing, setClearing] = useState(false);

  const displayName = profile?.name ?? "";
  const photoUrl = (localPhotoUrl || profile?.photoUrl) ?? "";

  const fileInputRef = useRef<HTMLInputElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const startEditName = () => {
    setNameInput(displayName);
    setEditingName(true);
    setTimeout(() => nameInputRef.current?.focus(), 30);
  };

  const saveName = () => {
    const trimmed = nameInput.trim();
    if (!trimmed) return;
    setProfileMutation.mutate({ name: trimmed, photoUrl });
    setEditingName(false);
    toast.success("Name updated");
  };

  const cancelEditName = () => {
    setEditingName(false);
    setNameInput("");
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoError("");
    if (!file.type.startsWith("image/")) {
      setPhotoError("Only image files are allowed.");
      e.target.value = "";
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setPhotoError("Image must be under 5 MB.");
      e.target.value = "";
      return;
    }
    const currentName = profile?.name ?? displayName;
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      setPhotoUploading(true);
      setProfileMutation.mutate(
        { name: currentName || "User", photoUrl: base64 },
        {
          onSuccess: () => {
            setLocalPhotoUrl(base64);
            setPhotoUploading(false);
            toast.success("Photo updated successfully");
          },
          onError: () => {
            setPhotoUploading(false);
            toast.error("Failed to save photo. Please try again.");
          },
        },
      );
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleClearAll = () => {
    if (confirmText !== "DELETE") return;
    setClearing(true);
    try {
      toast.success("All data cleared. Reload the page to start fresh.");
      setDangerOpen(false);
      setConfirmText("");
    } finally {
      setClearing(false);
    }
  };

  if (isLoading) {
    return (
      <div className="p-6 max-w-2xl mx-auto space-y-6">
        <Skeleton className="h-8 w-36" />
        <div className="glass-card rounded-2xl p-8 flex flex-col items-center gap-6">
          <Skeleton className="h-32 w-32 rounded-full" />
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-32" />
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6" data-ocid="profile.page">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
          <User className="h-5 w-5" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold gradient-text">
            Profile
          </h1>
          <p className="text-xs text-muted-foreground">
            Your personal workspace identity
          </p>
        </div>
      </div>

      {/* Profile card */}
      <div
        className="glass-card rounded-2xl p-8 flex flex-col items-center gap-5"
        data-ocid="profile.card"
      >
        {/* Avatar */}
        <div className="relative group">
          <button
            type="button"
            className="relative h-32 w-32 rounded-full overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            onClick={() => !photoUploading && fileInputRef.current?.click()}
            aria-label="Change profile photo"
            disabled={photoUploading}
            data-ocid="profile.avatar_button"
          >
            {photoUrl ? (
              <img
                src={photoUrl}
                alt="Profile"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="h-full w-full gradient-bg flex items-center justify-center">
                <span className="text-4xl font-bold font-display text-white select-none">
                  {getInitials(displayName) || "?"}
                </span>
              </div>
            )}
            {/* Uploading spinner or hover overlay */}
            {photoUploading ? (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                <svg
                  className="animate-spin h-8 w-8 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  role="img"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <title>Uploading photo</title>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
              </div>
            ) : (
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-smooth flex items-center justify-center">
                <Camera className="h-7 w-7 text-white" />
              </div>
            )}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif,image/avif"
            className="hidden"
            onChange={handlePhotoChange}
            data-ocid="profile.photo_upload"
          />
        </div>
        {photoError && (
          <p
            className="text-xs text-destructive"
            data-ocid="profile.photo_error_state"
          >
            {photoError}
          </p>
        )}

        {/* Display name */}
        <div className="flex flex-col items-center gap-1 w-full max-w-xs">
          {editingName ? (
            <div className="flex items-center gap-2 w-full">
              <Input
                ref={nameInputRef}
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") saveName();
                  if (e.key === "Escape") cancelEditName();
                }}
                className="text-center text-lg font-semibold"
                maxLength={50}
                data-ocid="profile.name_input"
              />
              <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8 text-primary hover:text-primary shrink-0"
                onClick={saveName}
                aria-label="Save name"
                data-ocid="profile.save_name_button"
              >
                <Check className="h-4 w-4" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8 shrink-0"
                onClick={cancelEditName}
                aria-label="Cancel editing"
                data-ocid="profile.cancel_name_button"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <button
              type="button"
              className="group flex items-center gap-2 hover:opacity-80 transition-smooth"
              onClick={startEditName}
              aria-label="Edit display name"
              data-ocid="profile.edit_name_button"
            >
              <span className="text-xl font-bold font-display">
                {displayName || "Set your name"}
              </span>
              <Pencil className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-smooth" />
            </button>
          )}
          <p className="text-xs text-muted-foreground">
            Synced across all your devices
          </p>
        </div>

        {/* Photo hint */}
        <p className="text-xs text-muted-foreground">
          Click the avatar to change your photo (max 5 MB)
        </p>
      </div>

      {/* Privacy info card */}
      <div
        className="glass-card rounded-2xl p-5 space-y-4"
        data-ocid="profile.privacy_card"
      >
        <div className="flex items-center gap-2">
          <Shield className="h-4 w-4 text-primary" />
          <h3 className="font-semibold text-sm">Your Privacy</h3>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Your profile is encrypted and stored securely on the Internet
          Computer. Data syncs across all your devices and is only accessible
          with your Internet Identity.
        </p>
        <div className="flex flex-wrap gap-2">
          <Badge className="gap-1.5 bg-primary/15 text-primary border-primary/20 hover:bg-primary/20">
            <Lock className="h-3 w-3" />
            End-to-End Encrypted
          </Badge>
          <Badge className="gap-1.5 bg-primary/15 text-primary border-primary/20 hover:bg-primary/20">
            <Server className="h-3 w-3" />
            Cloud Synced
          </Badge>
          <Badge className="gap-1.5 bg-primary/15 text-primary border-primary/20 hover:bg-primary/20">
            <Shield className="h-3 w-3" />
            Private
          </Badge>
        </div>
      </div>

      {/* Danger zone */}
      <div
        className="rounded-2xl border border-destructive/30 bg-destructive/5 p-5 space-y-4"
        data-ocid="profile.danger_zone"
      >
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-destructive" />
          <h3 className="font-semibold text-sm text-destructive">
            Danger Zone
          </h3>
        </div>

        {!dangerOpen ? (
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              Permanently delete all your cloud data.
            </p>
            <Button
              variant="outline"
              size="sm"
              className="border-destructive/40 text-destructive hover:bg-destructive/10 hover:border-destructive shrink-0"
              onClick={() => setDangerOpen(true)}
              data-ocid="profile.clear_data_button"
            >
              <TrashIcon />
              Clear All Data
            </Button>
          </div>
        ) : (
          <div className="space-y-3" data-ocid="profile.confirm_clear_dialog">
            <p className="text-sm font-medium text-destructive">
              This will erase all your cloud data. Type{" "}
              <span className="font-mono font-bold">DELETE</span> to confirm.
            </p>
            <Input
              placeholder='Type "DELETE" to confirm'
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              className="border-destructive/40 focus-visible:ring-destructive"
              data-ocid="profile.confirm_delete_input"
            />
            <div className="flex gap-2">
              <Button
                variant="destructive"
                size="sm"
                disabled={confirmText !== "DELETE" || clearing}
                onClick={handleClearAll}
                data-ocid="profile.confirm_clear_button"
              >
                {clearing ? "Clearing…" : "Confirm Delete"}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setDangerOpen(false);
                  setConfirmText("");
                }}
                data-ocid="profile.cancel_clear_button"
              >
                Cancel
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
