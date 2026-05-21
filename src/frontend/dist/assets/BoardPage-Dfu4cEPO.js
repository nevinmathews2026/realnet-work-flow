import { j as jsxRuntimeExports, r as reactExports, B as Button, m as ue } from "./index-DU2bXrvN.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, e as DialogFooter } from "./dialog-S2BtW_sz.js";
import "./index-XRQXaYTP.js";
import "./index-BmLcfXbI.js";
class BoardErrorBoundary extends reactExports.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, errorMessage: error.message };
  }
  componentDidCatch(error, info) {
    console.error("[BoardPage] Error:", error, info);
  }
  render() {
    if (this.state.hasError) {
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center h-full gap-4 text-center p-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-5xl", children: "🎨" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-semibold text-foreground", children: "Board encountered an error" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-sm", children: this.state.errorMessage }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            onClick: () => this.setState({ hasError: false, errorMessage: "" }),
            children: "Try again"
          }
        )
      ] });
    }
    return this.props.children;
  }
}
const STORAGE_KEY = "rnwf_board_drawing_v1";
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
  "#f8f9fa"
];
function BoardCanvas() {
  const canvasRef = reactExports.useRef(null);
  const containerRef = reactExports.useRef(null);
  const isDrawingRef = reactExports.useRef(false);
  const lastPosRef = reactExports.useRef(null);
  const undoStackRef = reactExports.useRef([]);
  const redoStackRef = reactExports.useRef([]);
  const [tool, setTool] = reactExports.useState("brush");
  const [color, setColor] = reactExports.useState("#1a1a2e");
  const [strokeWidth, setStrokeWidth] = reactExports.useState(4);
  const [textInput, setTextInput] = reactExports.useState(null);
  const [showClearConfirm, setShowClearConfirm] = reactExports.useState(false);
  const [canUndo, setCanUndo] = reactExports.useState(false);
  const [canRedo, setCanRedo] = reactExports.useState(false);
  const getCtx = reactExports.useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    return canvas.getContext("2d");
  }, []);
  const saveSnapshot = reactExports.useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = getCtx();
    if (!canvas || !ctx) return;
    const snap = ctx.getImageData(0, 0, canvas.width, canvas.height);
    undoStackRef.current = [
      ...undoStackRef.current.slice(-19),
      snap
    ];
    redoStackRef.current = [];
    setCanUndo(undoStackRef.current.length > 0);
    setCanRedo(false);
  }, [getCtx]);
  const persistToStorage = reactExports.useCallback(() => {
    try {
      const canvas = canvasRef.current;
      if (!canvas) return;
      localStorage.setItem(STORAGE_KEY, canvas.toDataURL("image/png"));
    } catch {
    }
  }, []);
  const initCanvas = reactExports.useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const rect = container.getBoundingClientRect();
    const w = Math.max(rect.width, 400);
    const h = Math.max(rect.height, 400);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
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
  reactExports.useEffect(() => {
    initCanvas();
    const onResize = () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;
      const rect = container.getBoundingClientRect();
      const w = Math.max(rect.width, 400);
      const h = Math.max(rect.height, 400);
      if (canvas.width === w && canvas.height === h) return;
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
  const getPos = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };
  const onPointerDown = (e) => {
    if (tool === "text") {
      const pos = getPos(e);
      setTextInput({ x: pos.x, y: pos.y, value: "", active: true });
      return;
    }
    saveSnapshot();
    isDrawingRef.current = true;
    lastPosRef.current = getPos(e);
    e.target.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e) => {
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
  const commitText = reactExports.useCallback(() => {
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
  const undo = reactExports.useCallback(() => {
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
  const redo = reactExports.useCallback(() => {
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
  const clearCanvas = reactExports.useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = getCtx();
    if (!canvas || !ctx) return;
    saveSnapshot();
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setShowClearConfirm(false);
    persistToStorage();
    ue.success("Canvas cleared");
  }, [getCtx, saveSnapshot, persistToStorage]);
  const exportPNG = reactExports.useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = `board-${Date.now()}.png`;
    a.click();
    ue.success("Drawing exported!");
  }, []);
  reactExports.useEffect(() => {
    const handler = (e) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)
        return;
      if ((e.ctrlKey || e.metaKey) && e.key === "z" && !e.shiftKey) undo();
      if ((e.ctrlKey || e.metaKey) && (e.key === "y" || e.key === "z" && e.shiftKey))
        redo();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [undo, redo]);
  const cursor = tool === "eraser" ? "cell" : tool === "text" ? "text" : "crosshair";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-full", "data-ocid": "board.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 px-4 py-2.5 border-b border-border bg-card shadow-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1 bg-muted/50 rounded-lg p-0.5", children: ["brush", "eraser", "text"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setTool(t),
          "data-ocid": `board.tool_${t}`,
          className: `px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${tool === t ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`,
          title: t === "brush" ? "Brush (draw)" : t === "eraser" ? "Eraser" : "Text tool",
          children: t === "brush" ? "✏️ Brush" : t === "eraser" ? "🧹 Eraser" : "✍️ Text"
        },
        t
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Size" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "range",
            min: 1,
            max: 20,
            value: strokeWidth,
            onChange: (e) => setStrokeWidth(Number(e.target.value)),
            className: "w-20 accent-primary",
            "data-ocid": "board.stroke_width",
            title: `Stroke width: ${strokeWidth}px`
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-6 text-center font-mono", children: strokeWidth })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 flex-wrap", children: [
        PRESET_COLORS.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setColor(c),
            "data-ocid": "board.color_preset",
            title: c,
            className: `h-5 w-5 rounded-full border-2 transition-transform hover:scale-110 ${color === c ? "border-primary scale-110" : "border-border"}`,
            style: { backgroundColor: c }
          },
          c
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { title: "Custom color", className: "relative cursor-pointer", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Custom color" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "color",
              value: color,
              onChange: (e) => setColor(e.target.value),
              className: "h-5 w-5 rounded-full border-2 border-dashed border-border cursor-pointer opacity-0 absolute inset-0",
              "data-ocid": "board.custom_color"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-5 w-5 rounded-full border-2 border-dashed border-border flex items-center justify-center text-[8px]",
              style: { backgroundColor: color },
              children: "+"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 ml-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            size: "sm",
            onClick: undo,
            disabled: !canUndo,
            "data-ocid": "board.undo_button",
            title: "Undo (Ctrl+Z)",
            className: "h-7 px-2 text-xs",
            children: "↩ Undo"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            size: "sm",
            onClick: redo,
            disabled: !canRedo,
            "data-ocid": "board.redo_button",
            title: "Redo (Ctrl+Y)",
            className: "h-7 px-2 text-xs",
            children: "↪ Redo"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            size: "sm",
            onClick: () => setShowClearConfirm(true),
            "data-ocid": "board.clear_button",
            className: "h-7 px-2 text-xs text-destructive hover:text-destructive",
            children: "🗑 Clear"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: exportPNG,
            "data-ocid": "board.export_button",
            className: "h-7 px-2 text-xs",
            children: "⬇ Export"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        ref: containerRef,
        className: "flex-1 overflow-hidden relative bg-muted/20",
        "data-ocid": "board.canvas_target",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "canvas",
            {
              ref: canvasRef,
              style: { cursor, touchAction: "none", display: "block" },
              className: "absolute inset-0 shadow-inner",
              onPointerDown,
              onPointerMove,
              onPointerUp,
              onPointerLeave: onPointerUp
            }
          ),
          (textInput == null ? void 0 : textInput.active) && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "text",
              value: textInput.value,
              onChange: (e) => setTextInput((t) => t ? { ...t, value: e.target.value } : null),
              onKeyDown: (e) => {
                if (e.key === "Enter") commitText();
                if (e.key === "Escape") setTextInput(null);
              },
              onBlur: commitText,
              className: "absolute z-10 bg-transparent border-b border-primary outline-none text-foreground font-sans",
              style: {
                left: textInput.x,
                top: textInput.y - 20,
                fontSize: `${strokeWidth * 4 + 8}px`,
                color,
                minWidth: 80
              },
              "data-ocid": "board.text_input",
              placeholder: "Type here…",
              autoFocus: true
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: showClearConfirm, onOpenChange: setShowClearConfirm, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": "board.clear_dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Clear canvas?" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "This will permanently erase everything on the canvas. This action cannot be undone after clearing." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            onClick: () => setShowClearConfirm(false),
            "data-ocid": "board.clear_cancel_button",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "destructive",
            onClick: clearCanvas,
            "data-ocid": "board.clear_confirm_button",
            children: "Yes, clear it"
          }
        )
      ] })
    ] }) })
  ] });
}
function BoardPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(BoardErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(BoardCanvas, {}) });
}
export {
  BoardPage as default
};
