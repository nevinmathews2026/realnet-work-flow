import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";

const WALLPAPERS = [
  { id: "wallpaper-none", label: "None", preview: "bg-muted" },
  {
    id: "wallpaper-cosmic",
    label: "Cosmic",
    preview: "bg-gradient-to-br from-purple-900/40 to-blue-900/30",
  },
  {
    id: "wallpaper-ocean",
    label: "Ocean",
    preview: "bg-gradient-to-br from-cyan-900/40 to-blue-800/30",
  },
  {
    id: "wallpaper-forest",
    label: "Forest",
    preview: "bg-gradient-to-br from-green-900/40 to-emerald-800/30",
  },
  {
    id: "wallpaper-sunset",
    label: "Sunset",
    preview: "bg-gradient-to-br from-orange-800/40 to-rose-800/30",
  },
  {
    id: "wallpaper-aurora",
    label: "Aurora",
    preview: "bg-gradient-to-br from-teal-800/40 to-violet-800/30",
  },
  {
    id: "wallpaper-galaxy",
    label: "Galaxy",
    preview: "bg-gradient-to-br from-indigo-950/50 to-blue-950/30",
  },
  {
    id: "wallpaper-rose",
    label: "Rose",
    preview: "bg-gradient-to-br from-rose-900/40 to-pink-800/30",
  },
];

export function WallpaperSelector() {
  const { preferences, setPreferences } = useAppStore();
  const selected = preferences.wallpaper;

  return (
    <div>
      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
        Wallpaper
      </p>
      <div className="grid grid-cols-4 gap-2" data-ocid="wallpaper.grid">
        {WALLPAPERS.map((w) => (
          <button
            key={w.id}
            type="button"
            onClick={() => setPreferences({ wallpaper: w.id })}
            className={cn(
              "flex flex-col items-center gap-1 rounded-lg p-1 border-2 transition-smooth",
              selected === w.id
                ? "border-primary"
                : "border-transparent hover:border-border",
            )}
            data-ocid={`wallpaper.option.${w.id}`}
          >
            <div className={cn("h-12 w-full rounded-md", w.preview)} />
            <span className="text-[10px] text-muted-foreground">{w.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
