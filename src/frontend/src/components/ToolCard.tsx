import { useFavorites, useSetFavorites } from "@/hooks/useBackend";
import type { ToolDef } from "@/lib/toolRegistry";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { Star } from "lucide-react";

interface ToolCardProps {
  tool: ToolDef;
  draggable?: boolean;
  onDragStart?: (e: React.DragEvent, id: string) => void;
  onDragOver?: (e: React.DragEvent) => void;
  onDrop?: (e: React.DragEvent, id: string) => void;
  index: number;
}

export function ToolCard({
  tool,
  draggable,
  onDragStart,
  onDragOver,
  onDrop,
  index,
}: ToolCardProps) {
  const { data: favorites = [] } = useFavorites();
  const setFavorites = useSetFavorites();
  const isFav = favorites.includes(tool.id);
  const Icon = tool.icon;

  return (
    <div
      draggable={draggable}
      onDragStart={draggable ? (e) => onDragStart?.(e, tool.id) : undefined}
      onDragOver={draggable ? onDragOver : undefined}
      onDrop={draggable ? (e) => onDrop?.(e, tool.id) : undefined}
      className={cn(
        "glass-card card-hover rounded-xl p-4 flex flex-col gap-3 relative group cursor-grab active:cursor-grabbing",
        "animate-fade-in",
      )}
      style={{ animationDelay: `${index * 40}ms` }}
      data-ocid={`tool_card.item.${index + 1}`}
    >
      {/* Favorite toggle */}
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          const newFavs = isFav
            ? favorites.filter((f) => f !== tool.id)
            : [...favorites, tool.id];
          setFavorites.mutate(newFavs);
        }}
        className={cn(
          "absolute top-2.5 right-2.5 p-1 rounded-md opacity-0 group-hover:opacity-100 transition-smooth",
          isFav
            ? "opacity-100 text-yellow-400"
            : "text-muted-foreground hover:text-yellow-400",
        )}
        aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
        data-ocid={`tool_card.favorite_toggle.${index + 1}`}
      >
        <Star className={cn("h-3.5 w-3.5", isFav && "fill-yellow-400")} />
      </button>

      <Link to={tool.path} className="flex flex-col gap-3 flex-1">
        {/* Icon */}
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-smooth group-hover:bg-primary/20">
          <Icon className="h-5 w-5" />
        </div>
        {/* Text */}
        <div className="min-w-0">
          <p className="font-display font-semibold text-sm text-foreground leading-tight">
            {tool.name}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed line-clamp-2">
            {tool.description}
          </p>
        </div>
      </Link>
    </div>
  );
}
