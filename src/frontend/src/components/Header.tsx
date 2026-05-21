import { SpinningStar } from "@/components/SpinningStar";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/store/useAppStore";
import type { ThemeMode } from "@/store/useAppStore";
import useProfileStore from "@/stores/profileStore";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link } from "@tanstack/react-router";
import { LogOut, Moon, MoonStar, Settings, Sun } from "lucide-react";

const THEME_CYCLE: ThemeMode[] = ["light", "dark", "night"];

export function Header() {
  const { preferences, setPreferences, setSettingsOpen } = useAppStore();
  const { data: profileData } = useProfileStore();
  const { clear: logout } = useInternetIdentity();
  const profile = profileData.profile;
  const theme = preferences.theme;

  const initials = profile.displayName
    .split(" ")
    .map((w: string) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const cycleTheme = () => {
    const idx = THEME_CYCLE.indexOf(theme);
    const next = THEME_CYCLE[(idx + 1) % THEME_CYCLE.length];
    setPreferences({ theme: next });
  };

  const ThemeIcon =
    theme === "light" ? Sun : theme === "dark" ? Moon : MoonStar;

  return (
    <header className="sticky top-0 z-50 flex h-14 items-center justify-between border-b border-border bg-card px-4 shadow-subtle">
      {/* Brand */}
      <div className="flex items-center gap-2.5 min-w-0">
        <SpinningStar size={28} />
        <span className="font-display font-semibold text-sm sm:text-base tracking-tight gradient-text whitespace-nowrap">
          RealNet Work Flow
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          onClick={cycleTheme}
          aria-label={`Switch theme — current: ${theme}`}
          data-ocid="header.theme_toggle"
          className="h-8 w-8 transition-smooth"
        >
          <ThemeIcon className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setSettingsOpen(true)}
          aria-label="Open settings"
          data-ocid="header.settings_button"
          className="h-8 w-8 transition-smooth"
        >
          <Settings className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => logout()}
          aria-label="Sign out"
          data-ocid="header.logout_button"
          className="h-8 w-8 transition-smooth text-muted-foreground hover:text-destructive"
        >
          <LogOut className="h-4 w-4" />
        </Button>
        <Link
          to="/profile"
          aria-label="Go to profile"
          data-ocid="header.profile_avatar"
          className="relative h-8 w-8 rounded-full overflow-hidden border border-border hover:border-primary/60 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring flex-shrink-0"
        >
          {profile.photoBase64 ? (
            <img
              src={profile.photoBase64}
              alt={profile.displayName}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full gradient-bg flex items-center justify-center">
              <span className="font-display text-[10px] font-bold text-white leading-none">
                {initials}
              </span>
            </div>
          )}
        </Link>
      </div>
    </header>
  );
}
