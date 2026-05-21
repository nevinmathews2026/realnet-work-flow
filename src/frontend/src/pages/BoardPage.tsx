import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Component,
  type ErrorInfo,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { toast } from "sonner";

// ── Error Boundary ─────────────────────────────────────────────────
class BoardErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean; errorMessage: string }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, errorMessage: error.message };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("[BoardPage] Error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center h-full gap-4 text-center p-8">
          <div className="text-5xl">🎨</div>
          <h2 className="text-xl font-semibold text-foreground">
            Board encountered an error
          </h2>
          <p className="text-muted-foreground text-sm max-w-sm">
            {this.state.errorMessage}
          </p>
          <Button
            variant="outline"
            onClick={() => this.setState({ hasError: false, errorMessage: "" })}
          >
            Try again
          </Button>
        </div>
      );
    }
    return this.props.children;
  }
}

// ── Types ─────────────────────────────────────────────────────────
type Tool = "brush" | "eraser" | "text";

interface TextInput {
  x: number;
  y: number;
  value: string;
  active: boolean;
}

const STORAGE_KEY = "rnwf_board_drawing_v1";
const MAX_UNDO = 20;

const PRESET_COLORS = [
  "#1a1a2e",
  "#e94560",
  "#0f3460",
  "#533483",
  "#2d6a4f",
  "#40916c",
  "#f4a261",
  "#e76f51",
  "#023e8a",
  "#48cae4",
  "#ffffff",
  "#f8f9fa",
];

function BoardCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDrawingRef = useRef(false);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const undoStackRef = useRef<ImageData[]>([]);
  const redoStackRef = useRef<ImageData[]>([]);

  const [tool, setTool] = useState<Tool>("brush");
  const [color, setColor] = useState("#1a1a2e");
  const [strokeWidth, setStrokeWidth] = useState(4);
  const [textInput, setTextInput] = useState<TextInput | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);

  // ── Canvas setup ────────────────────────────────────────────────
  const getCtx = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    return canvas.getContext("2d");
  }, []);

  const saveSnapshot = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = getCtx();
    if (!canvas || !ctx) return;
    const snap = ctx.getImageData(0, 0, canvas.width, canvas.height);
    undoStackRef.current = [
      ...undoStackRef.current.slice(-(MAX_UNDO - 1)),
      snap,
    ];
    redoStackRef.current = [];
    setCanUndo(undoStackRef.current.length > 0);
    setCanRedo(false);
  }, [getCtx]);

  const persistToStorage = useCallback(() => {
    try {
      const canvas = canvasRef.current;
      if (!canvas) return;
      localStorage.setItem(STORAGE_KEY, canvas.toDataURL("image/png"));
    } catch {
      // storage full — silent fail
    }
  }, []);

  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const rect = container.getBoundingClientRect();
    const w = Math.max(rect.width, 400);
    const h = Math.max(rect.height, 400);

    // preserve existing drawing if re-sizing
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Load from storage first
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const img = new Image();
      img.onload = () => {
        canvas.width = w;
        canvas.height = h;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0);
      };
      img.src = saved;
    } else {
      canvas.width = w;
      canvas.height = h;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, w, h);
    }
  }, []);

  useEffect(() => {
    initCanvas();
    // Handle window resize — keep canvas filling the container
    const onResize = () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;
      const rect = container.getBoundingClientRect();
      const w = Math.max(rect.width, 400);
      const h = Math.max(rect.height, 400);
      if (canvas.width === w && canvas.height === h) return;
      // Preserve existing drawing across resize
      const dataURL = canvas.toDataURL("image/png");
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      canvas.width = w;
      canvas.height = h;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, w, h);
      const img = new Image();
      img.onload = () => ctx.drawImage(img, 0, 0);
      img.src = dataURL;
    };
    const ro = new ResizeObserver(onResize);
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, [initCanvas]);

  // ── Pointer helpers ─────────────────────────────────────────────
  const getPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  // ── Drawing ─────────────────────────────────────────────────────
  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (tool === "text") {
      const pos = getPos(e);
      setTextInput({ x: pos.x, y: pos.y, value: "", active: true });
      return;
    }
    saveSnapshot();
    isDrawingRef.current = true;
    lastPosRef.current = getPos(e);
    (e.target as HTMLCanvasElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const ctx = getCtx();
    if (!ctx || !lastPosRef.current) return;
    const pos = getPos(e);

    ctx.beginPath();
    ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.lineWidth = tool === "eraser" ? strokeWidth * 4 : strokeWidth;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = tool === "eraser" ? "#ffffff" : color;
    ctx.stroke();
    lastPosRef.current = pos;
  };

  const onPointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPosRef.current = null;
    persistToStorage();
  };

  // ── Text tool ────────────────────────────────────────────────────
  const commitText = useCallback(() => {
    if (!textInput || !textInput.value.trim()) {
      setTextInput(null);
      return;
    }
    saveSnapshot();
    const ctx = getCtx();
    if (ctx) {
      ctx.font = `${strokeWidth * 4 + 8}px sans-serif`;
      ctx.fillStyle = color;
      ctx.fillText(textInput.value, textInput.x, textInput.y);
    }
    setTextInput(null);
    persistToStorage();
  }, [textInput, saveSnapshot, getCtx, color, strokeWidth, persistToStorage]);

  // ── Undo / Redo ──────────────────────────────────────────────────
  const undo = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = getCtx();
    if (!canvas || !ctx || undoStackRef.current.length === 0) return;
    const current = ctx.getImageData(0, 0, canvas.width, canvas.height);
    redoStackRef.current = [...redoStackRef.current, current];
    const prev = undoStackRef.current[undoStackRef.current.length - 1];
    undoStackRef.current = undoStackRef.current.slice(0, -1);
    ctx.putImageData(prev, 0, 0);
    setCanUndo(undoStackRef.current.length > 0);
    setCanRedo(true);
    persistToStorage();
  }, [getCtx, persistToStorage]);

  const redo = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = getCtx();
    if (!canvas || !ctx || redoStackRef.current.length === 0) return;
    const current = ctx.getImageData(0, 0, canvas.width, canvas.height);
    undoStackRef.current = [...undoStackRef.current, current];
    const next = redoStackRef.current[redoStackRef.current.length - 1];
    redoStackRef.current = redoStackRef.current.slice(0, -1);
    ctx.putImageData(next, 0, 0);
    setCanUndo(true);
    setCanRedo(redoStackRef.current.length > 0);
    persistToStorage();
  }, [getCtx, persistToStorage]);

  // ── Clear ────────────────────────────────────────────────────────
  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = getCtx();
    if (!canvas || !ctx) return;
    saveSnapshot();
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setShowClearConfirm(false);
    persistToStorage();
    toast.success("Canvas cleared");
  }, [getCtx, saveSnapshot, persistToStorage]);

  // ── Export ────────────────────────────────────────────────────────
  const exportPNG = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = `board-${Date.now()}.png`;
    a.click();
    toast.success("Drawing exported!");
  }, []);

  // ── Keyboard shortcuts ───────────────────────────────────────────
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      )
        return;
      if ((e.ctrlKey || e.metaKey) && e.key === "z" && !e.shiftKey) undo();
      if (
        (e.ctrlKey || e.metaKey) &&
        (e.key === "y" || (e.key === "z" && e.shiftKey))
      )
        redo();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [undo, redo]);

  // ── Cursor ───────────────────────────────────────────────────────
  const cursor =
    tool === "eraser" ? "cell" : tool === "text" ? "text" : "crosshair";

  return (
    <div className="flex flex-col h-full" data-ocid="board.page">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2 px-4 py-2.5 border-b border-border bg-card shadow-sm">
        {/* Tool selector */}
        <div className="flex items-center gap-1 bg-muted/50 rounded-lg p-0.5">
          {(["brush", "eraser", "text"] as Tool[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTool(t)}
              data-ocid={`board.tool_${t}`}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                tool === t
                  ? "bg-background shadow-sm text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              title={
                t === "brush"
                  ? "Brush (draw)"
                  : t === "eraser"
                    ? "Eraser"
                    : "Text tool"
              }
            >
              {t === "brush"
                ? "✏️ Brush"
                : t === "eraser"
                  ? "🧹 Eraser"
                  : "✍️ Text"}
            </button>
          ))}
        </div>

        {/* Stroke width */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="hidden sm:inline">Size</span>
          <input
            type="range"
            min={1}
            max={20}
            value={strokeWidth}
            onChange={(e) => setStrokeWidth(Number(e.target.value))}
            className="w-20 accent-primary"
            data-ocid="board.stroke_width"
            title={`Stroke width: ${strokeWidth}px`}
          />
          <span className="w-6 text-center font-mono">{strokeWidth}</span>
        </div>

        {/* Color palette */}
        <div className="flex items-center gap-1 flex-wrap">
          {PRESET_COLORS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              data-ocid="board.color_preset"
              title={c}
              className={`h-5 w-5 rounded-full border-2 transition-transform hover:scale-110 ${
                color === c ? "border-primary scale-110" : "border-border"
              }`}
              style={{ backgroundColor: c }}
            />
          ))}
          {/* Custom color */}
          <label title="Custom color" className="relative cursor-pointer">
            <span className="sr-only">Custom color</span>
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="h-5 w-5 rounded-full border-2 border-dashed border-border cursor-pointer opacity-0 absolute inset-0"
              data-ocid="board.custom_color"
            />
            <div
              className="h-5 w-5 rounded-full border-2 border-dashed border-border flex items-center justify-center text-[8px]"
              style={{ backgroundColor: color }}
            >
              +
            </div>
          </label>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 ml-auto">
          <Button
            variant="ghost"
            size="sm"
            onClick={undo}
            disabled={!canUndo}
            data-ocid="board.undo_button"
            title="Undo (Ctrl+Z)"
            className="h-7 px-2 text-xs"
          >
            ↩ Undo
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={redo}
            disabled={!canRedo}
            data-ocid="board.redo_button"
            title="Redo (Ctrl+Y)"
            className="h-7 px-2 text-xs"
          >
            ↪ Redo
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowClearConfirm(true)}
            data-ocid="board.clear_button"
            className="h-7 px-2 text-xs text-destructive hover:text-destructive"
          >
            🗑 Clear
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={exportPNG}
            data-ocid="board.export_button"
            className="h-7 px-2 text-xs"
          >
            ⬇ Export
          </Button>
        </div>
      </div>

      {/* Canvas area */}
      <div
        ref={containerRef}
        className="flex-1 overflow-hidden relative bg-muted/20"
        data-ocid="board.canvas_target"
      >
        <canvas
          ref={canvasRef}
          style={{ cursor, touchAction: "none", display: "block" }}
          className="absolute inset-0 shadow-inner"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
        />

        {/* Inline text input overlay */}
        {textInput?.active && (
          <input
            type="text"
            value={textInput.value}
            onChange={(e) =>
              setTextInput((t) => (t ? { ...t, value: e.target.value } : null))
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") commitText();
              if (e.key === "Escape") setTextInput(null);
            }}
            onBlur={commitText}
            className="absolute z-10 bg-transparent border-b border-primary outline-none text-foreground font-sans"
            style={{
              left: textInput.x,
              top: textInput.y - 20,
              fontSize: `${strokeWidth * 4 + 8}px`,
              color,
              minWidth: 80,
            }}
            data-ocid="board.text_input"
            placeholder="Type here…"
            // biome-ignore lint/a11y/noAutofocus: user placed text cursor here intentionally
            autoFocus
          />
        )}
      </div>

      {/* Clear confirm dialog */}
      <Dialog open={showClearConfirm} onOpenChange={setShowClearConfirm}>
        <DialogContent data-ocid="board.clear_dialog">
          <DialogHeader>
            <DialogTitle>Clear canvas?</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            This will permanently erase everything on the canvas. This action
            cannot be undone after clearing.
          </p>
          <DialogFooter>
            <Button
              variant="ghost"
              onClick={() => setShowClearConfirm(false)}
              data-ocid="board.clear_cancel_button"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={clearCanvas}
              data-ocid="board.clear_confirm_button"
            >
              Yes, clear it
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function BoardPage() {
  return (
    <BoardErrorBoundary>
      <BoardCanvas />
    </BoardErrorBoundary>
  );
}
