"use client";

import { useEffect, useId, useState } from "react";
import { Code2, Eye } from "lucide-react";

interface ArchitectureDiagramProps {
  title: string;
  chart: string;
}

declare global {
  interface Window {
    __mermaidLoaded?: Promise<{
      initialize: (config: Record<string, unknown>) => void;
      render: (id: string, text: string) => Promise<{ svg: string }>;
    }>;
  }
}

function loadMermaid() {
  if (!window.__mermaidLoaded) {
    const dynamicImport = new Function(
      "url",
      "return import(url);"
    ) as (url: string) => Promise<{
      default: {
        initialize: (config: Record<string, unknown>) => void;
        render: (id: string, text: string) => Promise<{ svg: string }>;
      };
    }>;

    window.__mermaidLoaded = dynamicImport(
      "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs"
    ).then((mod) => {
      mod.default.initialize({
        startOnLoad: false,
        theme: "base",
        themeVariables: {
          background: "#FFF0E9",
          primaryColor: "#F5D4CE",
          primaryTextColor: "#171414",
          primaryBorderColor: "#C9A29D",
          lineColor: "#755D59",
          secondaryColor: "#FFEDEA",
          tertiaryColor: "#FFF0E9",
          fontFamily: "Instrument Sans, sans-serif",
        },
      });
      return mod.default;
    });
  }
  return window.__mermaidLoaded;
}

export function ArchitectureDiagram({ title, chart }: ArchitectureDiagramProps) {
  const rawId = useId().replace(/:/g, "");
  const [svg, setSvg] = useState<string>("");
  const [showSource, setShowSource] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    loadMermaid()
      .then((mermaid) => mermaid.render(`mermaid-${rawId}`, chart))
      .then((res) => {
        if (active) {
          setSvg(res.svg);
          setError(false);
        }
      })
      .catch(() => {
        if (active) setError(true);
      });

    return () => {
      active = false;
    };
  }, [chart, rawId]);

  return (
    <div className="rounded-[20px] bg-warm-cream border border-outline-subtle/35 p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display font-bold text-base sm:text-lg text-near-black">
          {title}
        </h3>
        <button
          type="button"
          onClick={() => setShowSource((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-outline-subtle/40 bg-blush-pink/35 text-xs font-medium text-near-black hover:bg-blush-pink/60 transition-colors cursor-pointer"
        >
          {showSource ? (
            <>
              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              <span>View Diagram</span>
            </>
          ) : (
            <>
              <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>View Mermaid Source</span>
            </>
          )}
        </button>
      </div>

      {showSource || error ? (
        <pre className="p-4 rounded-xl bg-near-black text-warm-cream font-mono text-xs overflow-x-auto leading-relaxed">
          <code>{chart}</code>
        </pre>
      ) : svg ? (
        <div
          className="overflow-x-auto flex justify-center py-2 [&_svg]:max-w-full [&_svg]:h-auto"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ) : (
        <div className="py-10 text-center text-sm text-secondary-text">
          Rendering diagram...
        </div>
      )}
    </div>
  );
}
