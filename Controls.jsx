import { useState, useEffect, useRef } from "react";
import {
  Sun,
  Moon,
  Eclipse,
  Share2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const themes = { light: Sun, dark: Moon, amoled: Eclipse };
export function ThemePicker() {
  const [theme, select] = useState(() => {
    try {
      const saved = localStorage.getItem("motion-theme");
      if (Object.hasOwn(themes, saved)) return saved;
    } catch {}
    return "light";
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("motion-theme", theme);
    } catch {}
  }, [theme]);
  return (
    <div className="themes" role="group" aria-label="Appearance">
      {Object.entries(themes).map(([name, Icon]) => {
        const label =
          name === "amoled" ? "AMOLED" : name[0].toUpperCase() + name.slice(1);
        return (
          <button
            key={name}
            title={label}
            aria-label={label}
            aria-pressed={theme === name}
            onClick={() => select(name)}
          >
            <Icon />
          </button>
        );
      })}
    </div>
  );
}

export function Share({ text, mode }) {
  const [toast, notify] = useState(null);
  const [busy, setBusy] = useState(false);
  const dialog = useRef(null);
  const input = useRef(null);
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => notify(null), 2500);
    return () => clearTimeout(id);
  }, [toast]);
  async function share() {
    if (busy) return;
    setBusy(true);
    notify(null);
    try {
      const link = new URL(location.href);
      link.hash = "";
      link.search = "";
      if (mode)
        link.searchParams.set("sport", mode === 1 ? "cycling" : "running");
      const payload = { text, url: link.href };
      try {
        if (
          navigator.share &&
          (!navigator.canShare || navigator.canShare(payload))
        ) {
          await navigator.share(payload);
          return;
        }
      } catch (error) {
        if (error.name === "AbortError") return;
      }
      try {
        await navigator.clipboard.writeText(text + " " + link.href);
        notify({ message: "Stats and link copied" });
      } catch {
        input.current.value = text + " " + link.href;
        dialog.current.showModal();
        input.current.select();
      }
    } catch {
      notify({ error: true, message: "Unable to share. Try again." });
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <button
        className="primary share"
        aria-label="Share"
        disabled={busy}
        onClick={share}
      >
        <Share2 />
        <span>Share</span>
      </button>
      <div className="contents" role="status" aria-live="polite">
        {toast && (
          <div className="toast">
            {toast.error ? <AlertCircle /> : <CheckCircle2 />}
            {toast.message}
          </div>
        )}
      </div>
      <dialog ref={dialog}>
        <h2 className="font-bold">Copy your recap</h2>
        <p>Automatic copying is unavailable. Select and copy the text below.</p>
        <textarea
          aria-label="Stats and link"
          ref={input}
          readOnly
          onFocus={(e) => e.target.select()}
        />
        <button onClick={() => dialog.current.close()}>Close</button>
      </dialog>
    </>
  );
}
