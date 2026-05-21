import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowRight,
  Check,
  Copy,
  FileInput,
  RefreshCcw,
  Trash2,
} from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";

function toBase64(str: string, urlSafe: boolean): string {
  try {
    let encoded = btoa(unescape(encodeURIComponent(str)));
    if (urlSafe) encoded = encoded.replace(/\+/g, "-").replace(/=/g, "_");
    return encoded;
  } catch {
    return "Invalid input";
  }
}

function fromBase64(str: string, urlSafe: boolean): string {
  try {
    let s = str.trim();
    if (urlSafe) s = s.replace(/-/g, "+").replace(/_/g, "=");
    return decodeURIComponent(escape(atob(s)));
  } catch {
    return "Invalid Base64 input";
  }
}

function isLikelyBase64(str: string): boolean {
  return /^[A-Za-z0-9+/\-_]+=*$/.test(str.trim()) && str.length % 4 === 0;
}

export default function Base64Page() {
  const [encodeIn, setEncodeIn] = useState("");
  const [decodeIn, setDecodeIn] = useState("");
  const [urlSafe, setUrlSafe] = useState(false);
  const [autoDetect, setAutoDetect] = useState(true);
  const [copiedEncode, setCopiedEncode] = useState(false);
  const [copiedDecode, setCopiedDecode] = useState(false);
  const [activeTab, setActiveTab] = useState("encode");
  const fileRef = useRef<HTMLInputElement>(null);

  const encoded = toBase64(encodeIn, urlSafe);
  const decoded = fromBase64(decodeIn, urlSafe);

  const isBase64Input =
    autoDetect && encodeIn.length > 0 && isLikelyBase64(encodeIn);

  const copy = (val: string, which: "encode" | "decode") => {
    navigator.clipboard.writeText(val);
    toast.success("Copied!");
    if (which === "encode") {
      setCopiedEncode(true);
      setTimeout(() => setCopiedEncode(false), 2000);
    } else {
      setCopiedDecode(true);
      setTimeout(() => setCopiedDecode(false), 2000);
    }
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result as string;
      const base64 = result.split(",")[1] ?? result;
      setActiveTab("decode");
      setDecodeIn(base64);
      toast.success(`File encoded: ${file.name}`);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="p-6 max-w-3xl mx-auto space-y-6"
      data-ocid="base64.page"
    >
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold gradient-text">
          Base64 Encoder / Decoder
        </h1>
      </div>

      {/* Options */}
      <div className="flex flex-wrap items-center gap-5">
        <div className="flex items-center gap-2">
          <Switch
            id="url-safe"
            checked={urlSafe}
            onCheckedChange={setUrlSafe}
            data-ocid="base64.urlsafe_toggle"
          />
          <label
            htmlFor="url-safe"
            className="text-sm text-muted-foreground cursor-pointer"
          >
            URL-safe mode
          </label>
        </div>
        <div className="flex items-center gap-2">
          <Switch
            id="auto-detect"
            checked={autoDetect}
            onCheckedChange={setAutoDetect}
            data-ocid="base64.autodetect_toggle"
          />
          <label
            htmlFor="auto-detect"
            className="text-sm text-muted-foreground cursor-pointer"
          >
            Auto-detect
          </label>
        </div>
        <Button
          size="sm"
          variant="outline"
          onClick={() => fileRef.current?.click()}
          data-ocid="base64.file_button"
        >
          <FileInput className="h-3.5 w-3.5 mr-1.5" />
          Encode File
        </Button>
        <input
          ref={fileRef}
          type="file"
          className="hidden"
          onChange={handleFile}
          aria-label="Select file to encode as Base64"
        />
      </div>

      {isBase64Input && (
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center justify-between rounded-lg border border-primary/30 bg-primary/10 px-4 py-2 text-sm"
        >
          <span className="text-primary">
            Looks like Base64 — did you mean to decode?
          </span>
          <Button
            size="sm"
            variant="outline"
            className="h-6 text-xs"
            onClick={() => {
              setDecodeIn(encodeIn);
              setEncodeIn("");
              setActiveTab("decode");
            }}
            data-ocid="base64.switch_to_decode_button"
          >
            Switch to Decode
          </Button>
        </motion.div>
      )}

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList data-ocid="base64.tabs">
          <TabsTrigger value="encode" data-ocid="base64.tab.encode">
            Encode
          </TabsTrigger>
          <TabsTrigger value="decode" data-ocid="base64.tab.decode">
            Decode
          </TabsTrigger>
        </TabsList>

        <TabsContent value="encode" className="mt-4 space-y-4">
          <div>
            <label
              htmlFor="encode-input"
              className="text-xs font-medium text-muted-foreground block mb-1.5"
            >
              Plain Text
            </label>
            <Textarea
              id="encode-input"
              value={encodeIn}
              onChange={(e) => setEncodeIn(e.target.value)}
              placeholder="Type or paste text to encode..."
              rows={6}
              className="resize-none font-mono text-sm"
              data-ocid="base64.encode_input"
            />
          </div>

          <div className="flex items-center gap-2 text-muted-foreground">
            <div className="flex-1 h-px bg-border" />
            <ArrowRight className="h-4 w-4" />
            <div className="flex-1 h-px bg-border" />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="encode-output"
                className="text-xs font-medium text-muted-foreground"
              >
                Base64 Output{" "}
                {urlSafe && <span className="text-primary">(URL-safe)</span>}
              </label>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-6 text-xs gap-1"
                  onClick={() => copy(encoded, "encode")}
                  disabled={!encodeIn}
                  data-ocid="base64.encode_copy_button"
                >
                  {copiedEncode ? (
                    <Check className="h-3 w-3 text-green-500" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                  {copiedEncode ? "Copied!" : "Copy"}
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-6 text-xs gap-1 text-muted-foreground"
                  onClick={() => {
                    setEncodeIn("");
                  }}
                  data-ocid="base64.encode_clear_button"
                >
                  <Trash2 className="h-3 w-3" />
                  Clear
                </Button>
              </div>
            </div>
            <Textarea
              id="encode-output"
              value={encodeIn ? encoded : ""}
              readOnly
              placeholder="Encoded output will appear here..."
              className="font-mono text-xs bg-muted/30 resize-none"
              rows={6}
              data-ocid="base64.encode_output"
            />
          </div>
        </TabsContent>

        <TabsContent value="decode" className="mt-4 space-y-4">
          <div>
            <label
              htmlFor="decode-input"
              className="text-xs font-medium text-muted-foreground block mb-1.5"
            >
              Base64 Input{" "}
              {urlSafe && <span className="text-primary">(URL-safe)</span>}
            </label>
            <Textarea
              id="decode-input"
              value={decodeIn}
              onChange={(e) => setDecodeIn(e.target.value)}
              placeholder="Paste Base64 string to decode..."
              rows={6}
              className="font-mono text-sm resize-none"
              data-ocid="base64.decode_input"
            />
          </div>

          <div className="flex items-center gap-2 text-muted-foreground">
            <div className="flex-1 h-px bg-border" />
            <ArrowRight className="h-4 w-4" />
            <div className="flex-1 h-px bg-border" />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="decode-output"
                className="text-xs font-medium text-muted-foreground"
              >
                Decoded Text
              </label>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-6 text-xs gap-1"
                  onClick={() => copy(decoded, "decode")}
                  disabled={!decodeIn}
                  data-ocid="base64.decode_copy_button"
                >
                  {copiedDecode ? (
                    <Check className="h-3 w-3 text-green-500" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                  {copiedDecode ? "Copied!" : "Copy"}
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-6 text-xs gap-1 text-muted-foreground"
                  onClick={() => {
                    setDecodeIn("");
                    const switchBtn = document.querySelector<HTMLElement>(
                      "[data-ocid='base64.switch_to_decode_button']",
                    );
                    void switchBtn;
                  }}
                  data-ocid="base64.decode_clear_button"
                >
                  <Trash2 className="h-3 w-3" />
                  Clear
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-6 text-xs gap-1 text-muted-foreground"
                  onClick={() => {
                    setEncodeIn(decoded);
                    setDecodeIn("");
                    setActiveTab("encode");
                  }}
                  data-ocid="base64.re_encode_button"
                >
                  <RefreshCcw className="h-3 w-3" />
                  Re-encode
                </Button>
              </div>
            </div>
            <Textarea
              id="decode-output"
              value={decodeIn ? decoded : ""}
              readOnly
              placeholder="Decoded output will appear here..."
              className="bg-muted/30 resize-none"
              rows={6}
              data-ocid="base64.decode_output"
            />
          </div>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
