import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Check, ClipboardCopy, Download, QrCode, Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

const ERROR_LEVELS = ["L", "M", "Q", "H"] as const;
type EcLevel = (typeof ERROR_LEVELS)[number];

interface QRHistory {
  text: string;
  size: number;
  ecLevel: EcLevel;
  url: string;
  ts: number;
}

function buildUrl(text: string, size: number, ecLevel: EcLevel): string {
  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(text)}&ecc=${ecLevel}&margin=10&bgcolor=ffffff&color=000000&format=png`;
}

export default function QRCodePage() {
  const [text, setText] = useState("https://caffeine.ai");
  const [size, setSize] = useState(250);
  const [ecLevel, setEcLevel] = useState<EcLevel>("M");
  const [generated, setGenerated] = useState("");
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<QRHistory[]>([]);
  const imgRef = useRef<HTMLImageElement>(null);

  const generate = () => {
    if (!text.trim()) return;
    const url = buildUrl(text.trim(), size, ecLevel);
    setGenerated(url);
    setHistory((h) =>
      [
        { text: text.trim(), size, ecLevel, url, ts: Date.now() },
        ...h.filter((e) => e.text !== text.trim()),
      ].slice(0, 5),
    );
  };

  const downloadQR = async () => {
    try {
      const res = await fetch(generated);
      const blob = await res.blob();
      const href = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = href;
      a.download = `qrcode-${Date.now()}.png`;
      a.click();
      URL.revokeObjectURL(href);
      toast.success("Downloaded!");
    } catch {
      // Fallback: open in new tab
      window.open(generated, "_blank");
    }
  };

  const copyToClipboard = async () => {
    try {
      const res = await fetch(generated);
      const blob = await res.blob();
      await navigator.clipboard.write([
        new ClipboardItem({ [blob.type]: blob }),
      ]);
      setCopied(true);
      toast.success("Copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      await navigator.clipboard.writeText(generated);
      setCopied(true);
      toast.success("URL copied!");
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      className="p-4 md:p-6 max-w-2xl mx-auto space-y-6"
      data-ocid="qrcode.page"
    >
      <h1 className="font-display text-2xl font-bold gradient-text">
        QR Code Generator
      </h1>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Config */}
        <div className="glass-card rounded-2xl p-5 space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="qr-text" className="text-sm font-medium">
              Text or URL
            </Label>
            <Textarea
              id="qr-text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter text, URL, vCard, Wi-Fi credentials..."
              className="resize-none h-24 font-mono text-sm"
              data-ocid="qrcode.input"
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="qr-size"
              className="text-sm font-medium flex justify-between"
            >
              <span>Size</span>
              <span className="text-muted-foreground font-mono">{size}px</span>
            </Label>
            <input
              id="qr-size"
              type="range"
              min={100}
              max={500}
              step={50}
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="w-full accent-primary"
              data-ocid="qrcode.size_slider"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>100px</span>
              <span>500px</span>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium">Error Correction</Label>
            <div className="grid grid-cols-4 gap-2">
              {ERROR_LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setEcLevel(lvl)}
                  className={`py-1.5 rounded-lg text-sm font-mono font-semibold transition-smooth border ${
                    ecLevel === lvl
                      ? "gradient-bg text-primary-foreground border-primary/50 shadow-glow"
                      : "bg-muted text-muted-foreground border-border hover:bg-muted/70"
                  }`}
                  data-ocid={`qrcode.ec.${lvl.toLowerCase()}`}
                >
                  {lvl}
                </button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              {ecLevel === "L" && "Low — 7% restoration"}
              {ecLevel === "M" && "Medium — 15% restoration (recommended)"}
              {ecLevel === "Q" && "Quartile — 25% restoration"}
              {ecLevel === "H" && "High — 30% restoration (max)"}
            </p>
          </div>

          <Button
            type="button"
            className="w-full gradient-bg border-0 text-primary-foreground shadow-glow"
            onClick={generate}
            disabled={!text.trim()}
            data-ocid="qrcode.generate_button"
          >
            <QrCode className="h-4 w-4 mr-2" />
            Generate QR Code
          </Button>
        </div>

        {/* Preview */}
        <div className="space-y-4">
          <div
            className="glass-card rounded-2xl p-6 flex flex-col items-center justify-center min-h-[280px] gap-4"
            data-ocid="qrcode.preview"
          >
            {generated ? (
              <>
                <img
                  ref={imgRef}
                  src={generated}
                  alt="Generated QR code"
                  width={size}
                  height={size}
                  className="rounded-xl max-w-full"
                  style={{ maxWidth: "220px", maxHeight: "220px" }}
                />
                <div className="flex gap-2 w-full">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1 text-xs"
                    onClick={downloadQR}
                    data-ocid="qrcode.download_button"
                  >
                    <Download className="h-3.5 w-3.5 mr-1.5" />
                    Download
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1 text-xs"
                    onClick={copyToClipboard}
                    data-ocid="qrcode.copy_button"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 mr-1.5 text-green-500" />
                    ) : (
                      <ClipboardCopy className="h-3.5 w-3.5 mr-1.5" />
                    )}
                    {copied ? "Copied!" : "Copy"}
                  </Button>
                </div>
              </>
            ) : (
              <div
                className="text-center space-y-2"
                data-ocid="qrcode.empty_state"
              >
                <QrCode className="h-16 w-16 text-muted-foreground/30 mx-auto" />
                <p className="text-sm text-muted-foreground">
                  Your QR code will appear here
                </p>
              </div>
            )}
          </div>

          {/* History */}
          {history.length > 0 && (
            <div className="glass-card rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-muted-foreground">
                  Recent
                </h2>
                <button
                  type="button"
                  onClick={() => setHistory([])}
                  className="text-xs text-muted-foreground hover:text-destructive transition-smooth"
                  aria-label="Clear history"
                  data-ocid="qrcode.clear_history"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              {history.map((h, i) => (
                <button
                  key={h.ts}
                  type="button"
                  onClick={() => {
                    setText(h.text);
                    setSize(h.size);
                    setEcLevel(h.ecLevel);
                    setGenerated(h.url);
                  }}
                  className="w-full text-left flex items-center gap-3 hover:bg-muted/50 transition-smooth rounded-lg px-2 py-1.5"
                  data-ocid={`qrcode.history.${i + 1}`}
                >
                  <img
                    src={h.url}
                    alt="QR history"
                    width={32}
                    height={32}
                    className="rounded flex-shrink-0"
                  />
                  <span className="text-xs text-muted-foreground truncate flex-1">
                    {h.text}
                  </span>
                  <span className="text-xs text-muted-foreground font-mono">
                    {h.ecLevel}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
