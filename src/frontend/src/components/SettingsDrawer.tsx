import { Theme } from "@/backend";
import { WallpaperSelector } from "@/components/WallpaperSelector";
import { WorkspaceManager } from "@/components/WorkspaceManager";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { usePreferences, useSetPreferences } from "@/hooks/useBackend";
import { useAppStore } from "@/store/useAppStore";
import type { ThemeMode } from "@/store/useAppStore";
import { Moon, MoonStar, Sun, X } from "lucide-react";

const THEMES: {
  id: ThemeMode;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "light", label: "Light", Icon: Sun },
  { id: "dark", label: "Dark", Icon: Moon },
  { id: "night", label: "Night", Icon: MoonStar },
];

export function SettingsDrawer() {
  const {
    settingsOpen,
    setSettingsOpen,
    preferences: localPrefs,
    setPreferences: setLocalPrefs,
  } = useAppStore();
  const { data: cloudPrefs } = usePreferences();
  const setCloudPrefs = useSetPreferences();
  // Merge: cloud prefs win for theme/accent/wallpaper, local store for activeWorkspace
  const preferences = {
    ...localPrefs,
    ...(cloudPrefs
      ? {
          theme: cloudPrefs.theme,
          accentColor: cloudPrefs.accentColor,
          wallpaper: cloudPrefs.wallpaper,
        }
      : {}),
  };

  if (!settingsOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-background/60 backdrop-blur-sm"
        onClick={() => setSettingsOpen(false)}
        onKeyDown={(e) => e.key === "Escape" && setSettingsOpen(false)}
        tabIndex={-1}
        aria-hidden
      />
      {/* Panel */}
      <dialog
        className="fixed right-0 top-0 z-50 h-full w-80 border-l border-border bg-card shadow-xl flex flex-col animate-slide-in-right m-0 p-0 max-h-full max-w-none"
        aria-modal="true"
        aria-label="Settings"
        data-ocid="settings.dialog"
        open
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="font-display font-semibold text-sm">Settings</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSettingsOpen(false)}
            aria-label="Close settings"
            data-ocid="settings.close_button"
            className="h-7 w-7"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto scrollbar-thin p-4 space-y-5">
          {/* Theme */}
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              Theme
            </p>
            <div className="flex gap-2" data-ocid="settings.theme_selector">
              {THEMES.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setLocalPrefs({ theme: id });
                    const themeEnumMap: Record<string, Theme> = {
                      dark: Theme.dark,
                      light: Theme.light,
                      night: Theme.night,
                    };
                    setCloudPrefs.mutate({
                      theme: themeEnumMap[id] ?? Theme.dark,
                      accentColor: preferences.accentColor,
                      wallpaper: preferences.wallpaper,
                      ...(preferences.activeWorkspace
                        ? { activeWorkspace: preferences.activeWorkspace }
                        : {}),
                    });
                  }}
                  className={`flex-1 flex flex-col items-center gap-1.5 rounded-lg border-2 p-2.5 text-xs transition-smooth ${
                    preferences.theme === id
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border hover:border-border/80 text-muted-foreground hover:text-foreground"
                  }`}
                  data-ocid={`settings.theme_button.${id}`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          <Separator />

          {/* Accent Color */}
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              Accent Color
            </p>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={preferences.accentColor}
                onChange={(e) => {
                  setLocalPrefs({ accentColor: e.target.value });
                  const themeEnumMap: Record<string, Theme> = {
                    dark: Theme.dark,
                    light: Theme.light,
                    night: Theme.night,
                  };
                  setCloudPrefs.mutate({
                    theme: themeEnumMap[preferences.theme] ?? Theme.dark,
                    accentColor: e.target.value,
                    wallpaper: preferences.wallpaper,
                    ...(preferences.activeWorkspace
                      ? { activeWorkspace: preferences.activeWorkspace }
                      : {}),
                  });
                }}
                className="h-9 w-16 cursor-pointer rounded-md border border-border bg-transparent"
                aria-label="Pick accent color"
                data-ocid="settings.accent_color_input"
              />
              <span className="text-sm font-mono text-muted-foreground">
                {preferences.accentColor}
              </span>
            </div>
          </div>

          <Separator />

          {/* Wallpaper */}
          <WallpaperSelector />

          <Separator />

          {/* Workspaces */}
          <WorkspaceManager />
        </div>
      </dialog>
    </>
  );
}
