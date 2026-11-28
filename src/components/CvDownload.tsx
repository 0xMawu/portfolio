import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { downloadBlob } from "@/lib/download";
import { cv } from "@/lib/portfolio";

/**
 * Fetches the CV PDF up front so the click can save it straight from memory.
 * If the PDF can't be loaded, it becomes a plain link to the fallback CV page.
 */
export function CvDownload({ compact = false }: { compact?: boolean }) {
  const [blob, setBlob] = useState<Blob | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(cv.href, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("CV unavailable");
        const file = await response.blob();
        if (!file.type.includes("pdf") || !file.size) throw new Error("Invalid CV");
        setBlob(file);
      })
      .catch((error: unknown) => {
        if (!(error instanceof DOMException && error.name === "AbortError")) setFailed(true);
      });
    return () => controller.abort();
  }, []);

  if (failed) {
    return (
      <Button asChild variant="outline" className="portfolio-button">
        <a href={cv.fallbackHref} target="_blank" rel="noreferrer">
          <Download />
          Download CV
        </a>
      </Button>
    );
  }

  return (
    <Button
      variant="outline"
      disabled={!blob}
      onClick={() => {
        if (blob) downloadBlob(blob, cv.filename);
      }}
      className={`portfolio-button ${compact ? "" : "h-11"}`}
    >
      <Download />
      {blob ? "Download CV" : "Preparing CV…"}
    </Button>
  );
}
