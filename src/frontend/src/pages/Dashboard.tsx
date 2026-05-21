import { ToolCard } from "@/components/ToolCard";
import { useFavorites } from "@/hooks/useBackend";
import { encryptedStorage } from "@/lib/storage";
import { ALL_TOOLS, TOOL_SECTIONS } from "@/lib/toolRegistry";
import { useAppStore } from "@/store/useAppStore";
import useProfileStore from "@/stores/profileStore";
import { Link, useNavigate } from "@tanstack/react-router";
import { Clock, Star } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";

const RECENT_KEY = "rnwf:recent-tools";
const MAX_RECENT = 4;

function useRecentTools() {
  const [recent, setRecent] = useState<string[]>([]);

  useEffect(() => {
    encryptedStorage.get<string[]>(RECENT_KEY).then((val) => {
      if (val) setRecent(val);
    });
  }, []);

  const trackVisit = useCallback((toolId: string) => {
    setRecent((prev) => {
      const next = [toolId, ...prev.filter((id) => id !== toolId)].slice(
        0,
        MAX_RECENT,
      );
      encryptedStorage.set(RECENT_KEY, next);
      return next;
    });
  }, []);

  return { recent, trackVisit };
}

export default function Dashboard() {
  const { preferences } = useAppStore();
  const { data: favorites = [] } = useFavorites();
  const { data: profileData } = useProfileStore();
  const profile = profileData.profile;
  const navigate = useNavigate();
  const { recent, trackVisit } = useRecentTools();
  const [order, setOrder] = useState<string[]>(() =>
    ALL_TOOLS.map((t) => t.id),
  );
  const [dragging, setDragging] = useState<string | null>(null);

  const favTools = ALL_TOOLS.filter((t) => favorites.includes(t.id));
  const recentTools = recent
    .map((id) => ALL_TOOLS.find((t) => t.id === id))
    .filter(Boolean) as typeof ALL_TOOLS;

  const handleDragStart = useCallback((_e: React.DragEvent, id: string) => {
    setDragging(id);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent, targetId: string) => {
      e.preventDefault();
      if (!dragging || dragging === targetId) {
        setDragging(null);
        return;
      }
      setOrder((prev) => {
        const next = [...prev];
        const from = next.indexOf(dragging);
        const to = next.indexOf(targetId);
        next.splice(from, 1);
        next.splice(to, 0, dragging);
        return next;
      });
      setDragging(null);
    },
    [dragging],
  );

  const orderedTools = order
    .map((id) => ALL_TOOLS.find((t) => t.id === id))
    .filter(Boolean) as typeof ALL_TOOLS;

  const toolsBySection = TOOL_SECTIONS.map((s) => ({
    ...s,
    orderedTools: orderedTools.filter((t) => t.section === s.key),
  }));

  const initials = profile.displayName
    .split(" ")
    .map((w: string) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 18) return "Good afternoon";
    return "Good evening";
  })();

  return (
    <div className="p-6 space-y-8" data-ocid="dashboard.page">
      {/* Page title */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-start justify-between gap-4 flex-wrap"
      >
        <div>
          <h1 className="font-display text-2xl font-bold gradient-text">
            {greeting}, {profile.displayName.split(" ")[0]} 👋
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            {preferences.activeWorkspace
              ? `Active workspace: ${preferences.activeWorkspace}`
              : "All your tools, in one place"}
          </p>
        </div>
        <Link
          to="/profile"
          className="shrink-0 h-11 w-11 rounded-full overflow-hidden border border-border hover:border-primary/60 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          data-ocid="dashboard.profile_link"
        >
          {profile.photoBase64 ? (
            <img
              src={profile.photoBase64}
              alt={profile.displayName}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full gradient-bg flex items-center justify-center">
              <span className="font-display text-sm font-bold text-white">
                {initials}
              </span>
            </div>
          )}
        </Link>
      </motion.div>

      {/* Recent Tools */}
      {recentTools.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          data-ocid="dashboard.recent_section"
        >
          <div className="flex items-center gap-2 mb-3">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <h2 className="font-display font-semibold text-sm text-foreground">
              Recently Used
            </h2>
            <span className="text-xs text-muted-foreground ml-1">
              ({recentTools.length})
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {recentTools.map((tool) => {
              const Icon = tool.icon;
              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => {
                    trackVisit(tool.id);
                    navigate({ to: tool.path });
                  }}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-card text-sm hover:border-primary/40 hover:bg-primary/5 hover:text-primary transition-smooth"
                  data-ocid={`dashboard.recent.${tool.id}`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tool.name}
                </button>
              );
            })}
          </div>
        </motion.section>
      )}

      {/* Favorites */}
      {favTools.length > 0 && (
        <section data-ocid="dashboard.favorites_section">
          <div className="flex items-center gap-2 mb-4">
            <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
            <h2 className="font-display font-semibold text-sm text-foreground">
              Pinned Favorites
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
            {favTools.map((tool, i) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                index={i}
                draggable
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
              />
            ))}
          </div>
        </section>
      )}

      {/* Tool Sections */}
      {toolsBySection.map((section, si) => (
        <motion.section
          key={section.key}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: si * 0.07 }}
          data-ocid={`dashboard.section.${section.key}`}
          className="rounded-2xl border border-border/40 bg-card/30 p-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="p-1.5 rounded-lg bg-primary/10 text-primary">
              {section.icon}
            </div>
            <h2 className="font-display font-semibold text-sm text-foreground">
              {section.label}
            </h2>
            <span className="ml-auto text-xs font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
              {section.orderedTools.length} tools
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3">
            {section.orderedTools.map((tool, i) => (
              <button
                key={tool.id}
                type="button"
                onClick={() => trackVisit(tool.id)}
                className="contents"
              >
                <ToolCard
                  tool={tool}
                  index={si * 10 + i}
                  draggable
                  onDragStart={handleDragStart}
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                />
              </button>
            ))}
          </div>
        </motion.section>
      ))}

      {/* Footer */}
      <footer className="border-t border-border/50 pt-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()}. Built with love using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-foreground transition-smooth"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
